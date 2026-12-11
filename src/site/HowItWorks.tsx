import { copy } from "../content";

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
            <li key={step.n} className="flex min-h-[280px] flex-col bg-bone p-6 md:min-h-[360px] md:p-7">
              <span className="font-mono text-[11px] text-port-ink">{step.n}</span>
              <h3 className="display mt-12 text-[8vw] md:mt-20 md:text-[2vw]">{step.title}</h3>
              <p className="mt-5 text-[14px] leading-[1.6] text-steel">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
