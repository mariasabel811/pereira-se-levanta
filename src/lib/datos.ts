import {
  antesDespuesEjemplo,
  etapasEjemplo,
  frasesEjemplo,
  patrocinadoresEjemplo,
} from "@/lib/ejemplo-datos";
import { fechaBogota, indiceDelDia } from "@/lib/formato";
import { normalizarPatrocinadores } from "@/lib/patrocinio";
import { crearClientePublico } from "@/lib/supabase";
import type {
  DatosPagina,
  EtapaSueno,
  FotoAntesDespues,
  FraseDiaria,
  Gasto,
  Patrocinador,
  ResumenCifras,
} from "@/lib/types";

export const CIFRAS_EN_CERO: ResumenCifras = {
  total_recolectado: 0,
  total_gastado: 0,
  disponible: 0,
  negocios_beneficiados: 0,
};

function listaOEjemplo<T>(filas: T[] | null | undefined, ejemplo: T[]): T[] {
  if (!filas || filas.length === 0) {
    return ejemplo;
  }
  return filas;
}

const ILUSTRACIONES_VIEJAS = [
  "etapa-limpieza.svg",
  "etapa-fosa.svg",
  "etapa-techo.svg",
  "antes-ejemplo.svg",
  "despues-ejemplo.svg",
  "factura-ejemplo.svg",
];

function tieneIlustracion(url: string | null | undefined): boolean {
  if (!url) return false;
  return ILUSTRACIONES_VIEJAS.some((nombre) => url.includes(nombre));
}

function textoDeCasa(texto: string | null | undefined): boolean {
  if (!texto) return false;
  const normalizado = texto.toLowerCase();
  return (
    normalizado.includes("hogar") ||
    normalizado.includes("vivienda") ||
    normalizado.includes("piso familiar") ||
    normalizado.includes("en casas") ||
    normalizado.includes("una familia de pereira")
  );
}

const FRASES_ANTERIORES = [
  "cada herramienta",
  "cada ladrillo",
  "sueño más grande",
  "taller de nelson",
];

function frasesDesactualizadas(frases: FraseDiaria[]): boolean {
  return frases.some((frase) => {
    const texto = frase.texto.toLowerCase();
    return (
      textoDeCasa(frase.texto) ||
      FRASES_ANTERIORES.some((fragmento) => texto.includes(fragmento))
    );
  });
}

const ETAPAS_VIGENTES = [
  "limpieza de escombros",
  "techo nuevo y estructura",
  "piso epóxico y bahías",
  "adecuación eléctrica e iluminación",
  "cierre de créditos de reconstrucción",
  "taller tmg libre de deudas del sismo",
];

const ETAPAS_ANTERIORES = [
  "limpieza del terreno",
  "bases y fosa nueva",
  "techo y estructura",
  "herramienta y piso",
  "segundo piso familiar",
  "capacitación en vehículos eléctricos",
  "movilidad eléctrica e iluminación",
  "oficinas del segundo piso",
  "equipamiento completo del taller",
];

const FOTOS_ETAPA_ANTERIORES = [
  "despues-cargador-ev.jpg",
  "obra-segundo-piso.jpg",
];

function etapasDesactualizadas(etapas: EtapaSueno[]): boolean {
  if (etapas.length !== ETAPAS_VIGENTES.length) return true;

  const titulos = etapas.map((etapa) => etapa.titulo.toLowerCase());
  if (ETAPAS_VIGENTES.some((titulo) => !titulos.includes(titulo))) {
    return true;
  }

  return etapas.some((etapa) => {
    const titulo = etapa.titulo.toLowerCase();
    const foto = etapa.foto_url ?? "";
    return (
      tieneIlustracion(etapa.foto_url) ||
      textoDeCasa(etapa.titulo) ||
      ETAPAS_ANTERIORES.includes(titulo) ||
      FOTOS_ETAPA_ANTERIORES.some((nombre) => foto.includes(nombre))
    );
  });
}

function fotosDesactualizadas(fotos: FotoAntesDespues[]): boolean {
  return fotos.some(
    (foto) =>
      tieneIlustracion(foto.foto_antes_url) ||
      tieneIlustracion(foto.foto_despues_url) ||
      textoDeCasa(foto.titulo_corto) ||
      (foto.titulo_corto ?? "").toLowerCase().includes("ejemplo"),
  );
}

function gastosSinIlustracion(gastos: Gasto[]): Gasto[] {
  return gastos.map((gasto) =>
    tieneIlustracion(gasto.factura_url)
      ? { ...gasto, factura_url: null }
      : gasto,
  );
}

function numeroOCero(valor: unknown): number {
  const numero = Number(valor);
  return Number.isFinite(numero) ? numero : 0;
}

function cifrasReales(cifras: ResumenCifras | null): ResumenCifras {
  if (!cifras) return CIFRAS_EN_CERO;
  return {
    total_recolectado: numeroOCero(cifras.total_recolectado),
    total_gastado: numeroOCero(cifras.total_gastado),
    disponible: numeroOCero(cifras.disponible),
    negocios_beneficiados: numeroOCero(cifras.negocios_beneficiados),
  };
}

