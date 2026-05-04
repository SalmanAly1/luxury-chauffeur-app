import About from "@/src/components/sections/About";
import CarShowcase from "@/src/components/sections/CarShowcase";
import Footer from "@/src/components/layout/Footer";
import Navbar from "@/src/components/layout/Navbar";
import Booking from "@/src/components/sections/Booking";
import Fleet from "@/src/components/sections/Fleet";
import Hero from "@/src/components/sections/Hero";
import Services from "@/src/components/sections/Services";
import Testimonials from "@/src/components/sections/Testimonials";
import GoldDivider from "@/src/components/ui/GoldDivider";

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <Navbar />
      <main>
        <Hero />
        <GoldDivider />
        <Fleet />
        <GoldDivider />
        <Services />
        <GoldDivider />
        <About />
        <GoldDivider />
        <CarShowcase />
        <GoldDivider />
        <Testimonials />
        <GoldDivider />
        <Booking />
      </main>
      <Footer />
    </div>
  );
}
