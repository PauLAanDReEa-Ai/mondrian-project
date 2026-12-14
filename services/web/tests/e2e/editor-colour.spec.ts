import { test, expect, type Locator } from "@playwright/test";
import { readFile } from "node:fs/promises";

const path = "./create/kunsthaus-1930-rbby/";
const fill = (locator: Locator) =>
  locator.evaluate((el) => getComputedStyle(el).fill);

for (const width of [390, 1440]) {
  test(`palette and line weight stay independent of frame and variation at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(path + "?fmt=4-5&var=mirror-v#preview");
    await page.locator("astro-island[ssr]").waitFor({ state: "detached" });
    const red = page
      .locator('.editor-study__painting [data-role="red"]')
      .first();
    const line = page.locator(".editor-study__painting .line").first();
    const original = await fill(red);
    const black = await fill(line);
    const geometry = await line.evaluate((el) => el.outerHTML);
    const button = (name: string) =>
      page.getByRole("button", { name, exact: true });
    await page.getByText("05 / Colour and lines").click();
    await button("90°").click();
    const rotated = await fill(red);
    expect(rotated).not.toBe(original);
    expect(await fill(line)).toBe(black);
    await button("Invert palette").click();
    expect(await fill(line)).toBe("rgb(238, 238, 238)");
    expect(await fill(red)).not.toBe(rotated);
    await page.getByText("04 / Variations").click();
    await expect(button("Invert contrast")).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await button("Invert contrast").click();
    expect(await fill(red)).toBe(rotated);
    expect(await fill(line)).toBe(black);
    await button("0.5×").click();
    expect(await line.evaluate((el) => el.outerHTML)).not.toBe(geometry);
    await page.getByRole("slider", { name: "Line weight" }).press("ArrowRight");
    await page.getByRole("slider", { name: "Hue" }).press("ArrowRight");
    const url = new URL(page.url());
    expect(url.hash).toBe("#preview");
    expect(Object.fromEntries(url.searchParams)).toMatchObject({
      theta: "91",
      lw: "0.51",
      pal: "direct",
      fmt: "4-5",
      var: "mirror-v",
    });
    const edited = await fill(red);
    await page.reload();
    await page.locator("astro-island[ssr]").waitFor({ state: "detached" });
    expect(await fill(red)).toBe(edited);
    await page.getByText("05 / Colour and lines").click();
    await expect(page.getByRole("slider", { name: "Line weight" })).toHaveValue(
      "0.51",
    );
    await button("Max").click();
    await page.locator(".resize-handle.se").press("ArrowLeft");
    expect(new URL(page.url()).searchParams.get("theta")).toBe("91");
  });
}

test("compact colour edits survive navigation and standalone SVG export", async ({
  page,
}) => {
  await page.goto(path + "?s=sticker-50&t=90&p=i&l=0.5&r=mirror-h");
  await page.locator("astro-island[ssr]").waitFor({ state: "detached" });
  await page.getByText("05 / Colour and lines").click();
  await expect(
    page.getByRole("button", { name: "Invert palette" }),
  ).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "180°", exact: true }).click();
  const url = new URL(page.url());
  expect(url.searchParams.get("t")).toBe("180");
  expect(url.searchParams.has("theta")).toBe(false);
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "SVG", exact: true }).click();
  const svg = await readFile(await (await download).path(), "utf8");
  expect(svg).toContain("t=180&amp;p=i&amp;l=0.5");
  const file = await page.context().newPage();
  await file.goto("data:image/svg+xml," + encodeURIComponent(svg));
  for (const selector of [
    '[data-role="red"]',
    ".line",
    '[data-role="white"]',
  ]) {
    expect(await fill(file.locator(selector).first())).toBe(
      await fill(page.locator(".editor-study__painting " + selector).first()),
    );
  }
  await page.evaluate(() => {
    history.pushState({}, "", "?theta=bad&lw=999");
    window.dispatchEvent(new PopStateEvent("popstate"));
  });
  await expect(page.getByRole("slider", { name: "Hue" })).toHaveValue("0");
  await expect(
    page.getByRole("button", { name: "Max", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
});

test("HTML, PNG and QR preserve the selected palette", async ({ page }) => {
  await page.goto(path + "?theta=90&pal=inverted&lw=0.5");
  await page.locator("astro-island[ssr]").waitFor({ state: "detached" });
  const red = page.locator('.editor-study__painting [data-role="red"]').first();
  const colour = await fill(red);
  const point = await red.evaluate((el) => {
    const box = (el as SVGGraphicsElement).getBBox();
    return [box.x + box.width / 2, box.y + box.height / 2];
  });
  const button = (name: string) =>
    page.getByRole("button", { name, exact: true });
  for (const name of ["HTML", "PNG"]) {
    const download = page.waitForEvent("download");
    await button(name).click();
    const file = await readFile(await (await download).path());
    if (name === "HTML") {
      const html = await page.context().newPage();
      await html.setContent(file.toString());
      expect(await fill(html.locator('[data-role="red"]').first())).toBe(
        colour,
      );
    } else {
      const pixel = await page.evaluate(
        async ({ data, point }) => {
          const img = new Image();
          img.src = "data:image/png;base64," + data;
          await img.decode();
          const canvas = document.createElement("canvas");
          const ctx = canvas.getContext("2d")!;
          ctx.drawImage(
            img,
            -Math.floor(point[0] * img.width),
            -Math.floor(point[1] * img.height),
          );
          return [...ctx.getImageData(0, 0, 1, 1).data];
        },
        { data: file.toString("base64"), point },
      );
      // Red starts at hsl(8 82% 48%). Rotate 90° and invert to hsl(278 82% 52%).
      expect(pixel).toEqual([159, 32, 233, 255]);
    }
  }
  await page.evaluate(() => {
    window.open = (url) => {
      document.title = String(url);
      return null;
    };
  });
  await button("QR code").click();
  const qr = new URL(await page.title());
  expect(Object.fromEntries(qr.searchParams)).toMatchObject({
    t: "90",
    p: "i",
    l: "0.5",
  });
});
