"use client";

import { useState } from "react";
import { FotoModal } from "@/components/FotoModal";
import { formatoFechaCorta } from "@/lib/formato";
import type { EtapaSueno } from "@/lib/types";

type BarraDelSuenoProps = {
  etapas: EtapaSueno[];
};

function clasesNodo(estado: EtapaSueno["estado"]): string {
  if (estado === "cumplida") {
    return "brillo-cumplida border-salvia bg-miel-suave text-tinta";
  }
  if (estado === "en_progreso") {
    return "border-miel bg-miel-suave/70 text-tinta ring-4 ring-salvia-suave/50";
  }
  return "border-papel-hondo bg-papel text-tinta-suave";
}

export function BarraDelSueno({ etapas }: BarraDelSuenoProps) {
  const [foto, setFoto] = useState<{ src: string; alt: string } | null>(null);
  const ordenadas = etapas.toSorted((a, b) => a.orden - b.orden);

  return (
    <section className="aparecer px-5 py-8 sm:px-8" aria-labelledby="sueno-titulo">
      <div className="mx-auto max-w-5xl">
        <h2
          id="sueno-titulo"
          className="text-center font-display text-2xl font-bold text-tinta sm:text-3xl"
        >
          El camino de la reconstrucción
        </h2>
        <p className="mt-2 text-center text-sm text-tinta-suave">
          Los aportes van solo a cerrar los compromisos de la reconstrucción.
        </p>

        <ol className="relative mt-8 space-y-4 md:grid md:grid-cols-3 md:items-stretch md:gap-5 md:space-y-0 lg:grid-cols-6">
          <span
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-[1.35rem] w-1 rounded-full bg-papel-hondo md:hidden"
          />
          {ordenadas.map((etapa) => {
            const tieneFoto = Boolean(etapa.foto_url);
            const contenido = (
              <>
                <span
                  className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 font-display text-lg font-bold ${clasesNodo(etapa.estado)}`}
                >
                  {etapa.orden}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-base font-bold text-tinta md:min-h-[4.8rem]">
                    {etapa.titulo}
                  </span>
                  <span className="mt-1 mb-1 block text-xs tracking-wide text-tinta-suave uppercase md:mb-2">
                    {etapa.estado === "cumplida"
                      ? etapa.fecha_cumplida
                        ? formatoFechaCorta(etapa.fecha_cumplida)
                        : "Cumplida"
                      : etapa.estado === "en_progreso"
                        ? "En camino"
                        : "Por venir"}
                  </span>
                </span>
                {etapa.foto_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={etapa.foto_url}
                    alt=""
                    className="h-16 w-20 rounded-2xl object-cover md:h-20 md:w-full"
                  />
                ) : (
                  <span className="hidden h-16 w-20 rounded-2xl bg-papel-hondo md:block md:h-20 md:w-full" />
                )}
              </>
            );

            return (
              <li key={etapa.id} className="relative">
                {tieneFoto ? (
                  <button
                    type="button"
                    onClick={() =>
                      setFoto({
                        src: etapa.foto_url!,
                        alt: etapa.titulo,
                      })
                    }
                    className="tarjeta flex h-full w-full items-center gap-3 p-3 text-left transition duration-300 hover:-translate-y-0.5 md:flex-col md:items-stretch md:p-4"
                  >
                    {contenido}
                  </button>
                ) : (
                  <div className="tarjeta flex h-full w-full items-center gap-3 p-3 md:flex-col md:items-stretch md:p-4">
                    {contenido}
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </div>

      {foto ? (
        <FotoModal src={foto.src} alt={foto.alt} onClose={() => setFoto(null)} />
      ) : null}
    </section>
  );
}
