import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhenToCome from "@/components/WhenToCome";
import About from "@/components/About";
import HowIWork from "@/components/HowIWork";
import Problems from "@/components/Problems";
import Meetings from "@/components/Meetings";
import Pricing from "@/components/Pricing";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-cream">
      <Navbar />
      <Hero />
      <WhenToCome />
      <About />
      <HowIWork />
      <Problems />
      <Meetings />
      <Pricing />
      <Contact />
      <Footer />
    </main>
  );
}
