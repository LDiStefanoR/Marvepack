import { whatsappUrl } from "@/lib/whatsapp";

export function DeliverySection() {
  const wa = whatsappUrl(
    "Hola MarvePack, soy cliente / quiero armar envíos programados para mi local.",
  );

  return (
    <section
      id="reparto"
      className="scroll-mt-24 border-y border-movipack/10 bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-wide text-movipack">
            Envíos programados
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-movipack-deep sm:text-4xl">
            Hacemos pedidos dentro de Rosario.
          </h2>
        </div>

        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex min-h-12 items-center justify-center rounded-xl bg-cape px-5 text-sm font-bold text-white shadow-md shadow-red-500/25 transition hover:brightness-110"
        >
          Armar envíos programados
        </a>
      </div>
    </section>
  );
}
