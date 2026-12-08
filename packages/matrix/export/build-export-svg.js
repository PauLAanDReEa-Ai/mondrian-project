import { renderSvg } from "../src/render-svg.js";

const DEFAULT_SWATCHES = {
  red: "hsl(8 82% 48%)",
  yellow: "hsl(48 88% 55%)",
  blue: "hsl(220 70% 38%)",
  black: "#111",
  white: "#f7f7f7",
};

/**
 * U7-T2 (Paula): prepara un SVG independiente incorporando sus estilos
 * para que conserve los colores al abrirse fuera de la aplicación.
 */
export function buildExportSvg(
  plan,
  {
    sourceCredit = "",
    variationId = "original",
    recipe = "",
    appVersion = "0.0.0",
  } = {},
) {
  const svg = renderSvg(plan);
  const metadata = [
    ["source-credit", sourceCredit],
    ["variation-id", variationId],
    ["recipe", recipe],
    ["app-version", appVersion],
  ]
    .map(([name, value]) => `<${name}>${escapeXml(value)}</${name}>`)
    .join("");

  const styles = `
<style>
  .plane[data-role="red"] { fill: ${DEFAULT_SWATCHES.red}; }
  .plane[data-role="yellow"] { fill: ${DEFAULT_SWATCHES.yellow}; }
  .plane[data-role="blue"] { fill: ${DEFAULT_SWATCHES.blue}; }
  .plane[data-role="black"],
  .line { fill: ${DEFAULT_SWATCHES.black}; }
  .plane[data-role="white"] { fill: ${DEFAULT_SWATCHES.white}; }
</style>`;

  return svg.replace(
    ">",
    `>${styles}<metadata>${metadata}</metadata>`,
  );
}

function escapeXml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}