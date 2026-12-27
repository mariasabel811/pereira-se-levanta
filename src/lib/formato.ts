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

export function formatoFechaHoraBogota(iso: string): string | null {
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return null;

  const fecha = new Intl.DateTimeFormat("es-CO", {
    timeZone: "America/Bogota",
    day: "numeric",
    month: "short",
  })
    .format(parsed)
    .replace(/\./g, "")
    .replace(/\s+de\s+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const hora = new Intl.DateTimeFormat("es-CO", {
    timeZone: "America/Bogota",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  })
    .format(parsed)
    .replace(/\u00a0/g, " ")
    .replace(/\s+/g, " ")
    .replace(/a\.\s*m\.?/i, "a.m.")
    .replace(/p\.\s*m\.?/i, "p.m.")
    .trim();

  return `${fecha} · ${hora}`;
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
