// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { renderSvg, buildExportSvg } from "@mondrian/matrix";
import { clipPlan } from "../src/clip.js";
import { withPreviewFills } from "../src/colour.js";

const plan = {
  items: [
    { id: "red", kind: "plane", role: "red", x0: 0, x1: 1, y0: 0, y1: 1, z: 0 },
  ],
};

describe("standalone local clip export", () => {
  it.each(["rect", "circle", "triangle"])(
    "exports %s without modifying the recipe",
    (shape) => {
      const clipped = clipPlan(plan, shape);
      const preview = document.createElement("div");
      preview.style.backgroundColor = "rgb(240, 235, 230)";
      preview.innerHTML = renderSvg(clipped);
      const plane = preview.querySelector("rect[data-role]");
      plane.style.fill = "rgb(200, 30, 20)";
      document.body.append(preview);
      try {
        const result = withPreviewFills(
          buildExportSvg(clipped, { recipe: "fmt=1-1" }),
          preview,
          shape,
        );
        const doc = new DOMParser().parseFromString(result, "image/svg+xml");
        expect(doc.querySelector("parsererror")).toBeNull();
        expect(doc.querySelector("recipe")?.textContent).toBe("fmt=1-1");
        expect(doc.querySelector("rect[data-role]")?.style.fill).toBe(
          "rgb(200, 30, 20)",
        );
        if (shape === "rect") {
          expect(doc.querySelector("[data-clip-paper]")).toBeNull();
          expect(doc.querySelector("clipPath")).toBeNull();
        } else {
          const paper = doc.querySelector("[data-clip-paper]");
          expect(paper?.getAttribute("fill")).toBe("rgb(240, 235, 230)");
          expect(paper?.nextElementSibling?.getAttribute("data-id")).toBe(
            "red",
          );
          expect(doc.querySelector("plane-clip-lab")?.textContent).toBe(shape);
          expect(
            doc.querySelector("clipPath")?.firstElementChild?.localName,
          ).toBe(shape === "circle" ? "circle" : "polygon");
        }
      } finally {
        preview.remove();
      }
    },
  );
});
