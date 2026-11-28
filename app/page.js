import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutBlueprint from "./components/AboutBlueprint";
import Collections from "./components/Collections";
import InvestmentCalculator from "./components/InvestmentCalculator";
import CMAEstimator from "./components/CMAEstimator";
import MarketMapSection from "./components/MarketMapSection";
import MarketSnapshot from "./components/MarketSnapshot";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export const metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <AboutBlueprint />
      <InvestmentCalculator />
      <CMAEstimator />
      <MarketSnapshot />
      <MarketMapSection />
      <Collections />
      <Experience />
      <Contact />
      <Footer />
    </main>
  );
}
