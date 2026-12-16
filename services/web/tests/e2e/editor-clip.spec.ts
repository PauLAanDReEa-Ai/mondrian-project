import { test, expect, type Page } from "@playwright/test";
import { readFile } from "node:fs/promises";

const path = "./create/kunsthaus-1930-rbby/";
const button = (page: Page, name: string) =>
  page.getByRole("button", { name, exact: true });
const painting = (page: Page) => page.locator(".editor-study__painting");
const clipped = (page: Page) =>
  painting(page).locator("rect[data-role][clip-path]");
const colored = (page: Page) =>
  painting(page).locator(
    '.plane:is([data-role="red"], [data-role="yellow"], [data-role="blue"])',
  );

async function open(page: Page, query = "") {
  await page.goto(path + query);
  await page.locator("astro-island[ssr]").waitFor({ state: "detached" });
}
async function tools(page: Page) {
  await page.getByText("06 / Plane clip lab").click();
}
const stored = (page: Page) =>
  page.evaluate(() => {
    const key = Object.keys(localStorage).find((key) =>
      key.startsWith("neoplastix:editor-draft:"),
    );
    return key ? localStorage.getItem(key) : null;
  });

for (const width of [390, 1440]) {
  test(`global clips preserve geometry and work with undo, compare and reset at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 844 });
    await open(page, "?fmt=4-5&var=mirror-v");
    await tools(page);
    const original = await painting(page).locator("svg").innerHTML();
    const geometry = () =>
      painting(page)
        .locator("rect[data-role]")
        .evaluateAll((rects) =>
          rects.map((r) =>
            ["data-id", "x", "y", "width", "height"].map((key) =>
              r.getAttribute(key),
            ),
          ),
        );
    const before = await geometry();
    const url = page.url();
    await expect(button(page, "Rectangle")).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    for (const shape of ["Circle", "Triangle"]) {
      await button(page, shape).click();
      await expect(button(page, shape)).toHaveAttribute("aria-pressed", "true");
      await expect(clipped(page)).toHaveCount(await colored(page).count());
      expect(await clipped(page).count()).toBeGreaterThan(0);
      await expect(
        painting(page).locator(
          'rect[data-kind="line"][clip-path], rect:is([data-role="white"], [data-role="gray"], [data-role="black"])[clip-path]',
        ),
      ).toHaveCount(0);
      await expect(
        painting(page).locator(
          `clipPath ${shape === "Circle" ? "circle" : "polygon"}`,
        ),
      ).toHaveCount(await colored(page).count());
      expect(await geometry()).toEqual(before);
      await expect(page).toHaveURL(url);
      const box = (await button(page, shape).boundingBox())!;
      expect(box.width).toBeGreaterThanOrEqual(44);
      expect(box.height).toBeGreaterThanOrEqual(44);
    }
    const compare = button(page, "Hold to compare");
    await compare.focus();
    await page.keyboard.down("Space");
    await expect(clipped(page)).toHaveCount(0);
    await page.keyboard.up("Space");
    await expect(button(page, "Triangle")).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await button(page, "Undo").click();
    await expect(button(page, "Circle")).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await button(page, "Undo").click();
    await expect(button(page, "Rectangle")).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(await painting(page).locator("svg").innerHTML()).toBe(original);
    await expect(button(page, "Undo")).toBeDisabled();
    await button(page, "Circle").click();
    await button(page, "Reset").click();
    await expect(clipped(page)).toHaveCount(0);
    await button(page, "Undo").click();
    await expect(button(page, "Circle")).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });
}

test("local clips survive a reload and bare-route draft, but not a fresh recipe link", async ({
  page,
}) => {
  await open(page, "?fmt=1-1");
  await tools(page);
  await button(page, "Triangle").click();
  const raw = await stored(page);
  expect(JSON.parse(raw!).clipShape).toBe("triangle");
  expect(JSON.parse(raw!).recipe).not.toHaveProperty("clipShape");
  const url = page.url();
  await page.reload();
  await page.locator("astro-island[ssr]").waitFor({ state: "detached" });
  await tools(page);
  await expect(button(page, "Triangle")).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(button(page, "Undo")).toBeDisabled();
  const fresh = await page.context().newPage();
  await fresh.goto(url);
  await fresh.locator("astro-island[ssr]").waitFor({ state: "detached" });
  await tools(fresh);
  await expect(button(fresh, "Rectangle")).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  expect(await stored(fresh)).toBe(raw);
  await open(page);
  await tools(page);
  await expect(button(page, "Triangle")).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(
    page.getByText("Draft restored from this device."),
  ).toBeVisible();
  expect(await stored(page)).toBe(raw);
});

test("SVG and HTML export preserve clips and opaque paper, PNG exports and QR stays recipe-only", async ({
  page,
}) => {
  await open(page, "?fmt=1-1&pal=inverted");
  await tools(page);
  await button(page, "Circle").click();
  const paper = await painting(page).evaluate(
    (el) => getComputedStyle(el).backgroundColor,
  );
  const count = await clipped(page).count();
  for (const name of ["SVG", "HTML", "PNG"]) {
    const download = page.waitForEvent("download");
    await button(page, name).click();
    const file = await readFile(await (await download).path());
    if (name === "PNG") {
      expect(file.subarray(0, 8).toString("hex")).toBe("89504e470d0a1a0a");
      expect(file.readUInt32BE(16)).toBe(1200);
      expect(file.readUInt32BE(20)).toBe(1200);
    } else {
      const markup = file.toString();
      const visual = await page.evaluate(
        ({ markup, name }) => {
          const doc = new DOMParser().parseFromString(
            markup,
            name === "SVG" ? "image/svg+xml" : "text/html",
          );
          return {
            count: doc.querySelectorAll("rect[data-role][clip-path]").length,
            paper: doc.querySelector("[data-clip-paper]")?.getAttribute("fill"),
            shape: doc.querySelector("plane-clip-lab")?.textContent,
            errors: doc.querySelectorAll("parsererror").length,
          };
        },
        { markup, name },
      );
      expect(visual).toEqual({ count, paper, shape: "circle", errors: 0 });
    }
  }
  await page.evaluate(() => {
    window.open = (url) => {
      document.title = String(url);
      return null;
    };
  });
  await button(page, "QR code").click();
  expect(new URL(await page.title()).searchParams.has("clipShape")).toBe(false);
});
