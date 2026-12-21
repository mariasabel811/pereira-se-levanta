type NegociosPereiraProps = {
  cantidad: number;
};

export function NegociosPereira({ cantidad }: NegociosPereiraProps) {
  return (
    <section className="aparecer px-5 py-8 sm:px-8" aria-labelledby="negocios-titulo">
      <div className="tarjeta mx-auto max-w-3xl px-6 py-10 text-center">
        <p className="text-sm tracking-wide text-salvia uppercase">
          100% local
        </p>
        <h2
          id="negocios-titulo"
          className="mt-2 font-display text-2xl font-bold text-tinta sm:text-3xl"
        >
          Negocios de Pereira
        </h2>
        <p className="mt-5 font-display text-6xl font-extrabold text-terracota sm:text-7xl">
          {cantidad}
        </p>
        <p className="mx-auto mt-4 max-w-md text-base text-tinta-suave">
          Cada compra se queda aquí, en negocios y ferreterías de la ciudad.
        </p>
      </div>
    </section>
  );
}
