export { validateWork } from "./validate.js";
export {
  deriveRenderPlan,
  maxLineWeightScale,
  clampLineWeightScale,
} from "./derive-render-plan.js";
export { deriveVisibleCells } from "./derive-visible-cells.js";
export { renderSvg } from "./render-svg.js";
export { renderGrid } from "./render-grid.js";
export { vary } from "./vary.js";
export {
  PRESETS,
  surfaceFromPreset,
  withOrientation,
  printableArea,
} from "./surface.js";
export {
  defaultState,
  maximizeFrame,
  clampFrame,
  sanitizeState,
  serializeRecipe,
  buildRecipeUrl,
  parseRecipe,
  wrapTheta,
} from "./state.js";
export {
  applyTheta,
  invertHsl,
  cssSupportsRelativeColor,
  computedFill,
} from "./hue.js";

/**
 * U7-T2 (Paula): expone el generador de SVG exportable para reutilizar
 * el renderizado existente sin duplicar la lógica geométrica.
 */
export { buildExportSvg } from "../export/build-export-svg.js";
/**
 * U7-T2 (Paula): expone la descarga común para que el editor pueda
 * descargar los distintos formatos generados en el navegador.
 */
export { downloadFile } from "../export/download-file.js";
/**
 * U7-T2 (Paula): expone el generador CSV para que el editor pueda
 * descargar los datos de la composición actual.
 */
export { buildCsvDocument } from "../export/build-csv.js";
/**
 * U7-T2 (Paula): reutiliza el generador HTML existente para crear una
 * página independiente que contiene el SVG completo y funciona offline.
 */
export {
  buildHtmlDocument,
  downloadHtmlDocument,
} from "../export/build-html-document.js";
