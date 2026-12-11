import type { Unidad } from "../lib/unidades";
import { useSmoothScroll } from "../lib/smoothScroll";
import Cursor from "./Cursor";
import Nav from "./Nav";
import Hero from "./Hero";
import HowItWorks from "./HowItWorks";
import Available from "./Available";
import Markets from "./Markets";
import Costs from "./Costs";
import Team from "./Team";
import OrderForm from "./OrderForm";
import Footer from "./Footer";

export default function Page({ unidades }: { unidades: Unidad[] }) {
  useSmoothScroll();
  return (
    <>
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <HowItWorks />
        <Available unidades={unidades} />
        <Markets />
        <Costs />
        <Team />
        <OrderForm />
      </main>
      <Footer />
    </>
  );
}
