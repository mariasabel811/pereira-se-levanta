export function HistoriaTaller() {
  return (
    <section
      className="aparecer px-5 pb-4 sm:px-8"
      aria-labelledby="historia-titulo"
    >
      <div className="tarjeta mx-auto max-w-3xl px-6 py-8 text-center sm:px-10">
        <p className="text-sm tracking-wide text-salvia uppercase">
          Pereira
        </p>
        <h2
          id="historia-titulo"
          className="mt-2 font-display text-2xl font-bold text-tinta sm:text-3xl"
        >
          Familia y equipo del taller TMG
        </h2>
        <blockquote className="mx-auto mt-5 max-w-2xl">
          <p className="font-display text-lg leading-relaxed text-tinta sm:text-xl">
            «No queremos aprovechar la generosidad de nadie. Queremos compartir
            nuestra historia con honestidad y recibir con gratitud a quienes,
            libremente, quieran ayudarnos a terminar de levantarnos».
          </p>
          <footer className="mt-3 text-sm text-tinta-suave">
            — Familia y equipo del taller TMG
          </footer>
        </blockquote>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-tinta-suave">
          Sus sueños —electromovilidad, formación y empleo— siguen vivos y los
          construirán paso a paso con su propio trabajo. Hoy, la solidaridad va
          solo a cerrar los compromisos de la reconstrucción.
        </p>
      </div>
    </section>
  );
}
