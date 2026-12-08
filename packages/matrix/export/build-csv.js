/**
 * U7-T2 (Paula): convierte el plan de renderizado en un CSV para
 * poder revisar la composición fuera de la aplicación.
 */
export function buildCsvDocument(plan) {
  const rows = [["id", "kind", "role", "x0", "y0", "x1", "y1"]];

  for (const item of plan.items) {
    rows.push([
      item.id,
      item.kind,
      item.role,
      item.x0,
      item.y0,
      item.x1,
      item.y1,
    ]);
  }

  return rows.map((row) => row.map(csvCell).join(",")).join("\n");
}

function csvCell(value) {
  const text = String(value ?? "");
  return `"${text.replaceAll('"', '""')}"`;
}