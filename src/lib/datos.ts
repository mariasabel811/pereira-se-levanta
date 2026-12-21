import {
  antesDespuesEjemplo,
  cifrasEjemplo,
  etapasEjemplo,
  frasesEjemplo,
  gastosEjemplo,
  patrocinadoresEjemplo,
} from "@/lib/ejemplo-datos";
import { fechaBogota, indiceDelDia } from "@/lib/formato";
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

function listaOEjemplo<T>(filas: T[] | null | undefined, ejemplo: T[]): {
  filas: T[];
  ejemplo: boolean;
} {
  if (!filas || filas.length === 0) {
    return { filas: ejemplo, ejemplo: true };
  }
  return { filas, ejemplo: false };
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

function frasesDesactualizadas(frases: FraseDiaria[]): boolean {
  return frases.some((frase) => textoDeCasa(frase.texto));
}

const ETAPAS_ANTERIORES = [
  "limpieza del terreno",
  "bases y fosa nueva",
  "techo y estructura",
  "herramienta y piso",
  "segundo piso familiar",
  "capacitación en vehículos eléctricos",
];

function etapasDesactualizadas(etapas: EtapaSueno[]): boolean {
  return etapas.some((etapa) => {
    const titulo = etapa.titulo.toLowerCase();
    return (
      tieneIlustracion(etapa.foto_url) ||
      textoDeCasa(etapa.titulo) ||
      ETAPAS_ANTERIORES.includes(titulo)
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

function cifrasVacias(cifras: ResumenCifras | null): boolean {
  if (!cifras) return true;
  return (
    Number(cifras.total_recolectado) === 0 &&
    Number(cifras.total_gastado) === 0 &&
    Number(cifras.disponible) === 0
  );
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
      cifras: cifrasEjemplo,
      gastos: [...gastosEjemplo].toSorted((a, b) => b.fecha.localeCompare(a.fecha)),
      antesDespues: antesDespuesEjemplo,
      patrocinadores: patrocinadoresEjemplo,
      usandoEjemplo: true,
    };
  }

  const [frasesRes, etapasRes, cifrasRes, gastosRes, fotosRes, patrocinioRes] =
    await Promise.all([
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
    ]);

  const frasesRemotas = listaOEjemplo(
    frasesRes.error ? null : (frasesRes.data as FraseDiaria[] | null),
    frasesEjemplo,
  );
  const etapasRemotas = listaOEjemplo(
    etapasRes.error ? null : (etapasRes.data as EtapaSueno[] | null),
    etapasEjemplo,
  );
  const gastosRemotos = listaOEjemplo(
    gastosRes.error ? null : (gastosRes.data as Gasto[] | null),
    gastosEjemplo,
  );
  const fotosRemotas = listaOEjemplo(
    fotosRes.error ? null : (fotosRes.data as FotoAntesDespues[] | null),
    antesDespuesEjemplo,
  );

  const frases = frasesDesactualizadas(frasesRemotas.filas)
    ? { filas: frasesEjemplo, ejemplo: true }
    : frasesRemotas;
  const etapas = etapasDesactualizadas(etapasRemotas.filas)
    ? { filas: etapasEjemplo, ejemplo: true }
    : etapasRemotas;
  const gastos = {
    filas: gastosSinIlustracion(gastosRemotos.filas),
    ejemplo: gastosRemotos.ejemplo,
  };
  const fotos = fotosDesactualizadas(fotosRemotas.filas)
    ? { filas: antesDespuesEjemplo, ejemplo: true }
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
  const usarCifrasEjemplo = cifrasVacias(cifrasRemotas);

  return {
    frases: frases.filas,
    etapas: etapas.filas,
    cifras: usarCifrasEjemplo ? cifrasEjemplo : cifrasRemotas!,
    gastos: gastos.filas.toSorted((a, b) => b.fecha.localeCompare(a.fecha)),
    antesDespues: fotos.filas,
    patrocinadores: patrocinadores.filas,
    usandoEjemplo:
      frases.ejemplo ||
      etapas.ejemplo ||
      gastos.ejemplo ||
      fotos.ejemplo ||
      patrocinadores.ejemplo ||
      usarCifrasEjemplo,
  };
}
