type FraseDelDiaProps = {
  texto: string;
};

export function FraseDelDia({ texto }: FraseDelDiaProps) {
  return (
    <section className="aparecer px-5 pb-8 pt-8 text-center sm:px-8 sm:pt-10">
      <p className="font-display text-sm tracking-[0.22em] text-terracota uppercase">
        Pereira se levanta
      </p>
      <p className="mt-2 text-sm text-tinta-suave">
        Taller TMG · Familia y equipo
      </p>
      <h1 className="mx-auto mt-5 max-w-3xl font-display text-[2rem] leading-tight font-bold text-tinta sm:text-5xl sm:leading-[1.15]">
        {texto}
      </h1>
      <div className="mx-auto mt-8 h-1.5 w-24 rounded-full bg-miel" />
    </section>
  );
}
