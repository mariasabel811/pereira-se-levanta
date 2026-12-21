import { fotosPortada } from "@/lib/fotos";

export function FranjaTaller() {
  return (
    <section
      className="aparecer px-4 pt-4 sm:px-8 sm:pt-6"
      aria-label="Fotos reales del taller de Nelson"
    >
      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
        {fotosPortada.map((foto) => (
          <figure
            key={foto.src}
            className="aspect-[4/5] overflow-hidden rounded-[1.35rem] bg-papel-hondo sm:aspect-[3/4]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={foto.src}
              alt={foto.alt}
              className="h-full w-full object-cover"
            />
          </figure>
        ))}
      </div>
    </section>
  );
}
