export function formatoCop(valor: number): string {
  const entero = Math.round(Number(valor) || 0);
  return `$${entero.toLocaleString("es-CO")}`;
}

export function formatoFechaCorta(fecha: string): string {
  const iso = fecha.length === 10 ? `${fecha}T12:00:00` : fecha;
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return fecha;
  return parsed.toLocaleDateString("es-CO", {
    day: "numeric",
    month: "short",
  });
}

export function fechaBogota(ahora = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Bogota",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(ahora);
}

export function indiceDelDia(fechaIso: string, total: number): number {
  if (total <= 0) return 0;
  const [year, month, day] = fechaIso.split("-").map(Number);
  const utc = Date.UTC(year, month - 1, day);
  const dias = Math.floor(utc / 86_400_000);
  return ((dias % total) + total) % total;
}
