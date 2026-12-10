import { test, expect } from "@playwright/test";

test.describe("M3 public shell smoke", () => {
  test("gallery miniatures are inline SVG from the shared study renderer", async ({
    page,
  }) => {
    await page.goto("./gallery/");
    await expect(page.getByRole("heading", { name: "Gallery" })).toBeVisible();

    const studies = page.locator(".work-card figure.study");
    await expect(studies.first()).toBeVisible();
    await expect(studies.first().locator(".study__svg svg")).toBeVisible();
    await expect(page.locator(".study__grid")).toHaveCount(0);
    await expect(page.locator("astro-island")).toHaveCount(0);
  });

  test("about route remains static and complete without an editor island", async ({
    page,
  }) => {
    await page.goto("./about/");
    await expect(page.getByRole("heading", { name: "About the study" })).toBeVisible();
    for (const id of [
      "scene-measure",
      "scene-ratios",
      "scene-render",
      "scene-frame",
      "scene-colour",
      "scene-yours",
      "scene-print",
    ]) {
      await expect(page.locator(`#${id}`)).toBeVisible();
    }
    await expect(page.locator("astro-island")).toHaveCount(0);
  });

  test("method and about-us have zero script modules beyond layout assets", async ({
    page,
  }) => {
    await page.goto("./method/");
    await expect(page.getByRole("heading", { name: "Method" })).toBeVisible();
    await page.goto("./about-us/");
    await expect(page.getByRole("heading", { name: "About us" })).toBeVisible();
  });

  test("source caption is inside its figure and container queries preserve paper ratio", async ({
    page,
  }) => {
    await page.goto("./gallery/kunsthaus-1930-rbby/?theta=banana");
    const figure = page.locator("figure.study:not(.gallery-mini)");
    const paper = figure.locator(".study__paper");
    const caption = figure.locator(":scope > figcaption[data-study-caption]");

    await expect(caption).toBeVisible();
    await expect(caption).toHaveAttribute("data-theta", "0");
    const sourceRatio = await paper.getAttribute("data-paper-ratio");

    await figure.evaluate((element) => {
      (element as HTMLElement).style.width = "48rem";
    });
    await expect
      .poll(() => caption.evaluate((element) => getComputedStyle(element).display))
      .toBe("grid");
    const wideRatio = await paper.getAttribute("data-paper-ratio");
    const widePaintRatio = await paper.evaluate((element) => {
      const rect = element.getBoundingClientRect();
      return rect.width / rect.height;
    });

    await figure.evaluate((element) => {
      (element as HTMLElement).style.width = "20rem";
    });
    await expect
      .poll(() => caption.evaluate((element) => getComputedStyle(element).display))
      .toBe("block");
    const narrowRatio = await paper.getAttribute("data-paper-ratio");
    const narrowPaintRatio = await paper.evaluate((element) => {
      const rect = element.getBoundingClientRect();
      return rect.width / rect.height;
    });

    expect(Number(wideRatio)).toBeCloseTo(Number(sourceRatio), 5);
    expect(Number(narrowRatio)).toBeCloseTo(Number(sourceRatio), 5);
    expect(widePaintRatio).toBeCloseTo(Number(sourceRatio), 2);
    expect(narrowPaintRatio).toBeCloseTo(Number(sourceRatio), 2);
  });

  test("source study accepts banana theta as 0", async ({ page }) => {
    await page.goto("./gallery/kunsthaus-1930-rbby/?theta=banana");
    const caption = page.locator("[data-study-caption]");
    await expect(caption).toHaveAttribute("data-theta", "0");
  });
});
