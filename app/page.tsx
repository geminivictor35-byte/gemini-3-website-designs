import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FeatureCard from "@/components/FeatureCard";
import LogoTicker from "@/components/LogoTicker";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-purple-200">
      <Header />

      <main>
        <Hero />
        <FeatureCard />
        <LogoTicker />
      </main>

      <Footer />
    </div>
  );
}
