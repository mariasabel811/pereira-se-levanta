import { LogoTmg } from "@/components/LogoTmg";

type FraseDelDiaProps = {
  texto: string;
};

export function FraseDelDia({ texto }: FraseDelDiaProps) {
  return (
    <section className="aparecer px-5 pb-8 pt-8 text-center sm:px-8 sm:pt-10">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-5">
        <LogoTmg tamano="hero" />
        <div className="text-center sm:text-left">
          <p className="font-display text-sm tracking-[0.22em] text-terracota uppercase">
            Pereira se levanta
          </p>
          <p className="mt-2 text-sm text-tinta-suave">
            Taller TMG · Familia y equipo
          </p>
        </div>
      </div>
      <h1 className="mx-auto mt-5 max-w-3xl font-display text-[2rem] leading-tight font-bold text-tinta sm:text-5xl sm:leading-[1.15]">
        {texto}
      </h1>
      <div className="mx-auto mt-8 h-1.5 w-24 rounded-full bg-miel" />
    </section>
  );
}
