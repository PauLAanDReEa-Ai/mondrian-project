/**
 * U7-T2 (Paula): centraliza las descargas generadas en el navegador
 * para reutilizar la misma lógica con SVG, HTML, CSV y PNG.
 */
export function downloadFile(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);
}