import { test, expect } from "@playwright/test";
import { readFile } from "node:fs/promises";

const path = "./create/kunsthaus-1930-rbby/";

for (const width of [390, 1440]) {
  test(`variations start from the original and survive navigation at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(path + "?fmt=4-5&var=banana&theta=42#preview");
    const svg = page.locator(".editor-study__painting svg");
    const group = page.getByRole("group", { name: "Composition variation" });
    const button = (name: string) =>
      group.getByRole("button", { name, exact: true });
    await page.getByText("04 / Variations").click();
    await expect(button("Original")).toHaveAttribute("aria-pressed", "true");
    const original = await svg.innerHTML();
    const length = await page.evaluate(() => history.length);
    await button("Mirror horizontal").press("Enter");
    await expect(page).toHaveURL(/var=mirror-h/);
    const horizontal = await svg.innerHTML();
    expect(horizontal).not.toEqual(original);
    await button("Rotate 180°").click();
    await button("Mirror vertical").click();
    await expect(group.locator('[aria-pressed="true"]')).toHaveText(
      "Mirror vertical",
    );
    const vertical = await svg.innerHTML();
    expect(vertical).not.toEqual(horizontal);
    expect(await page.evaluate(() => history.length)).toBe(length);
    const url = new URL(page.url());
    expect(url.hash).toBe("#preview");
    expect(url.searchParams.get("fmt")).toBe("4-5");
    expect(url.searchParams.get("theta")).toBe("42");
    expect(url.searchParams.get("var")).toBe("mirror-v");
    await expect(page.locator("[data-recipe-gallery-link]")).toHaveAttribute(
      "href",
      /var=mirror-v/,
    );
    await page.reload();
    await page.getByText("04 / Variations").click();
    await expect(button("Mirror vertical")).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(await svg.innerHTML()).toEqual(vertical);
    await button("Original").click();
    expect(await svg.innerHTML()).toEqual(original);
    await page.evaluate(() => {
      history.pushState({}, "", "?var=mirror-h");
      window.dispatchEvent(new PopStateEvent("popstate"));
    });
    await expect(button("Mirror horizontal")).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(await svg.innerHTML()).toEqual(horizontal);
  });
}

test("SVG and compact recipe use the displayed variation", async ({ page }) => {
  await page.goto(path + "?fmt=16-9&var=rotate-180");
  await page.locator("astro-island[ssr]").waitFor({ state: "detached" });
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "SVG", exact: true }).click();
  const file = await readFile(await (await download).path(), "utf8");
  expect(file).toContain("<variation-id>rotate-180</variation-id>");
  const link = await page.evaluate(() => {
    let href = "";
    window.open = (url) => {
      href = String(url);
      return null;
    };
    document.querySelectorAll("button").forEach((button) => {
      if (button.textContent === "QR code") button.click();
    });
    return href;
  });
  const qr = new URL(link);
  expect(qr.pathname).toBe(new URL(page.url()).pathname);
  expect(qr.searchParams.get("r")).toBe("rotate-180");
  await page.goto(qr.pathname + qr.search);
  await page.getByText("04 / Variations").click();
  await expect(
    page.getByRole("button", { name: "Rotate 180°" }),
  ).toHaveAttribute("aria-pressed", "true");
  await page.getByText("03 / Format").click();
  await expect(
    page.getByRole("button", { name: "16:9", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "4:5", exact: true }).click();
  expect(new URL(page.url()).searchParams.get("f")).toBe("4-5");
});

test("a compact custom frame survives variation changes and a resize", async ({
  page,
}) => {
  await page.goto(
    path + "?v=1&s=sticker-50&f=custom&x=0.2&y=0.2&a=0.4&b=0.5&r=mirror-v",
  );
  await page.locator("astro-island[ssr]").waitFor({ state: "detached" });
  const painting = page.locator(".editor-study__painting");
  const initial = (await painting.boundingBox())!;
  expect(initial.width / initial.height).toBeCloseTo(0.8, 2);
  await page.getByText("04 / Variations").click();
  await page.getByRole("button", { name: "Mirror horizontal" }).click();
  expect(await painting.boundingBox()).toEqual(initial);
  await page.locator(".resize-handle.se").press("ArrowRight");
  const resized = (await painting.boundingBox())!;
  expect(resized.width).toBeGreaterThan(initial.width);
  const query = new URL(page.url()).searchParams;
  expect(query.get("r")).toBe("mirror-h");
  expect(Number(query.get("a"))).toBeCloseTo(0.41);
  await page.reload();
  await page.locator("astro-island[ssr]").waitFor({ state: "detached" });
  expect(await painting.boundingBox()).toEqual(resized);
});
