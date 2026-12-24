import type { Patrocinador } from "@/lib/types";

type PatrocinadoresProps = {
  items: Patrocinador[];
};

const MENSAJE_WHATSAPP =
  "Hola, quiero apoyar al Taller TMG con visibilidad, publicidad o respaldo a la recuperación. ¿Cómo podemos acompañar?";

export function Patrocinadores({ items }: PatrocinadoresProps) {
  const enlace = `https://wa.me/?text=${encodeURIComponent(MENSAJE_WHATSAPP)}`;

  return (
    <section
      className="aparecer px-5 py-8 sm:px-8"
      aria-labelledby="patrocinio-titulo"
    >
      <div className="mx-auto max-w-3xl text-center">
        <h2
          id="patrocinio-titulo"
          className="font-display text-2xl font-bold text-tinta sm:text-3xl"
        >
          Quienes acompañan
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-tinta-suave">
          Marcas y aliados: visibilidad, publicidad o respaldo a la
          recuperación del Taller TMG.
        </p>
        <ul className="mt-6 flex flex-wrap items-stretch justify-center gap-3 sm:gap-4">
          {items.map((item) => (
            <li
              key={item.id}
              className="tarjeta flex w-[8.75rem] flex-col items-center gap-2.5 px-3 py-4 sm:w-40"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.logo_url}
                alt={item.nombre}
                width={64}
                height={64}
                className="h-16 w-16 rounded-full object-contain ring-1 ring-papel-hondo"
              />
              <span className="font-display text-sm font-bold text-tinta">
                {item.nombre}
              </span>
            </li>
          ))}
        </ul>
        <a
          href={enlace}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex rounded-full bg-salvia px-6 py-3 font-display text-base font-bold text-papel transition duration-300 hover:bg-salvia-suave"
        >
          WhatsApp para marcas y aliados
        </a>
      </div>
    </section>
  );
}
