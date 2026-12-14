import { test, expect, type Page } from "@playwright/test";

const path = "./create/kunsthaus-1930-rbby/";
const button = (page: Page, name: string) =>
  page.getByRole("button", { name, exact: true });
async function open(page: Page, query = "") {
  await page.goto(path + query);
  await page.locator("astro-island[ssr]").waitFor({ state: "detached" });
}
const stored = (page: Page) =>
  page.evaluate(() => {
    const key = Object.keys(localStorage).find((k) =>
      k.startsWith("neoplastix:editor-draft:"),
    );
    return key ? localStorage.getItem(key) : null;
  });

for (const width of [390, 1440]) {
  test(`reopen a custom composition with fresh undo at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 844 });
    await open(page, "?ref=private#preview");
    expect(await stored(page)).toBeNull();
    await page.getByText("04 / Variations").click();
    await button(page, "Mirror horizontal").click();
    await page.getByText("05 / Colour and lines").click();
    await button(page, "90°").click();
    await button(page, "Invert palette").click();
    await button(page, "0.5×").click();
    await page.locator(".resize-handle.se").press("Shift+ArrowLeft");
    const recipe = await stored(page);
    expect(recipe).not.toContain("private");
    const painting = page.locator(".editor-study__painting");
    const svg = await painting.locator("svg").innerHTML();
    // Mobile scroll position changes on navigation. Compare within the resize space.
    const frame = () =>
      painting.evaluate((el) => {
        const box = el.getBoundingClientRect();
        const stage = el.parentElement!.getBoundingClientRect();
        return [box.x - stage.x, box.y - stage.y, box.width, box.height];
      });
    const box = await frame();
    await open(page, "?ref=new#preview");
    await expect(
      page.getByText("Draft restored from this device."),
    ).toBeVisible();
    expect(await painting.locator("svg").innerHTML()).toEqual(svg);
    expect(await frame()).toEqual(box);
    const url = new URL(page.url());
    expect(Object.fromEntries(url.searchParams)).toMatchObject({
      ref: "new",
      fmt: "custom",
      var: "mirror-h",
      theta: "90",
      pal: "inverted",
      lw: "0.5",
    });
    expect(url.hash).toBe("#preview");
    const study = await page
      .locator("[data-recipe-gallery-link]")
      .getAttribute("href");
    expect(new URL(study!).search).toBe(url.search);
    await expect(button(page, "Undo")).toBeDisabled();
    await button(page, "Reset").click();
    expect(JSON.parse((await stored(page))!).recipe.fmt).toBe("original");
    await button(page, "Undo").click();
    expect(await stored(page)).toBe(recipe);
    await button(page, "Reset").click();
    await open(page);
    expect(new URL(page.url()).searchParams.get("theta")).toBe("0");
  });
}

test("shared recipes take priority without replacing a draft until edited", async ({
  page,
}) => {
  await open(page);
  await page.getByText("05 / Colour and lines").click();
  await button(page, "90°").click();
  const saved = await stored(page);
  await open(page, "?fmt=4-5");
  await page.getByText("05 / Colour and lines").click();
  await expect(page.getByRole("slider", { name: "Hue" })).toHaveValue("0");
  await open(page, "?s=sticker-50&w=kunsthaus-1930-rbby&r=mirror-v&t=180");
  expect(await stored(page)).toBe(saved);
  await page.getByText("05 / Colour and lines").click();
  await expect(page.getByRole("slider", { name: "Hue" })).toHaveValue("180");
  await button(page, "Invert palette").click();
  await open(page);
  expect(Object.fromEntries(new URL(page.url()).searchParams)).toMatchObject({
    var: "mirror-v",
    theta: "180",
    pal: "inverted",
  });
});

test("comparison, cancelled edits and history navigation leave the saved work alone", async ({
  page,
}) => {
  await open(page);
  await page.evaluate(() => history.pushState(null, "", location.href));
  await page.getByText("05 / Colour and lines").click();
  await button(page, "90°").click();
  const saved = await stored(page);
  await button(page, "Hold to compare").focus();
  await page.keyboard.down("Space");
  expect(await stored(page)).toBe(saved);
  await page.keyboard.up("Space");
  const hue = page.getByRole("slider", { name: "Hue" });
  await hue.hover();
  await page.mouse.down();
  await hue.dispatchEvent("pointercancel", { pointerId: 1 });
  await page.mouse.up();
  expect(await stored(page)).toBe(saved);
  await page.goBack();
  await expect(hue).toHaveValue("0");
  expect(await stored(page)).toBe(saved);
});

for (const failure of ["denied", "full"]) {
  test(`editing and undo survive storage being ${failure}`, async ({
    page,
  }) => {
    await page.addInitScript((mode) => {
      if (mode === "denied")
        Object.defineProperty(window, "localStorage", {
          get() {
            throw new DOMException("blocked", "SecurityError");
          },
        });
      else
        Storage.prototype.setItem = () => {
          throw new DOMException("full", "QuotaExceededError");
        };
    }, failure);
    await open(page);
    await page.getByText("05 / Colour and lines").click();
    await button(page, "90°").click();
    await expect(page.getByText(/Saving unavailable/)).toBeVisible();
    expect(new URL(page.url()).searchParams.get("theta")).toBe("90");
    await button(page, "Undo").click();
    expect(new URL(page.url()).searchParams.get("theta")).toBe("0");
  });
}
