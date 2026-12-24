import { LOGO_TMG } from "@/lib/fotos";

type LogoTmgProps = {
  tamano?: "encabezado" | "hero" | "historia" | "firma";
  className?: string;
};

const TAMANOS: Record<NonNullable<LogoTmgProps["tamano"]>, string> = {
  encabezado: "h-16 w-16 sm:h-[4.5rem] sm:w-[4.5rem]",
  hero: "h-24 w-24 sm:h-28 sm:w-28",
  historia: "h-16 w-16 sm:h-20 sm:w-20",
  firma: "h-8 w-8 sm:h-9 sm:w-9",
};

export function LogoTmg({ tamano = "hero", className = "" }: LogoTmgProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={LOGO_TMG}
      alt="Logo de TMG — Centro Automotriz Especializado"
      width={112}
      height={112}
      className={`${TAMANOS[tamano]} shrink-0 rounded-full bg-white object-contain shadow-sm ring-1 ring-black/5 ${className}`.trim()}
    />
  );
}
