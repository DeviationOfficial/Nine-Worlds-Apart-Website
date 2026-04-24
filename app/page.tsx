import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { Footer } from "@/components/Footer";
import { News } from "@/components/News";
import { NinjaTracks } from "@/components/NinjaTracks";
import { Portfolio } from "@/components/Portfolio";
import { Services } from "@/components/Services";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <NinjaTracks />
      <News />
      <Contact />
      <Footer />
    </main>
  );
}
