export const FOTOS_TALLER =
  "https://pzalrrnsjhgouobgdprb.supabase.co/storage/v1/object/public/fotos";

export function fotoTaller(nombre: string): string {
  return `${FOTOS_TALLER}/${nombre}`;
}

export const fotosPortada = [
  {
    src: fotoTaller("despues-taller-bahias.jpg"),
    alt: "Bahías del taller de Nelson, ya en marcha",
  },
  {
    src: fotoTaller("despues-luces-hexagonales.jpg"),
    alt: "Luces hexagonales sobre un carro en el taller",
  },
  {
    src: fotoTaller("ev-tesla-taller.jpg"),
    alt: "Vehículo eléctrico en el taller de Nelson",
  },
  {
    src: fotoTaller("obra-equipo-animo.jpg"),
    alt: "El equipo del taller durante la reconstrucción",
  },
] as const;
