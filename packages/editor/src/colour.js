import {
  wrapTheta,
  clampLineWeightScale,
  computedFill,
} from "@mondrian/matrix";

export const HUE_PRESETS = [0, 90, 180, 270];
export const WEIGHT_PRESETS = [0.5, 1, 1.5];

function numberOr(value, fallback) {
  if (value == null || String(value).trim() === "") return fallback;
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

export function colourState(work, raw = {}) {
  return {
    theta: wrapTheta(numberOr(raw.theta, 0)),
    paletteMode: raw.paletteMode === "inverted" ? "inverted" : "direct",
    lineWeightScale: clampLineWeightScale(
      work,
      numberOr(raw.lineWeightScale, 1),
    ),
  };
}

export function readColour(work, search) {
  const q = new URLSearchParams(search);
  const compact = q.has("s");
  return colourState(work, {
    theta: q.get(compact ? "t" : "theta"),
    paletteMode: compact
      ? q.get("p") === "i"
        ? "inverted"
        : "direct"
      : q.get("pal"),
    lineWeightScale: q.get(compact ? "l" : "lw"),
  });
}

export function colourSearch(search, state) {
  const q = new URLSearchParams(search);
  if (q.has("s")) {
    // Omit defaults just like Matrix's compact QR serializer.
    if (state.theta) q.set("t", state.theta);
    else q.delete("t");
    if (state.paletteMode === "inverted") q.set("p", "i");
    else q.delete("p");
    if (state.lineWeightScale !== 1) q.set("l", state.lineWeightScale);
    else q.delete("l");
  } else {
    q.set("theta", state.theta);
    q.set("pal", state.paletteMode);
    q.set("lw", state.lineWeightScale);
  }
  return "?" + q.toString();
}

export function togglePalette(mode) {
  return mode === "inverted" ? "direct" : "inverted";
}

// Matrix CSS defines these neutral source colours (#111, #f7f7f7, #9a9a9a).
// Explicit HSL fallback for browsers lacking relative colour syntax.
const NEUTRALS = {
  black: { h: 0, s: 0, l: (100 * 17) / 255 },
  white: { h: 0, s: 0, l: (100 * 247) / 255 },
  gray: { h: 0, s: 0, l: (100 * 154) / 255 },
};

export function invertedNeutral(role) {
  return computedFill(role, NEUTRALS[role], 0, "inverted");
}

// Standalone files cannot inherit the editor's CSS variables. Resolve each
// role once on download so SVG, HTML and PNG share the displayed palette.
export function withPreviewFills(markup, preview, clipShape = "rect") {
  const doc = new DOMParser().parseFromString(markup, "image/svg+xml");
  const fills = new Map();
  for (const rect of preview.querySelectorAll("rect[data-role]")) {
    const role = rect.dataset.role;
    if (!fills.has(role)) fills.set(role, getComputedStyle(rect).fill);
  }
  for (const rect of doc.querySelectorAll("rect[data-role]")) {
    rect.style.fill = fills.get(rect.dataset.role);
  }
  if (clipShape !== "rect") {
    // Match the visible paper behind the clipped planes in standalone exports.
    const paper = doc.createElementNS("http://www.w3.org/2000/svg", "rect");
    for (const [key, value] of Object.entries({
      x: "0", y: "0", width: "1", height: "1",
      fill: getComputedStyle(preview).backgroundColor, "data-clip-paper": "",
    })) paper.setAttribute(key, value);
    const firstPlane = doc.querySelector("rect[data-role]");
    doc.documentElement.insertBefore(paper, firstPlane);
    const note = doc.createElementNS("http://www.w3.org/2000/svg", "plane-clip-lab");
    note.textContent = clipShape;
    doc.querySelector("metadata")?.append(note);
  }
  return new XMLSerializer().serializeToString(doc.documentElement);
}
