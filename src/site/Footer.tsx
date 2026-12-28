import { copy } from "../content";
import Logo from "./Logo";

export default function Footer() {
  const { footer } = copy;
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-bone/15 bg-graphite pb-10 pt-16 text-bone">
      <div className="mx-auto w-full max-w-[1440px] px-5 md:px-10">
        <div className="grid-page gap-y-10">
          <div className="col-span-4 md:col-span-6">
            <Logo className="block text-[9vw] md:text-[3vw]" />
            <p className="mt-4 max-w-[38ch] text-[13px] leading-[1.6] text-bone/55">{footer.tagline}</p>
          </div>
          <div className="col-span-4 md:col-span-3 md:col-start-9">
            <p className="label mb-4">¿Hablamos?</p>
            <a href="#encargo" className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-label text-bone/80 transition-colors hover:text-port">
              Cuéntanos qué coche buscas <span className="h-px w-6 bg-port" />
            </a>
          </div>
        </div>
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-bone/15 pt-6">
          <p className="font-mono text-[10px] text-steel">© {year} {footer.brand}</p>
          <p className="font-mono text-[10px] text-steel">{footer.rights}</p>
        </div>
      </div>
    </footer>
  );
}
