import { copy } from "../content";

const visualImages = [
  {
    src: "https://images.pexels.com/photos/3894047/pexels-photo-3894047.jpeg?auto=compress&cs=tinysrgb&w=1800",
    alt: "Vista frontal de un Rolls-Royce negro en un espacio de exposición",
    label: "Presencia y carácter",
  },
  {
    src: "https://images.pexels.com/photos/9717207/pexels-photo-9717207.jpeg?auto=compress&cs=tinysrgb&w=1800",
    alt: "Detalle del salpicadero y la pantalla multimedia de un automóvil de lujo",
    label: "Diseño interior",
  },
];

export default function HowItWorks() {
  const { how } = copy;
  return (
    <section id="proceso" className="bg-bone py-24 md:py-32">
      <div className="mx-auto w-full max-w-[1440px] px-5 md:px-10">
        <header className="grid-page mb-16 items-end md:mb-24">
          <div className="col-span-4 md:col-span-7">
            <p className="label mb-5">{how.eyebrow}</p>
            <h2 className="display max-w-[13ch] text-[12vw] md:text-[5.2vw]">{how.title}</h2>
          </div>
          <p className="col-span-4 mt-6 max-w-[40ch] text-[14px] leading-[1.65] text-steel md:col-span-4 md:col-start-9 md:mt-0">
            Un proceso claro, con información y presupuesto antes de tomar decisiones.
          </p>
        </header>

        <ol className="grid gap-px border border-steel/20 bg-steel/20 md:grid-cols-5">
          {how.steps.map((step) => (
            <li key={step.n} className="flex min-h-[280px] flex-col bg-bone p-6 md:min-h-[310px] md:p-7">
              <span className="font-mono text-[11px] text-port-ink">{step.n}</span>
              <h3 className="display mt-12 text-[8vw] md:mt-16 md:text-[1.65vw]">{step.title}</h3>
              <p className="mt-5 text-[14px] leading-[1.6] text-steel">{step.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-16 grid gap-4 md:grid-cols-[1.25fr_0.75fr] md:gap-6">
          {visualImages.map((item, index) => (
            <figure key={item.src} className="group relative overflow-hidden bg-graphite">
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                className={`h-[280px] w-full object-cover transition-transform duration-700 group-hover:scale-[1.025] md:h-[420px] ${index === 0 ? "object-center" : "object-center"}`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-graphite/75 via-transparent to-transparent" />
              <figcaption className="absolute bottom-5 left-5 font-mono text-[10px] uppercase tracking-label text-bone md:bottom-7 md:left-7">
                {item.label}
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-3 text-right font-mono text-[9px] uppercase tracking-[0.12em] text-steel/60">
          Fotografía de ambientación · Pexels
        </p>
      </div>
    </section>
  );
}
