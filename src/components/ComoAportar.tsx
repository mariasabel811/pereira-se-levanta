"use client";

import { useEffect, useRef, useState } from "react";

const CUENTA_VISIBLE = "270-666646-06";
const CUENTA_COPIA = "27066664606";
const CEDULA_VISIBLE = "42.108.189";
const CEDULA_COPIA = "42108189";

type CampoCopia = "cuenta" | "cedula";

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
    await copiarAlPortapapeles(campo === "cuenta" ? CUENTA_COPIA : CEDULA_COPIA);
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
          {copiado === "cuenta"
            ? "Número copiado. Gracias por estar."
            : copiado === "cedula"
              ? "Cédula copiada. Gracias por estar."
              : ""}
        </p>

        <p className="mt-5 inline-flex rounded-full bg-papel-hondo px-4 py-2 text-sm text-tinta-suave">
          Código QR y link de Wompi: próximamente
        </p>
      </div>
    </section>
  );
}
