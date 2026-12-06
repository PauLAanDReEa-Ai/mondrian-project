import { test, expect } from "@playwright/test";

const editorPath = "./create/kunsthaus-1930-rbby/";
const formats = [
  { id: "original", label: "Original" },
  { id: "1-1", label: "1:1" },
  { id: "5-4", label: "5:4" },
  { id: "4-5", label: "4:5" },
  { id: "16-9", label: "16:9" },
  { id: "9-16", label: "9:16" },
];

for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
  test(`format selection and reload at ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto(`${editorPath}?theta=42&format=square#preview`);
    await page.locator("astro-island[ssr]").waitFor({ state: "detached" });
    await page.getByText("03 / Format", { exact: true }).click();
    const group = page.getByRole("group", { name: "Composition format" });
    const painting = page.locator(".editor-study__painting");
    const sourceGeometry = await painting.locator("svg").innerHTML();
    const original = await painting.boundingBox();
    const historyLength = await page.evaluate(() => history.length);

    for (const format of [...formats.slice(1), formats[0]]) {
      await group.getByRole("button", { name: format.label, exact: true }).click();
      await expect(group.getByRole("button", { name: format.label, exact: true })).toHaveAttribute("aria-pressed", "true");
      const url = new URL(page.url());
      expect(url.searchParams.get("fmt")).toBe(format.id);
      expect(url.searchParams.get("theta")).toBe("42");
      expect(url.searchParams.get("format")).toBe("square");
      expect(url.hash).toBe("#preview");
      for (const field of ["fx", "fy", "fw", "fh"]) {
        expect(url.searchParams.has(field)).toBe(true);
        expect(Number.isFinite(Number(url.searchParams.get(field)))).toBe(true);
      }
      const box = await painting.boundingBox();
      const expectedRatio = format.id === "original"
        ? original!.width / original!.height
        : Number(format.id.split("-")[0]) / Number(format.id.split("-")[1]);
      expect(box!.width / box!.height).toBeCloseTo(expectedRatio, 2);
      expect(box!.width).toBeGreaterThan(0);
      expect(box!.x).toBeGreaterThanOrEqual(0);
      expect(box!.x + box!.width).toBeLessThanOrEqual(viewport.width);
      expect(await painting.locator("svg").innerHTML()).toBe(sourceGeometry);
      await expect(painting.locator("svg")).toHaveAttribute("preserveAspectRatio", "none");
      const study = new URL(await page.getByRole("link", { name: "View SVG study" }).getAttribute("href"), page.url());
      expect(study.search).toBe(url.search);
      expect(await page.evaluate(() => history.length)).toBe(historyLength);
    }

    // Exercise native keyboard activation, then verify the static page restores state.
    const portrait = group.getByRole("button", { name: "9:16", exact: true });
    await portrait.focus();
    await page.keyboard.press("Enter");
    await expect(portrait).toHaveAttribute("aria-pressed", "true");
    await page.reload();
    await page.locator("astro-island[ssr]").waitFor({ state: "detached" });
    await page.getByText("03 / Format", { exact: true }).click();
    await expect(portrait).toHaveAttribute("aria-pressed", "true");
  });
}

test("invalid format falls back and Back restores the previous format", async ({ page }) => {
  await page.goto(`${editorPath}?fmt=wrong&theta=42`);
  await page.locator("astro-island[ssr]").waitFor({ state: "detached" });
  await page.getByText("03 / Format", { exact: true }).click();
  const group = page.getByRole("group", { name: "Composition format" });
  await expect(group.getByRole("button", { name: "Original", exact: true })).toHaveAttribute("aria-pressed", "true");
  // Simulate arriving at another same-document history entry.
  await page.evaluate(() => {
    history.pushState(null, "", "?fmt=16-9");
    dispatchEvent(new PopStateEvent("popstate"));
  });
  await expect(group.getByRole("button", { name: "16:9", exact: true })).toHaveAttribute("aria-pressed", "true");
  await page.goBack();
  await expect(group.getByRole("button", { name: "Original", exact: true })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("link", { name: "View SVG study" })).toHaveAttribute("href", /fmt=wrong&theta=42$/);
});
