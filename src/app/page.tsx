import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import QuienesSomos from "./components/QuienesSomos"; 
import Projects from "./components/Projects";
import Services from "./components/Services";
import Metrics from "./components/Metrics";
import Pricing from "./components/Pricing";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="bg-[#FFFFFF] text-[#111111]">
      <Navbar />
      <Hero />
      <QuienesSomos />
      <Projects />
      <Services />
      {/* <Metrics /> */}
      <Pricing />
      <Footer />
    </main>
  );
}