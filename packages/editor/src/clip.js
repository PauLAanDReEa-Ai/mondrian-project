// D-38: silhouette lab only. Matrix owns the geometry and SVG serialization.
export const CLIP_SHAPES = [
  { id: "rect", label: "Rectangle" },
  { id: "circle", label: "Circle" },
  { id: "triangle", label: "Triangle" },
];

export function normalizeClipShape(shape) {
  return CLIP_SHAPES.some((option) => option.id === shape) ? shape : "rect";
}

export function clipPlan(plan, shape) {
  const selected = normalizeClipShape(shape);
  // Rectangle means the original plan, including any measured source mask.
  if (selected === "rect") return plan;
  return {
    ...plan,
    items: plan.items.map((item) =>
      item.kind === "plane" && ["red", "yellow", "blue"].includes(item.role)
        ? { ...item, clip: { shape: selected } }
        : item,
    ),
  };
}
