import { describe, it, expect } from "vitest";
import {
  draftKey,
  hasRecipe,
  encodeDraft,
  decodeDraft,
  editorSearch,
} from "../src/draft.js";

const state = {
  selection: {
    formatId: "custom",
    frame: { x: 0.1, y: 0.2, width: 0.4, height: 0.5 },
  },
  variationId: "mirror-h",
  colour: { theta: 90, paletteMode: "inverted", lineWeightScale: 0.5 },
};

describe("local editor drafts", () => {
  it("isolates works and deployments but accepts either trailing slash", () => {
    const key = draftKey("a", "/create/a/");
    expect(key).toBe(draftKey("a", "/create/a"));
    expect(key).not.toBe(draftKey("b", "/create/a/"));
    expect(key).not.toBe(draftKey("a", "/base/create/a/"));
  });
  it("stores only editor settings and restores full precision", () => {
    const raw = encodeDraft("a", { ...state, svg: "private", history: [1] });
    expect(JSON.parse(raw).recipe).toEqual({
      fmt: "custom",
      fx: "0.1",
      fy: "0.2",
      fw: "0.4",
      fh: "0.5",
      var: "mirror-h",
      theta: "90",
      pal: "inverted",
      lw: "0.5",
    });
    expect(decodeDraft(raw, "a")).toBe(editorSearch("", state).slice(1));
    expect(decodeDraft(raw, "b")).toBeNull();
  });
  it("recognises partial, invalid and compact links", () => {
    for (const search of [
      "?fmt=",
      "?theta=bad",
      "?s=sticker-50",
      "?seed=9",
      "?surface=a4",
      "?var=original",
    ]) {
      expect(hasRecipe(search)).toBe(true);
    }
    expect(hasRecipe("?ref=gallery")).toBe(false);
  });
  it.each([
    null,
    "{",
    "null",
    "[]",
    "x".repeat(8193),
    JSON.stringify({ version: 2, workId: "a", recipe: { fmt: "1-1" } }),
  ])("ignores an unreadable or unsupported record %#", (raw) => {
    expect(decodeDraft(raw, "a")).toBeNull();
  });
  it.each([{}, [], { theta: 90 }, { svg: "<svg/>" }, { fmt: "x".repeat(257) }])(
    "rejects malformed recipe %#",
    (recipe) => {
      expect(
        decodeDraft(JSON.stringify({ version: 1, workId: "a", recipe }), "a"),
      ).toBeNull();
    },
  );
});
