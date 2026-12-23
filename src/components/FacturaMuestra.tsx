type FacturaMuestraProps = {
  compacta?: boolean;
};

export function FacturaMuestra({ compacta = false }: FacturaMuestraProps) {
  if (compacta) {
    return (
      <div className="flex h-20 w-16 flex-col items-center justify-center rounded-2xl border border-papel-hondo bg-papel px-1.5 text-center">
        <span className="font-display text-[10px] font-bold leading-tight text-tinta">
          Soporte
        </span>
        <span className="mt-1 text-[9px] leading-tight text-tinta-suave">
          de muestra
        </span>
      </div>
    );
  }

  return (
    <div className="px-6 pb-8">
      <div className="mx-auto max-w-md rounded-[1.5rem] border border-papel-hondo bg-papel-hondo/50 px-6 py-10 text-center">
        <p className="text-xs tracking-[0.18em] text-salvia uppercase">
          Pereira se levanta
        </p>
        <h3 className="mt-4 font-display text-2xl font-bold text-tinta">
          Factura / soporte de reconstrucción (muestra)
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-tinta-suave">
          En espera de las facturas y créditos reales de Nelson.
        </p>
      </div>
    </div>
  );
}
