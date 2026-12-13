import { test, expect, type Page } from "@playwright/test";

const path = "./create/kunsthaus-1930-rbby/";
const button = (page: Page, name: string) =>
  page.getByRole("button", { name, exact: true });
const painting = ".editor-study__painting";

async function open(page: Page, query = "") {
  await page.goto(path + query);
  await page.locator("astro-island[ssr]").waitFor({ state: "detached" });
}

async function preview(page: Page) {
  return page.locator(painting).evaluate((el) => ({
    svg: el.querySelector("svg")!.innerHTML,
    frame: [el.clientWidth, el.clientHeight],
    fills: Array.from(
      el.querySelectorAll("rect"),
      (r) => getComputedStyle(r).fill,
    ),
  }));
}

for (const width of [390, 1440]) {
  test(`reset and hold-to-compare preserve mixed edits at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 844 });
    await open(page, "?ref=study#preview");
    const undo = button(page, "Undo");
    const compare = button(page, "Hold to compare");
    const original = await preview(page);
    await expect(undo).toBeDisabled();
    await page.getByText("04 / Variations").click();
    await button(page, "Mirror horizontal").click();
    await page.getByText("05 / Colour and lines").click();
    await button(page, "90°").click();
    await button(page, "Invert palette").click();
    await button(page, "0.5×").click();
    const beforeResize = await preview(page);
    await page.locator(".resize-handle.se").press("Shift+ArrowLeft");
    const edited = await preview(page);
    expect(edited.frame).not.toEqual(beforeResize.frame);
    const url = page.url();
    await compare.focus();
    for (const key of ["Space", "Enter"]) {
      await page.keyboard.down(key);
      await expect(compare).toHaveAttribute("aria-pressed", "true");
      expect(await preview(page)).toEqual(original);
      await expect(page).toHaveURL(url);
      await page.keyboard.up(key);
      expect(await preview(page)).toEqual(edited);
    }
    await button(page, "Reset").click();
    expect(await preview(page)).toEqual(original);
    await undo.click();
    expect(await preview(page)).toEqual(edited);
    await expect(page).toHaveURL(url);
    const link = await page
      .locator("[data-recipe-gallery-link]")
      .getAttribute("href");
    expect(new URL(link!).search).toBe(new URL(url).search);
    await undo.click();
    expect(await preview(page)).toEqual(beforeResize);
  });
}

test("slider and corner drags each consume one step and cancellation consumes none", async ({
  page,
}) => {
  await open(page);
  const undo = button(page, "Undo");
  await page.getByText("05 / Colour and lines").click();
  const hue = page.getByRole("slider", { name: "Hue" });
  await hue.scrollIntoViewIfNeeded();
  const box = (await hue.boundingBox())!;
  const y = box.y + box.height / 2;
  await page.mouse.move(box.x + 10, y);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width - 22, y, { steps: 10 });
  await page.mouse.up();
  await expect(hue).not.toHaveValue("0");
  await undo.click();
  await expect(hue).toHaveValue("0");
  await expect(undo).toBeDisabled();
  const handle = page.locator(".resize-handle.se");
  const rect = (await handle.boundingBox())!;
  const before = await preview(page);
  for (const cancel of [true, false]) {
    await page.mouse.move(rect.x + 22, rect.y + 22);
    await page.mouse.down();
    await page.mouse.move(rect.x - 25, rect.y - 25, { steps: 6 });
    if (cancel) await handle.dispatchEvent("pointercancel", { pointerId: 1 });
    await page.mouse.up();
    if (!cancel) await undo.click();
    await expect(undo).toBeDisabled();
    expect(await preview(page)).toEqual(before);
  }
});

test("pointer comparison ends on release, cancellation or blur and navigation clears undo", async ({
  page,
}) => {
  await open(page, "?s=sticker-50&r=mirror-v&t=90&p=i&l=0.5&ref=qr");
  const compare = button(page, "Hold to compare");
  const edited = await preview(page);
  const url = page.url();
  for (const end of ["release", "cancel", "blur"]) {
    await compare.hover();
    await page.mouse.down();
    await expect(compare).toHaveAttribute("aria-pressed", "true");
    await compare.dispatchEvent("pointerup", { pointerId: 99 });
    await expect(compare).toHaveAttribute("aria-pressed", "true");
    if (end === "cancel")
      await compare.dispatchEvent("pointercancel", { pointerId: 1 });
    if (end === "blur")
      await page.evaluate(() => window.dispatchEvent(new Event("blur")));
    if (end === "release") await page.mouse.move(1, 1);
    else await expect(compare).toHaveAttribute("aria-pressed", "false");
    await page.mouse.up();
    expect(await preview(page)).toEqual(edited);
    await expect(page).toHaveURL(url);
    await expect(button(page, "Undo")).toBeDisabled();
  }
  await button(page, "Reset").click();
  expect(new URL(page.url()).searchParams.has("p")).toBe(false);
  await button(page, "Undo").click();
  expect(await preview(page)).toEqual(edited);
  expect(new URL(page.url()).searchParams.get("ref")).toBe("qr");
  await page.evaluate(() => history.pushState(null, "", location.href));
  await button(page, "Reset").click();
  await page.goBack();
  await expect(button(page, "Undo")).toBeDisabled();
  expect(await preview(page)).toEqual(edited);
});

test("blocked resize and cancelled hue changes leave no undo step", async ({
  page,
}) => {
  await open(page, "?fmt=1-1");
  const url = page.url();
  await page.locator(".resize-handle.se").press("ArrowRight");
  await expect(page).toHaveURL(url);
  await page.getByText("05 / Colour and lines").click();
  const hue = page.getByRole("slider", { name: "Hue" });
  await hue.scrollIntoViewIfNeeded();
  await hue.hover();
  await page.mouse.down();
  await expect(hue).not.toHaveValue("0");
  await hue.dispatchEvent("pointercancel", { pointerId: 1 });
  await page.mouse.up();
  await expect(hue).toHaveValue("0");
  await expect(page).toHaveURL(url);
  await expect(button(page, "Undo")).toBeDisabled();
});
