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
    texto: "Cuando una familia de Pereira vuelve a abrir su taller, gana toda la ciudad.",
    activa: true,
    orden: 2,
  },
  {
    id: "frase-3",
    texto: "Cada ladrillo comprado aquí deja esperanza en dos hogares.",
    activa: true,
    orden: 3,
  },
  {
    id: "frase-4",
    texto: "No estamos volviendo atrás: estamos construyendo un sueño más grande.",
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
    titulo: "Limpieza del terreno",
    estado: "cumplida",
    foto_url: "/images/etapa-limpieza.svg",
    fecha_cumplida: "2026-08-22",
  },
  {
    id: "etapa-2",
    orden: 2,
    titulo: "Bases y fosa nueva",
    estado: "cumplida",
    foto_url: "/images/etapa-fosa.svg",
    fecha_cumplida: "2026-09-18",
  },
  {
    id: "etapa-3",
    orden: 3,
    titulo: "Techo y estructura",
    estado: "en_progreso",
    foto_url: "/images/etapa-techo.svg",
    fecha_cumplida: null,
  },
  {
    id: "etapa-4",
    orden: 4,
    titulo: "Herramienta y piso",
    estado: "pendiente",
    foto_url: null,
    fecha_cumplida: null,
  },
  {
    id: "etapa-5",
    orden: 5,
    titulo: "Segundo piso familiar",
    estado: "pendiente",
    foto_url: null,
    fecha_cumplida: null,
  },
  {
    id: "etapa-6",
    orden: 6,
    titulo: "Capacitación en vehículos eléctricos",
    estado: "pendiente",
    foto_url: null,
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
    factura_url: "/images/factura-ejemplo.svg",
  },
  {
    id: "gasto-2",
    fecha: "2026-09-04",
    que_se_compro: "Cemento, arena y varilla para la fosa",
    negocio_pereira: "Depósito La 30 Pereira",
    valor: 3120000,
    factura_url: "/images/factura-ejemplo.svg",
  },
  {
    id: "gasto-3",
    fecha: "2026-09-15",
    que_se_compro: "Pintura anticorrosiva y sellador de piso",
    negocio_pereira: "Ferretería y Pinturas Pintuley",
    valor: 1450000,
    factura_url: "/images/factura-ejemplo.svg",
  },
  {
    id: "gasto-4",
    fecha: "2026-09-22",
    que_se_compro: "Perfiles metálicos para cubierta",
    negocio_pereira: "Aceros Risaralda",
    valor: 2390000,
    factura_url: "/images/factura-ejemplo.svg",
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
    titulo_corto: "Terreno y fosa del taller (ejemplo)",
    foto_antes_url: "/images/antes-ejemplo.svg",
    foto_despues_url: "/images/despues-ejemplo.svg",
    orden: 1,
  },
];

export const patrocinadoresEjemplo: Patrocinador[] = [
  {
    id: "pat-1",
    nombre: "Pintuley",
    logo_url: "/images/logo-pintuley.svg",
    orden: 1,
    activo: true,
  },
  {
    id: "pat-2",
    nombre: "Pintubebé",
    logo_url: "/images/logo-pintubebe.svg",
    orden: 2,
    activo: true,
  },
];