function gastosReales(filas: Gasto[] | null | undefined): Gasto[] {
  if (!filas || filas.length === 0) return [];
  return gastosSinIlustracion(filas).toSorted((a, b) =>
    b.fecha.localeCompare(a.fecha),
  );
}

function marcaDeTiempo(
  error: unknown,
  fila: { created_at?: string | null } | null,
): string | null {
  if (error || !fila?.created_at) return null;
  const parsed = new Date(fila.created_at);
  return Number.isNaN(parsed.getTime()) ? null : fila.created_at;
}

function masReciente(a: string | null, b: string | null): string | null {
  if (!a) return b;
  if (!b) return a;
  return new Date(a).getTime() >= new Date(b).getTime() ? a : b;
}

export function elegirFraseDelDia(frases: FraseDiaria[]): string {
  const activas = frases
    .filter((frase) => frase.activa)
    .toSorted((a, b) => a.orden - b.orden);

  if (activas.length === 0) {
    return frasesEjemplo[0].texto;
  }

  const indice = indiceDelDia(fechaBogota(), activas.length);
  return activas[indice]?.texto ?? activas[0].texto;
}

export async function cargarDatos(): Promise<DatosPagina> {
  const supabase = crearClientePublico();

  if (!supabase) {
    return {
      frases: frasesEjemplo,
      etapas: etapasEjemplo,
      cifras: CIFRAS_EN_CERO,
      gastos: [],
      antesDespues: antesDespuesEjemplo,
      patrocinadores: normalizarPatrocinadores(patrocinadoresEjemplo),
      ultimaActualizacion: null,
    };
  }

  const [
    frasesRes,
    etapasRes,
    cifrasRes,
    gastosRes,
    fotosRes,
    patrocinioRes,
    ultimoIngresoRes,
    ultimoGastoRes,
  ] = await Promise.all([
    supabase
      .from("frases_diarias")
      .select("id, texto, activa, orden")
      .eq("activa", true)
      .order("orden", { ascending: true }),
    supabase
      .from("etapas_sueno")
      .select("id, orden, titulo, estado, foto_url, fecha_cumplida")
      .order("orden", { ascending: true }),
    supabase
      .from("resumen_cifras")
      .select(
        "total_recolectado, total_gastado, disponible, negocios_beneficiados",
      )
      .maybeSingle(),
    supabase
      .from("gastos")
      .select("id, fecha, que_se_compro, negocio_pereira, valor, factura_url")
      .order("fecha", { ascending: false }),
    supabase
      .from("antes_despues")
      .select("id, titulo_corto, foto_antes_url, foto_despues_url, orden")
      .order("orden", { ascending: true }),
    supabase
      .from("patrocinadores")
      .select("id, nombre, logo_url, orden, activo")
      .eq("activo", true)
      .order("orden", { ascending: true }),
    supabase
      .from("ingresos")
      .select("created_at")
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle(),
    supabase
      .from("gastos")
      .select("created_at")
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle(),
  ]);

  const frasesRemotas = listaOEjemplo(
    frasesRes.error ? null : (frasesRes.data as FraseDiaria[] | null),
    frasesEjemplo,
  );
  const etapasRemotas = listaOEjemplo(
    etapasRes.error ? null : (etapasRes.data as EtapaSueno[] | null),
    etapasEjemplo,
  );
  const fotosRemotas = listaOEjemplo(
    fotosRes.error ? null : (fotosRes.data as FotoAntesDespues[] | null),
    antesDespuesEjemplo,
  );

  const frases = frasesDesactualizadas(frasesRemotas)
    ? frasesEjemplo
    : frasesRemotas;
  const etapas = etapasDesactualizadas(etapasRemotas)
    ? etapasEjemplo
    : etapasRemotas;
  const fotos = fotosDesactualizadas(fotosRemotas)
    ? antesDespuesEjemplo
    : fotosRemotas;
  const patrocinadores = listaOEjemplo(
    patrocinioRes.error
      ? null
      : (patrocinioRes.data as Patrocinador[] | null),
    patrocinadoresEjemplo,
  );

  const cifrasRemotas = cifrasRes.error
    ? null
    : (cifrasRes.data as ResumenCifras | null);
  const gastos = gastosReales(
    gastosRes.error ? null : (gastosRes.data as Gasto[] | null),
  );
  const ultimaActualizacion = masReciente(
    marcaDeTiempo(
      ultimoIngresoRes.error,
      ultimoIngresoRes.data as { created_at?: string | null } | null,
    ),
    marcaDeTiempo(
      ultimoGastoRes.error,
      ultimoGastoRes.data as { created_at?: string | null } | null,
    ),
  );

  return {
    frases,
    etapas,
    cifras: cifrasReales(cifrasRemotas),
    gastos,
    antesDespues: fotos,
    patrocinadores: normalizarPatrocinadores(patrocinadores),
    ultimaActualizacion,
  };
}
