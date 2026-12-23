"use client";

import { useState } from "react";

const CUENTA = "000-000000-00 (ejemplo)";

export function ComoAportar() {
  const [copiado, setCopiado] = useState(false);

  async function copiar() {
    try {
      await navigator.clipboard.writeText(CUENTA);
    } catch {
      const campo = document.createElement("textarea");
      campo.value = CUENTA;
      campo.setAttribute("readonly", "");
      campo.style.position = "absolute";
      campo.style.left = "-9999px";
      document.body.appendChild(campo);
      campo.select();
      document.execCommand("copy");
      document.body.removeChild(campo);
    }
    setCopiado(true);
    window.setTimeout(() => setCopiado(false), 2200);
  }

  return (
    <section className="aparecer px-5 py-8 sm:px-8" aria-labelledby="aportar-titulo">
      <div className="mx-auto grid max-w-4xl gap-4 md:grid-cols-[1.3fr_0.9fr]">
        <div className="tarjeta px-6 py-8">
          <h2
            id="aportar-titulo"
            className="font-display text-2xl font-bold text-tinta sm:text-3xl"
          >
            Cómo aportar
          </h2>
          <p className="mt-3 text-sm text-tinta-suave">
            Solo para cerrar los créditos de la reconstrucción del Taller TMG.
          </p>
          <p className="mt-4 text-sm text-tinta-suave">
            Cuenta a nombre de Nelson · Próximamente
          </p>
          <p className="mt-3 font-display text-2xl font-bold tracking-wide text-tinta sm:text-3xl">
            000-000000-00
            <span className="mt-1 block text-lg font-semibold text-tinta-suave sm:mt-0 sm:inline sm:text-3xl sm:text-tinta">
              {" "}
              (ejemplo)
            </span>
          </p>
          <button
            type="button"
            onClick={copiar}
            className="mt-6 rounded-full bg-terracota px-6 py-3 font-display text-base font-bold text-papel transition duration-300 hover:bg-terracota-suave"
          >
            {copiado ? "Copiado" : "Copiar"}
          </button>
          <p className="mt-3 min-h-5 text-sm text-salvia" aria-live="polite">
            {copiado ? "Número copiado. Gracias por estar." : ""}
          </p>
        </div>

        <div className="tarjeta flex flex-col items-center justify-center px-6 py-8 text-center">
          <div className="flex h-40 w-40 items-center justify-center rounded-[1.5rem] border-2 border-dashed border-miel bg-papel-hondo/70">
            <span className="px-4 text-sm text-tinta-suave">QR de Wompi</span>
          </div>
          <p className="mt-4 text-sm text-tinta-suave">Próximamente</p>
        </div>
      </div>
    </section>
  );
}
