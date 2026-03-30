import { ThemeToggle } from "../ThemeToggle";
import { Phone, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { NAV_LINKS } from "../../constants";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("");

  useEffect(() => {
    const handleHashChange = () => {
      setActiveHash(window.location.hash);
    };

    window.addEventListener("hashchange", handleHashChange);
    // Initial check
    setActiveHash(window.location.hash || "#parts");

    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  return (
    <header className="fixed top-0 w-full z-50 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-xl border-b border-gray-50 dark:border-zinc-900 transition-colors duration-300">
      <div className="flex justify-between items-center px-6 py-4 max-w-7xl mx-auto">
        <div className="text-2xl font-black text-black dark:text-white tracking-tighter uppercase font-space-grotesk">
          SAVRON SOLUTION
        </div>

        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setActiveHash(link.href)}
              className={`font-space-grotesk tracking-tight transition-all duration-300 ${
                activeHash === link.href
                  ? "text-[#FF6B00] font-bold border-b-2 border-[#FF6B00] pb-1"
                  : "text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white"
              }`}
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <ThemeToggle />
          <button className="hidden sm:flex bg-[#FF6B00] text-white px-6 py-2 rounded-xl font-bold transition-transform scale-95 active:scale-90 font-space-grotesk items-center gap-2">
            <Phone className="w-4 h-4" />
            Zadzwoń
          </button>
          <button
            className="md:hidden p-2 text-gray-600 dark:text-gray-300"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-0 w-full bg-white dark:bg-zinc-950 border-b border-gray-100 dark:border-zinc-900 p-6 flex flex-col gap-4"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className={`text-lg font-space-grotesk ${
                  activeHash === link.href ? "text-[#FF6B00] font-bold" : "text-gray-600 dark:text-gray-300"
                } hover:text-[#FF6B00]`}
              >
                {link.name}
              </a>
            ))}
            <button className="bg-[#FF6B00] text-white px-6 py-3 rounded-xl font-bold font-space-grotesk flex items-center justify-center gap-2">
              <Phone className="w-4 h-4" />
              Zadzwoń
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
