<script>
  import {
  buildCsvDocument,
  buildExportSvg,
  buildHtmlDocument,
  deriveRenderPlan,
  downloadFile,
  renderSvg,
} from "@mondrian/matrix";

  // Astro passes us one measured work from its content collection.
  let { work } = $props();

  // The geometry and SVG generation belong to matrix, not the editor UI.
let plan = $derived(deriveRenderPlan(work));
let svg = $derived(renderSvg(plan));
let exportSvg = $derived(
  buildExportSvg(plan, {
    sourceCredit: `${work.title} (${work.year})`,
    variationId: "original",
    recipe: "",
    appVersion: "0.0.0",
  }),
);
let ratio = $derived(work.canvas.width / work.canvas.height);
/**
 * U7-T2 (Paula): conecta las utilidades de exportación con el editor
 * para descargar la composición actual en los formatos previstos.
 */
function downloadSvg() {
  downloadFile(exportSvg, `${work.id}-study.svg`, "image/svg+xml;charset=utf-8");
}

function downloadHtml() {
  const html = buildHtmlDocument({
    svgMarkup: exportSvg,
    title: work.title,
    credit: `${work.title} (${work.year})`,
    recipeUrl: window.location.href,
  });

  downloadFile(html, `${work.id}-study.html`, "text/html;charset=utf-8");
}

function downloadCsv() {
  const csv = buildCsvDocument(plan);
  downloadFile(csv, `${work.id}-study.csv`, "text/csv;charset=utf-8");
}

/**
 * U7-T2 (Paula): rasteriza temporalmente el SVG en un canvas para generar
 * un PNG descargable sin convertir el canvas en la superficie del editor.
 */
function downloadPng() {
  const width = 1200;
  const height = Math.max(1, Math.round(width / ratio));
  const svgBlob = new Blob([exportSvg], { type: "image/svg+xml" });
  const svgUrl = URL.createObjectURL(svgBlob);
  const image = new Image();

  image.onload = () => {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;

    const context = canvas.getContext("2d");

    if (!context) {
      URL.revokeObjectURL(svgUrl);
      return;
    }

    context.fillStyle = "#fff";
    context.fillRect(0, 0, width, height);
    context.drawImage(image, 0, 0, width, height);

    canvas.toBlob((pngBlob) => {
      if (pngBlob) {
        downloadFile(
          pngBlob,
          `${work.id}-study.png`,
          "image/png",
        );
      }

      URL.revokeObjectURL(svgUrl);
      image.src = "";
    }, "image/png");
  };

  image.onerror = () => {
    URL.revokeObjectURL(svgUrl);
  };

  image.src = svgUrl;
}
</script>

<section class="editor-study">
  <header class="editor-study__header">
    <p class="editor-study__eyebrow">Editor · first study</p>
    <h1>{work.title}</h1>
    <p>Obra de {work.year}</p>
  </header>

  <!-- U7-T2 (Paula): ofrece las descargas previstas sin cambiar la
       representación SVG que ya utiliza el editor. -->
  <nav class="editor-study__exports" aria-label="Export study">
    <button type="button" onclick={downloadSvg}>Download SVG</button>
    <button type="button" onclick={downloadHtml}>Download HTML</button>
    <button type="button" onclick={downloadCsv}>Download CSV</button>
    <button type="button" onclick={downloadPng}>Download PNG</button>
  </nav>
  
  <div class="editor-study__stage">
    <div class="editor-study__painting" style:aspect-ratio={ratio}>
      {@html svg}
    </div>
  </div>
</section>

<style>
  .editor-study {
    display: grid;
    gap: 1.5rem;
    width: min(100%, 60rem);
    margin: 0 auto;
  }

  .editor-study__header {
    display: grid;
    gap: 0.4rem;
  }

  .editor-study__eyebrow {
    margin: 0;
    font-size: 0.85rem;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  .editor-study__header h1,
  .editor-study__header p {
    margin: 0;
  }
  .editor-study__exports {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
  }

  .editor-study__exports button {
    min-height: 2.75rem;
    padding: 0.65rem 0.9rem;
    border: 1px solid var(--nx-color-ink);
    border-radius: var(--nx-radius-chrome);
    background: var(--nx-color-canvas);
    color: var(--nx-color-ink);
    font: inherit;
    cursor: pointer;
  }

  .editor-study__exports button:focus-visible {
    outline: 3px solid var(--nx-color-focus);
    outline-offset: 2px;
  }

  .editor-study__stage {
    display: grid;
    place-items: center;
    padding: clamp(1rem, 3vw, 2.5rem);
    background: var(--nx-color-paper);
    min-height: 24rem;
  }

  .editor-study__painting {
    width: min(100%, 32rem);
    max-height: 70dvh;
    overflow: hidden;
    background: var(--white);
    box-shadow: 0 0 0 1px var(--gray);
  }

  .editor-study__painting :global(svg) {
    display: block;
    width: 100%;
    height: 100%;
  }

</style>
