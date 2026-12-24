import { fotoTaller } from "@/lib/fotos";
import type { Patrocinador } from "@/lib/types";

export const LOGO_PINTULEY = fotoTaller("logo-pintuley.png");
export const LOGO_PINTU_EV = fotoTaller("logo-pintu-ev.png");

function clave(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "");
}

function esPintuley(item: Patrocinador): boolean {
  const nombre = clave(item.nombre);
  const logo = item.logo_url.toLowerCase();
  return nombre.includes("pintuley") || logo.includes("pintuley");
}

function esPintuEv(item: Patrocinador): boolean {
  const nombre = clave(item.nombre);
  const logo = item.logo_url.toLowerCase();
  return (
    nombre.startsWith("pintu") ||
    logo.includes("pintu-ev") ||
    logo.includes("pintuev") ||
    (logo.includes("/images/logo-") && !logo.includes("pintuley"))
  );
}

export function normalizarPatrocinador(item: Patrocinador): Patrocinador {
  if (esPintuley(item)) {
    return { ...item, nombre: "Pintuley", logo_url: LOGO_PINTULEY };
  }

  if (esPintuEv(item)) {
    return { ...item, nombre: "Pintu EV", logo_url: LOGO_PINTU_EV };
  }

  return item;
}

export function normalizarPatrocinadores(
  items: Patrocinador[],
): Patrocinador[] {
  return items.map(normalizarPatrocinador);
}
