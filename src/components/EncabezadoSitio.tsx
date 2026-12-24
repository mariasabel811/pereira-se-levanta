import { LogoTmg } from "@/components/LogoTmg";

export function EncabezadoSitio() {
  return (
    <header className="aparecer px-5 pt-5 sm:px-8 sm:pt-6">
      <div className="mx-auto flex max-w-5xl items-center justify-center gap-3 sm:gap-4">
        <LogoTmg tamano="encabezado" />
        <div className="min-w-0 text-left">
          <p className="font-display text-sm tracking-[0.22em] text-terracota uppercase">
            Pereira se levanta
          </p>
          <p className="mt-0.5 text-sm text-tinta-suave">
            Taller TMG · Centro Automotriz Especializado
          </p>
        </div>
      </div>
    </header>
  );
}
