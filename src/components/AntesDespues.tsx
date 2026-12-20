"use client";

import { useCallback, useRef, useState } from "react";
import type { FotoAntesDespues } from "@/lib/types";

type AntesDespuesProps = {
  items: FotoAntesDespues[];
};

export function AntesDespues({ items }: AntesDespuesProps) {
  const [indice, setIndice] = useState(0);
  const [posicion, setPosicion] = useState(50);
  const marco = useRef<HTMLDivElement>(null);
  const arrastrando = useRef(false);
  const actual = items[indice] ?? items[0];

  const mover = useCallback((clientX: number) => {
    const nodo = marco.current;
    if (!nodo) return;
    const rect = nodo.getBoundingClientRect();
    const x = Math.min(Math.max(clientX - rect.left, 0), rect.width);
    setPosicion((x / rect.width) * 100);
  }, []);

  if (!actual) return null;

  return (
    <section className="aparecer px-5 py-8 sm:px-8" aria-labelledby="fotos-titulo">
      <div className="mx-auto max-w-3xl">
        <h2
          id="fotos-titulo"
          className="text-center font-display text-2xl font-bold text-tinta sm:text-3xl"
        >
          Antes y después
        </h2>
        {actual.titulo_corto ? (
          <p className="mt-2 text-center text-sm text-tinta-suave">
            {actual.titulo_corto}
          </p>
        ) : null}

        <div
          ref={marco}
          role="slider"
          tabIndex={0}
          aria-label="Comparar antes y después"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(posicion)}
          className="tarjeta relative mt-6 aspect-[3/2] cursor-ew-resize touch-none overflow-hidden outline-none focus-visible:ring-4 focus-visible:ring-miel/50"
          onPointerDown={(event) => {
            arrastrando.current = true;
            event.currentTarget.setPointerCapture(event.pointerId);
            mover(event.clientX);
          }}
          onPointerMove={(event) => {
            if (arrastrando.current) mover(event.clientX);
          }}
          onPointerUp={() => {
            arrastrando.current = false;
          }}
          onPointerCancel={() => {
            arrastrando.current = false;
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              setPosicion((valor) => Math.max(0, valor - 4));
            }
            if (event.key === "ArrowRight") {
              event.preventDefault();
              setPosicion((valor) => Math.min(100, valor + 4));
            }
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={actual.foto_despues_url}
            alt="Después"
            className="absolute inset-0 h-full w-full object-cover"
            draggable={false}
          />
          <div
            className="absolute inset-y-0 left-0 overflow-hidden"
            style={{ width: `${posicion}%` }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={actual.foto_antes_url}
              alt="Antes"
              className="absolute inset-0 h-full max-w-none object-cover"
              style={{
                width: posicion > 0 ? `${10000 / posicion}%` : "100%",
              }}
              draggable={false}
            />
          </div>
          <div
            className="absolute inset-y-0 z-10 w-1 -translate-x-1/2 bg-papel shadow"
            style={{ left: `${posicion}%` }}
          >
            <span className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-papel text-tinta shadow-md">
              ↔
            </span>
          </div>
        </div>
        <div className="mt-3 flex justify-between px-1 text-xs tracking-wide text-tinta-suave uppercase">
          <span>Antes</span>
          <span>Después</span>
        </div>

        {items.length > 1 ? (
          <div className="mt-4 flex justify-center gap-2">
            {items.map((item, itemIndex) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Ver comparación ${itemIndex + 1}`}
                onClick={() => {
                  setIndice(itemIndex);
                  setPosicion(50);
                }}
                className={`h-2.5 rounded-full transition ${
                  itemIndex === indice ? "w-8 bg-miel" : "w-2.5 bg-papel-hondo"
                }`}
              />
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
