import { useEffect, useRef } from "react";
import gsap from "gsap";
import { copy } from "../content";
import { useMotion } from "../lib/motion";

const heroImage =
  "https://images.pexels.com/photos/4157182/pexels-photo-4157182.jpeg?auto=compress&cs=tinysrgb&w=2200";

export default function Hero() {
  const { hero } = copy;
  const root = useRef<HTMLElement>(null);
  const { reduced, resolved } = useMotion();

  useEffect(() => {
    if (!resolved || reduced || !root.current) return;
    const ctx = gsap.context(() => {
      gsap.from("[data-hero-line]", {
        yPercent: 110,
        opacity: 0,
        duration: 0.85,
        ease: "expo.out",
        stagger: 0.08,
        delay: 0.12,
      });
      gsap.from("[data-hero-meta]", {
        opacity: 0,
        y: 18,
        duration: 0.6,
        ease: "power3.out",
        stagger: 0.08,
        delay: 0.42,
      });
    }, root);
    return () => ctx.revert();
  }, [reduced, resolved]);

  return (
    <section
      ref={root}
      id="inicio"
      className="relative isolate flex min-h-[92svh] w-full flex-col justify-center overflow-hidden bg-graphite pb-20 pt-32 text-bone md:min-h-[100svh] md:pb-24"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <img
          src={heroImage}
          alt=""
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-graphite via-graphite/85 to-graphite/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-graphite via-transparent to-graphite/25" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_48%,rgba(184,148,46,0.13),transparent_42%)]" />
        <div className="absolute inset-y-0 right-[12%] hidden w-px bg-bone/[0.08] md:block" />
        <div className="absolute inset-y-0 right-[28%] hidden w-px bg-bone/[0.05] md:block" />
        <div className="absolute bottom-[18%] left-0 h-px w-full bg-bone/[0.08]" />
        <span className="absolute bottom-[8%] right-[8%] font-mono text-[10px] tracking-[0.3em] text-bone/20">V / M</span>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 md:px-10">
        <div className="grid-page items-end">
          <div className="col-span-4 md:col-span-9">
            <p data-hero-meta className="label mb-8 text-bone/55 md:mb-12">{hero.eyebrow}</p>
            <h1 className="display max-w-[12ch] text-[15vw] md:text-[9vw] xl:text-[132px]">
              {hero.headline.map((line) => (
                <span key={line} className="block overflow-hidden pb-[0.08em]">
                  <span data-hero-line className="block">{line}</span>
                </span>
              ))}
              <span className="block overflow-hidden pb-[0.08em]">
                <span data-hero-line className="block text-port">{hero.headlineAccent}</span>
              </span>
            </h1>
          </div>

          <div className="col-span-4 mt-12 md:col-span-3 md:col-start-10 md:mt-0">
            <p data-hero-meta className="max-w-[38ch] text-[15px] leading-[1.65] text-bone/65">{hero.body}</p>
            <div data-hero-meta className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#encargo" className="group inline-flex items-center gap-3 bg-bone px-6 py-4 font-mono text-[10px] uppercase tracking-label text-graphite transition-transform duration-300 hover:-translate-y-0.5">
                {hero.ctaPrimary}
                <span className="inline-block h-px w-6 bg-port-ink transition-all duration-300 group-hover:w-9" />
              </a>
              <a href="#proceso" className="inline-flex items-center gap-3 border border-bone/30 px-5 py-4 font-mono text-[10px] uppercase tracking-label text-bone transition-colors duration-300 hover:border-port hover:text-port">
                {hero.ctaSecondary}
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-7 z-10 mx-auto flex max-w-[1440px] items-center gap-3 px-5 md:px-10">
        <span className="label text-bone/35">{hero.scrollHint}</span>
        <span className="h-px w-14 bg-bone/20" />
        <span className="font-mono text-[9px] tracking-[0.2em] text-bone/25">VANTIS MOTORS</span>
      </div>
    </section>
  );
}
