import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export type TipoEventoPagina =
  | "visita"
  | "copiar_cuenta"
  | "copiar_llave"
  | "copiar_cc"
  | "ver_qr";

export type DispositivoEvento = "movil" | "escritorio" | "desconocido";

const CLAVE_VISITA = "psl_visita_registrada";
const AGENTE_MOVIL =
  /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile/i;

let clienteCache: SupabaseClient | null | undefined;
let visitaEnMemoria = false;

function obtenerCliente(): SupabaseClient | null {
  if (clienteCache !== undefined) {
    return clienteCache;
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anon) {
    clienteCache = null;
    return null;
  }

  clienteCache = createClient(url, anon, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
  return clienteCache;
}

function detectarDispositivo(): DispositivoEvento {
  try {
    const anchoMovil = window.innerWidth < 768;
    const agenteMovil = AGENTE_MOVIL.test(navigator.userAgent);
    return anchoMovil || agenteMovil ? "movil" : "escritorio";
  } catch {
    return "desconocido";
  }
}

export function registrarEventoPagina(tipo: TipoEventoPagina): void {
  try {
    if (typeof window === "undefined") {
      return;
    }

    const supabase = obtenerCliente();
    if (!supabase) {
      return;
    }

    void Promise.resolve(
      supabase.from("eventos_pagina").insert({
        tipo,
        dispositivo: detectarDispositivo(),
      }),
    ).catch(() => undefined);
  } catch {
    // El registro nunca debe interrumpir la página ni los botones de copia.
  }
}

export function registrarVisitaPagina(): void {
  try {
    if (typeof window === "undefined" || visitaEnMemoria) {
      return;
    }

    try {
      if (sessionStorage.getItem(CLAVE_VISITA)) {
        visitaEnMemoria = true;
        return;
      }
      sessionStorage.setItem(CLAVE_VISITA, "1");
    } catch {
      // sessionStorage puede fallar en modo privado; el flag en memoria evita dobles en StrictMode.
    }

    visitaEnMemoria = true;
    registrarEventoPagina("visita");
  } catch {
    // Silencioso: una visita no registrada no afecta la experiencia.
  }
}
