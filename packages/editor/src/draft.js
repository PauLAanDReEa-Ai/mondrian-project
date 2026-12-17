import { formatSearch } from "./formats.js";
import { variationSearch } from "./variations.js";
import { colourSearch } from "./colour.js";
import { normalizeClipShape } from "./clip.js";

// Matrix marks compact QR recipes with "s". A partial recipe also takes
// precedence over the draft, even when a value is empty or invalid.
const fields = ["fmt", "fx", "fy", "fw", "fh", "var", "theta", "pal", "lw"];
const recipeKeys = [
  ...fields,
  "s",
  "surface",
  "orient",
  "work",
  "w",
  "h",
  "mt",
  "mr",
  "mb",
  "ml",
  "rx",
  "ry",
  "seed",
];

export function draftKey(workId, pathname) {
  const path = pathname.replace(/\/$/, "");
  return `neoplastix:editor-draft:v1:${encodeURIComponent(path)}:${encodeURIComponent(workId)}`;
}

export function hasRecipe(search) {
  const q = new URLSearchParams(search);
  return recipeKeys.some((key) => q.has(key));
}

export function editorSearch(search, { selection, variationId, colour }) {
  const frame = formatSearch(search, selection);
  return colourSearch(variationSearch(frame, variationId), colour);
}

export function encodeDraft(workId, state) {
  // Start with an empty query so unrelated URL data never enters storage.
  const recipe = Object.fromEntries(
    new URLSearchParams(editorSearch("", state)),
  );
  const clipShape = normalizeClipShape(state.clipShape);
  // The silhouette is local, not a new recipe query field.
  return JSON.stringify({
    version: 1,
    workId,
    recipe,
    ...(clipShape !== "rect" && { clipShape }),
  });
}

export function decodeDraft(raw, workId) {
  if (typeof raw !== "string" || raw.length > 8192) return null;
  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    return null;
  }
  if (data?.version !== 1 || data.workId !== workId) return null;
  const recipe = data.recipe;
  if (!recipe || typeof recipe !== "object" || Array.isArray(recipe))
    return null;
  const entries = Object.entries(recipe);
  if (
    !entries.length ||
    entries.some(
      ([key, value]) =>
        !fields.includes(key) ||
        typeof value !== "string" ||
        value.length > 256,
    )
  )
    return null;
  return {
    search: new URLSearchParams(entries).toString(),
    clipShape: normalizeClipShape(data.clipShape),
  };
}
