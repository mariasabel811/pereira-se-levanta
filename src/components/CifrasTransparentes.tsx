"use client";

import { useState } from "react";
import { FacturaMuestra } from "@/components/FacturaMuestra";
import { FotoModal } from "@/components/FotoModal";
import {
  formatoCop,
  formatoFechaCorta,
  formatoFechaHoraBogota,
} from "@/lib/formato";
import type { Gasto, ResumenCifras } from "@/lib/types";

function esFacturaReal(url: string | null): url is string {
  if (!url) return false;
  return !url.endsWith(".svg") && !url.includes("factura-ejemplo");
}

type CifrasTransparentesProps = {
  cifras: ResumenCifras;
  gastos: Gasto[];
  ultimaActualizacion: string | null;
};

export function CifrasTransparentes({
  cifras,
  gastos,
  ultimaActualizacion,
}: CifrasTransparentesProps) {
  const [abierto, setAbierto] = useState(false);
  const [factura, setFactura] = useState<{
    src: string | null;
    alt: string;
  } | null>(null);
  const sinMovimientos = gastos.length === 0;
  const fechaHora = ultimaActualizacion
    ? formatoFechaHoraBogota(ultimaActualizacion)
    : null;

  return (
    <section className="aparecer px-5 py-8 sm:px-8" aria-labelledby="cifras-titulo">
      <div className="mx-auto max-w-3xl">
        <h2
          id="cifras-titulo"
          className="text-center font-display text-2xl font-bold text-tinta sm:text-3xl"
        >
          Cada peso
        </h2>
        <p className="mt-2 text-center text-sm text-tinta-suave">
          Recaudado, abonado a la reconstrucción y listo para el próximo abono.
        </p>

        <div className="tarjeta mt-6 px-5 py-8 text-center sm:px-8">
          <p className="text-sm tracking-wide text-tinta-suave uppercase">
            Recaudado
          </p>
          <p className="mt-2 font-display text-4xl font-extrabold text-tinta sm:text-6xl">
            {formatoCop(cifras.total_recolectado)}
          </p>
          {fechaHora ? (
            <p className="mx-auto mt-4 inline-block max-w-full rounded-full bg-miel-suave/45 px-4 py-1.5 text-sm leading-snug text-tinta">
              Última actualización: {fechaHora} (hora Colombia)
            </p>
          ) : null}
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-tinta-suave">
            Actualizamos el saldo por cortes cada hora o hora y media (de 8:00
            a.m. a 7:00 p.m.) mientras terminamos de automatizarlo. Si acabas de
            aportar, verás tu apoyo reflejado en el próximo corte.
          </p>
          <p className="mt-2 text-sm text-tinta-suave">
            Total solidario · sin nombres de donantes
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {sinMovimientos ? (
              <div className="rounded-[1.4rem] bg-terracota-suave/25 px-4 py-5 text-left">
                <p className="text-xs tracking-wide text-tinta-suave uppercase">
                  Abonado a reconstrucción
                </p>
                <p className="mt-1 font-display text-2xl font-bold text-tinta sm:text-3xl">
                  {formatoCop(cifras.total_gastado)}
                </p>
              </div>
            ) : (
              <button
                type="button"
                aria-expanded={abierto}
                onClick={() => setAbierto((valor) => !valor)}
                className="rounded-[1.4rem] bg-terracota-suave/25 px-4 py-5 text-left transition duration-300 hover:bg-terracota-suave/40"
              >
                <span className="block text-xs tracking-wide text-tinta-suave uppercase">
                  Abonado a reconstrucción
                </span>
                <span className="mt-1 block font-display text-2xl font-bold text-tinta sm:text-3xl">
                  {formatoCop(cifras.total_gastado)}
                </span>
                <span className="mt-2 block text-sm text-terracota">
                  {abierto ? "Ocultar soportes" : "Ver facturas y abonos"}
                </span>
              </button>
            )}

            <div className="rounded-[1.4rem] bg-salvia-suave/30 px-4 py-5 text-left">
              <p className="text-xs tracking-wide text-tinta-suave uppercase">
                Disponible para el próximo abono
              </p>
              <p className="mt-1 font-display text-2xl font-bold text-tinta sm:text-3xl">
                {formatoCop(cifras.disponible)}
              </p>
            </div>
          </div>
        </div>

        {sinMovimientos ? (
          <p className="mx-auto mt-4 max-w-xl text-center text-sm leading-relaxed text-tinta-suave">
            Campaña recién abierta — aún no se registran aportes ni abonos.
            Apenas llegue el primer aporte, aquí verás cada peso y cada soporte
            en tiempo real.
          </p>
        ) : null}

        <div
          className={`grid transition-[grid-template-rows] duration-500 ease-out ${
            abierto ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <div className="overflow-hidden">
            {sinMovimientos ? null : (
              <ul className="mt-4 space-y-3">
                {gastos.map((gasto) => (
                  <li key={gasto.id} className="tarjeta flex items-center gap-3 p-4">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-tinta-suave">
                        {formatoFechaCorta(gasto.fecha)}
                      </p>
                      <p className="mt-1 font-display text-base font-bold text-tinta">
                        {gasto.que_se_compro}
                      </p>
                      <p className="mt-1 text-sm text-salvia">
                        {gasto.negocio_pereira}
                      </p>
                      <p className="mt-2 font-display text-lg font-bold text-tinta">
                        {formatoCop(gasto.valor)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setFactura({
                          src: esFacturaReal(gasto.factura_url)
                            ? gasto.factura_url
                            : null,
                          alt: esFacturaReal(gasto.factura_url)
                            ? `Soporte de ${gasto.que_se_compro}`
                            : `Soporte pendiente de ${gasto.que_se_compro}`,
                        })
                      }
                      className="shrink-0 overflow-hidden rounded-2xl border border-papel-hondo"
                      aria-label={
                        esFacturaReal(gasto.factura_url)
                          ? `Ver soporte de ${gasto.que_se_compro}`
                          : `Ver soporte pendiente de ${gasto.que_se_compro}`
                      }
                    >
                      {esFacturaReal(gasto.factura_url) ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={gasto.factura_url}
                          alt=""
                          className="h-20 w-16 object-cover"
                        />
                      ) : (
                        <FacturaMuestra compacta />
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      {factura ? (
        <FotoModal
          src={factura.src ?? undefined}
          alt={factura.alt}
          onClose={() => setFactura(null)}
        >
          {factura.src ? undefined : <FacturaMuestra />}
        </FotoModal>
      ) : null}
    </section>
  );
}
