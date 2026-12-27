export const FOTOS_TALLER =
  "https://pzalrrnsjhgouobgdprb.supabase.co/storage/v1/object/public/fotos";

export function fotoTaller(nombre: string): string {
  return `${FOTOS_TALLER}/${nombre}`;
}

export const LOGO_TMG = fotoTaller("logo-tmg.png");

export const QR_BANCOLOMBIA_BREB = fotoTaller("qr-bancolombia-breb.jpg");

export const fotosPortada = [
  {
    src: fotoTaller("despues-taller-bahias.jpg"),
    alt: "Bahías del Taller TMG, ya en marcha",
  },
  {
    src: fotoTaller("despues-luces-hexagonales.jpg"),
    alt: "Luces hexagonales sobre un carro en el taller",
  },
  {
    src: fotoTaller("ev-tesla-taller.jpg"),
    alt: "Vehículo eléctrico en el Taller TMG",
  },
  {
    src: fotoTaller("obra-equipo-animo.jpg"),
    alt: "El equipo del taller durante la reconstrucción",
  },
] as const;
