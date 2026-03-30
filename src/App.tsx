import { Header } from "./components/layout/Header";
import { Hero } from "./components/sections/Hero";
import { Marketplaces } from "./components/sections/Marketplaces";
import { SupportedModels } from "./components/sections/SupportedModels";
import { Footer } from "./components/layout/Footer";
import { motion, useScroll, useSpring } from "motion/react";

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen flex flex-col selection:bg-[#FF6B00] selection:text-white">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-[#FF6B00] z-[60] origin-left"
        style={{ scaleX }}
      />

      <Header />
      
      <main className="flex-grow pt-20">
        <Hero />
        <Marketplaces />
        <SupportedModels />
      </main>

      <Footer />
    </div>
  );
}
