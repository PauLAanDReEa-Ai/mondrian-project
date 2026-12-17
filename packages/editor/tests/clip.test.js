import { describe, expect, it } from "vitest";
import { renderSvg } from "@mondrian/matrix";
import { clipPlan, normalizeClipShape } from "../src/clip.js";

const items = ["red", "yellow", "blue", "white", "gray", "black"].map(
  (role, i) => ({
    id: role,
    kind: "plane",
    role,
    x0: i / 6,
    y0: 0,
    x1: (i + 1) / 6,
    y1: 1,
    z: 0,
  }),
);
items.push({
  id: "line",
  kind: "line",
  role: "black",
  x0: 0,
  y0: 0.4,
  x1: 1,
  y1: 0.5,
  z: 1,
});
const plan = { items };

describe("global coloured plane clip lab", () => {
  it.each(["circle", "triangle"])(
    "sets %s only on chromatic planes without mutating geometry",
    (shape) => {
      const before = structuredClone(plan);
      const clipped = clipPlan(plan, shape);
      expect(plan).toEqual(before);
      expect(clipped.items.map((item) => item.clip?.shape ?? "rect")).toEqual([
        shape,
        shape,
        shape,
        "rect",
        "rect",
        "rect",
        "rect",
      ]);
      expect(clipped.items.map(({ clip, ...item }) => item)).toEqual(
        before.items,
      );
      const svg = renderSvg(clipped);
      expect(svg.match(/<clipPath /g)).toHaveLength(3);
      expect(svg.match(/clip-path="url\(#clip-/g)).toHaveLength(3);
      expect(svg).toContain(shape === "circle" ? "<circle " : "<polygon ");
    },
  );
  it("resets to the source plan and tolerates invalid values", () => {
    expect(clipPlan(plan, "rect")).toBe(plan);
    expect(clipPlan(plan, "bad")).toBe(plan);
    expect(normalizeClipShape(null)).toBe("rect");
    const measured = { items: [{ ...items[0], clip: { shape: "triangle" } }] };
    expect(clipPlan(measured, "rect")).toBe(measured);
  });
});
