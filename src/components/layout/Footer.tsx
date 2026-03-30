import { Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer id="contact" className="w-full mt-auto bg-white dark:bg-zinc-950 border-t border-gray-100 dark:border-zinc-900 transition-colors duration-300">
      <div className="flex flex-col md:flex-row justify-between items-start px-8 py-12 max-w-7xl mx-auto gap-12">
        <div className="flex flex-col gap-4">
          <div className="font-space-grotesk font-extrabold text-[#FF6B00] text-2xl tracking-tighter">
            SAVRON SOLUTION
          </div>
          <p className="font-inter text-sm text-gray-500 dark:text-gray-400 max-w-xs">
            Bezpośredni importer używanych części do samochodów dostawczych z Hiszpanii. Gwarancja braku korozji.
          </p>
          <div className="flex gap-4">
            <a href="tel:+48000000000" className="text-gray-400 hover:text-[#FF6B00] transition-colors">
              <Phone className="w-5 h-5" />
            </a>
            <a href="mailto:info@savron.pl" className="text-gray-400 hover:text-[#FF6B00] transition-colors">
              <Mail className="w-5 h-5" />
            </a>
            <a href="#" className="text-gray-400 hover:text-[#FF6B00] transition-colors">
              <MapPin className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-12 md:gap-24">
          <div className="flex flex-col gap-3">
            <span className="text-black dark:text-white font-bold text-xs tracking-widest uppercase mb-2">
              Informacje
            </span>
            <a className="text-gray-500 dark:text-gray-400 hover:text-[#FF6B00] text-sm transition-colors" href="#">
              Polityka Prywatności
            </a>
            <a className="text-gray-500 dark:text-gray-400 hover:text-[#FF6B00] text-sm transition-colors" href="#">
              O nas
            </a>
            <a className="text-gray-500 dark:text-gray-400 hover:text-[#FF6B00] text-sm transition-colors" href="#">
              Dostawa
            </a>
          </div>
          <div className="flex flex-col gap-3">
            <span className="text-black dark:text-white font-bold text-xs tracking-widest uppercase mb-2">
              Kontakt
            </span>
            <span className="text-gray-500 dark:text-gray-400 text-sm">Pn-Pt: 8:00 - 18:00</span>
            <span className="text-gray-500 dark:text-gray-400 text-sm">Sb: 9:00 - 14:00</span>
            <a href="tel:+48000000000" className="text-[#FF6B00] font-bold text-sm hover:underline">
              +48 000 000 000
            </a>
          </div>
        </div>
      </div>
      <div className="px-8 py-6 border-t border-gray-50 dark:border-zinc-900 text-center">
        <span className="font-inter text-sm text-gray-400 opacity-80">
          © {new Date().getFullYear()} SAVRON SOLUTION - Import Części Hiszpania
        </span>
      </div>
    </footer>
  );
}
