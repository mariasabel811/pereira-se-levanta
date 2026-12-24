import { fotoTaller } from "@/lib/fotos";
import { LOGO_PINTU_EV, LOGO_PINTULEY } from "@/lib/patrocinio";
import type {
  EtapaSueno,
  FotoAntesDespues,
  FraseDiaria,
  Gasto,
  Patrocinador,
  ResumenCifras,
} from "@/lib/types";

export const frasesEjemplo: FraseDiaria[] = [
  {
    id: "frase-1",
    texto: "Todos hemos tenido un terremoto por dentro. Hoy nos levantamos juntos.",
    activa: true,
    orden: 1,
  },
  {
    id: "frase-2",
    texto: "Cuando el Taller TMG vuelve a abrir, gana toda Pereira.",
    activa: true,
    orden: 2,
  },
  {
    id: "frase-3",
    texto:
      "Cada aporte cierra un compromiso de la reconstrucción y deja al taller más cerca de quedar en paz.",
    activa: true,
    orden: 3,
  },
  {
    id: "frase-4",
    texto:
      "Queremos terminar de levantarnos, con honestidad y gratitud.",
    activa: true,
    orden: 4,
  },
  {
    id: "frase-5",
    texto: "Lo bonito de caer acompañado es descubrir cuántas manos te sostienen.",
    activa: true,
    orden: 5,
  },
];

export const etapasEjemplo: EtapaSueno[] = [
  {
    id: "etapa-1",
    orden: 1,
    titulo: "Limpieza de escombros",
    estado: "cumplida",
    foto_url: fotoTaller("obra-escombros.jpg"),
    fecha_cumplida: "2026-08-22",
  },
  {
    id: "etapa-2",
    orden: 2,
    titulo: "Techo nuevo y estructura",
    estado: "cumplida",
    foto_url: fotoTaller("obra-techo-nuevo.jpg"),
    fecha_cumplida: "2026-09-18",
  },
  {
    id: "etapa-3",
    orden: 3,
    titulo: "Piso epóxico y bahías",
    estado: "cumplida",
    foto_url: fotoTaller("despues-taller-bahias.jpg"),
    fecha_cumplida: "2026-10-25",
  },
  {
    id: "etapa-4",
    orden: 4,
    titulo: "Adecuación eléctrica e iluminación",
    estado: "cumplida",
    foto_url: fotoTaller("despues-luces-hexagonales.jpg"),
    fecha_cumplida: "2026-11-20",
  },
  {
    id: "etapa-5",
    orden: 5,
    titulo: "Cierre de créditos de reconstrucción",
    estado: "en_progreso",
    foto_url: fotoTaller("obra-equipo-animo.jpg"),
    fecha_cumplida: null,
  },
  {
    id: "etapa-6",
    orden: 6,
    titulo: "Taller TMG libre de deudas del sismo",
    estado: "pendiente",
    foto_url: fotoTaller("ev-tesla-taller.jpg"),
    fecha_cumplida: null,
  },
];

export const gastosEjemplo: Gasto[] = [
  {
    id: "gasto-1",
    fecha: "2026-08-21",
    que_se_compro: "Volqueta de escombros y limpieza inicial",
    negocio_pereira: "Transportes El Café Pereira",
    valor: 680000,
    factura_url: null,
  },
  {
    id: "gasto-2",
    fecha: "2026-09-04",
    que_se_compro: "Cemento, arena y varilla para la estructura",
    negocio_pereira: "Depósito La 30 Pereira",
    valor: 3120000,
    factura_url: null,
  },
  {
    id: "gasto-3",
    fecha: "2026-09-15",
    que_se_compro: "Pintura anticorrosiva y sellador de piso",
    negocio_pereira: "Ferretería y Pinturas Pintuley",
    valor: 1450000,
    factura_url: null,
  },
  {
    id: "gasto-4",
    fecha: "2026-09-22",
    que_se_compro: "Abono a crédito de reconstrucción de cubierta",
    negocio_pereira: "Aceros Risaralda",
    valor: 2390000,
    factura_url: null,
  },
];

export const cifrasEjemplo: ResumenCifras = {
  total_recolectado: 13_300_000,
  total_gastado: 7_640_000,
  disponible: 5_660_000,
  negocios_beneficiados: 4,
};

export const antesDespuesEjemplo: FotoAntesDespues[] = [
  {
    id: "antes-1",
    titulo_corto: "El taller tras el sismo vs. hoy en marcha",
    foto_antes_url: fotoTaller("antes-colapso-1.jpg"),
    foto_despues_url: fotoTaller("despues-taller-bahias.jpg"),
    orden: 1,
  },
  {
    id: "antes-2",
    titulo_corto: "La fachada afectada vs. el taller en pie",
    foto_antes_url: fotoTaller("antes-fachada-sismo.jpg"),
    foto_despues_url: fotoTaller("exterior-contraste.jpg"),
    orden: 2,
  },
];

export const patrocinadoresEjemplo: Patrocinador[] = [
  {
    id: "pat-1",
    nombre: "Pintuley",
    logo_url: LOGO_PINTULEY,
    orden: 1,
    activo: true,
  },
  {
    id: "pat-2",
    nombre: "Pintu EV",
    logo_url: LOGO_PINTU_EV,
    orden: 2,
    activo: true,
  },
];
