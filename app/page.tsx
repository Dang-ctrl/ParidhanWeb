import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import ClientLogos from "@/components/ClientLogos";
import BrandStatement from "@/components/BrandStatement";
import Capabilities from "@/components/Capabilities";
import Sustainability from "@/components/Sustainability";
import Sourcing from "@/components/Sourcing";
import Products from "@/components/Products";
import Founder from "@/components/Founder";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";

export default function Home() {
  return (
    <main className="grain-overlay">
      <CustomCursor />
      <Nav />
      <Hero />
      <BrandStatement />
      <Capabilities />
      <ClientLogos />
      <Sustainability />
      <Sourcing />
      <Products />
      <Founder />
      <Contact />
      <Footer />
    </main>
  );
}
