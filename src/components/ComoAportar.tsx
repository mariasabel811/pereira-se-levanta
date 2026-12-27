"use client";

import { useEffect, useRef, useState } from "react";
import { QR_BANCOLOMBIA_BREB } from "@/lib/fotos";
import {
  registrarEventoPagina,
  type TipoEventoPagina,
} from "@/lib/track-event";

const CUENTA_VISIBLE = "270-666646-06";
const CUENTA_COPIA = "27066664606";
const CEDULA_VISIBLE = "42.108.189";
const CEDULA_COPIA = "42108189";
const LLAVE_BREB = "42108189";

type CampoCopia = "cuenta" | "cedula" | "llave";

const VALORES_COPIA: Record<CampoCopia, string> = {
  cuenta: CUENTA_COPIA,
  cedula: CEDULA_COPIA,
  llave: LLAVE_BREB,
};

const MENSAJES_COPIA: Record<CampoCopia, string> = {
  cuenta: "Número copiado. Gracias por estar.",
  cedula: "Cédula copiada. Gracias por estar.",
  llave: "Llave copiada. Gracias por estar.",
};

const EVENTO_COPIA: Record<CampoCopia, TipoEventoPagina> = {
  cuenta: "copiar_cuenta",
  cedula: "copiar_cc",
  llave: "copiar_llave",
};

async function copiarAlPortapapeles(valor: string) {
  try {
    await navigator.clipboard.writeText(valor);
  } catch {
    const campo = document.createElement("textarea");
    campo.value = valor;
    campo.setAttribute("readonly", "");
    campo.style.position = "absolute";
    campo.style.left = "-9999px";
    document.body.appendChild(campo);
    campo.select();
    document.execCommand("copy");
    document.body.removeChild(campo);
  }
}

export function ComoAportar() {
  const [copiado, setCopiado] = useState<CampoCopia | null>(null);
  const temporizador = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (temporizador.current) {
        window.clearTimeout(temporizador.current);
      }
    };
  }, []);

  async function copiar(campo: CampoCopia) {
    registrarEventoPagina(EVENTO_COPIA[campo]);
    await copiarAlPortapapeles(VALORES_COPIA[campo]);
    setCopiado(campo);
    if (temporizador.current) {
      window.clearTimeout(temporizador.current);
    }
    temporizador.current = window.setTimeout(() => setCopiado(null), 2200);
  }

  return (
    <section
      id="como-aportar"
      className="aparecer px-5 py-8 sm:px-8"
      aria-labelledby="aportar-titulo"
    >
      <div className="tarjeta mx-auto max-w-3xl px-6 py-8 sm:px-10">
        <h2
          id="aportar-titulo"
          className="font-display text-2xl font-bold text-tinta sm:text-3xl"
        >
          Cómo aportar
        </h2>
        <p className="mt-3 text-sm text-tinta-suave">
          Solo para cerrar los créditos de la reconstrucción del Taller TMG.
        </p>

        <p className="mt-6 text-sm tracking-wide text-salvia uppercase">
          Bancolombia · Cuenta de Ahorros
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-3">
          <p className="font-display text-3xl font-bold tracking-wide text-tinta sm:text-4xl">
            {CUENTA_VISIBLE}
          </p>
          <button
            type="button"
            onClick={() => copiar("cuenta")}
            className="rounded-full bg-terracota px-5 py-2.5 font-display text-sm font-bold text-papel transition duration-300 hover:bg-terracota-suave"
          >
            {copiado === "cuenta" ? "Copiado" : "Copiar número"}
          </button>
        </div>

        <p className="mt-6 text-sm text-tinta-suave">Titular</p>
        <p className="mt-1 font-display text-xl font-bold text-tinta">
          Dora Patricia Rojas
        </p>
        <p className="mt-1 text-sm italic leading-relaxed text-tinta-suave">
          Esposa de Nelson · Familia Taller TMG (cuenta dedicada en $0 para
          estos aportes)
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <p className="text-sm text-tinta">
            <span className="text-tinta-suave">C.C. </span>
            <span className="font-display text-lg font-bold tracking-wide">
              {CEDULA_VISIBLE}
            </span>
          </p>
          <button
            type="button"
            onClick={() => copiar("cedula")}
            className="rounded-full border border-papel-hondo bg-papel px-4 py-2 font-display text-sm font-semibold text-tinta-suave transition duration-300 hover:border-miel hover:text-tinta"
          >
            {copiado === "cedula" ? "Copiado" : "Copiar C.C."}
          </button>
        </div>

        <p className="mt-3 min-h-5 text-sm text-salvia" aria-live="polite">
          {copiado ? MENSAJES_COPIA[copiado] : ""}
        </p>

        <div className="mt-8 rounded-[1.5rem] bg-papel-hondo/90 px-4 py-5 sm:px-6 sm:py-6">
          <p className="text-center text-sm tracking-wide text-salvia uppercase">
            Bre-B · Bancolombia
          </p>

          <div className="mt-4 flex flex-col items-center gap-5 sm:flex-row sm:items-center sm:justify-center sm:gap-7">
            <div className="w-full max-w-[18.5rem] overflow-visible rounded-[1.25rem] bg-white p-2 shadow-sm ring-1 ring-[rgba(231,215,196,0.95)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={QR_BANCOLOMBIA_BREB}
                alt="Código QR oficial Bre-B Bancolombia. Llave 42108189"
                width={717}
                height={1280}
                className="h-auto w-full object-contain"
              />
            </div>

            <div className="flex w-full max-w-xs flex-col items-center text-center sm:items-start sm:text-left">
              <p className="text-sm text-tinta-suave">Llave Bre-B</p>
              <p className="mt-1 font-display text-2xl font-bold tracking-wide text-tinta">
                {LLAVE_BREB}
              </p>
              <button
                type="button"
                onClick={() => copiar("llave")}
                className="mt-3 rounded-full border border-papel-hondo bg-papel px-4 py-2 font-display text-sm font-semibold text-tinta-suave transition duration-300 hover:border-miel hover:text-tinta"
              >
                {copiado === "llave" ? "Copiado" : "Copiar llave"}
              </button>
              <a
                href={QR_BANCOLOMBIA_BREB}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => registrarEventoPagina("ver_qr")}
                className="mt-3 inline-flex rounded-full bg-salvia px-4 py-2 font-display text-sm font-bold text-papel transition duration-300 hover:bg-salvia-suave"
              >
                Guardar / ver QR
              </a>
              <p className="mt-4 text-sm leading-relaxed text-tinta-suave">
                Con Bre-B puedes escanear el QR o transferir a la llave{" "}
                {LLAVE_BREB} desde Bancolombia, Nequi, Daviplata o cualquier
                banco en Colombia.
              </p>
            </div>
          </div>
        </div>

        <p className="mt-5 inline-flex rounded-full bg-papel-hondo px-4 py-2 text-sm text-tinta-suave">
          Wompi: próximamente
        </p>
      </div>
    </section>
  );
}
