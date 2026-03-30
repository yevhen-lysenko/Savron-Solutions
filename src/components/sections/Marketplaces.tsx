import { ShoppingCart, Store, Settings, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { MARKETPLACES } from "../../constants";

export function Marketplaces() {
  const icons = {
    ALLEGRO: ShoppingCart,
    OLX: Store,
    OVOKO: Settings,
  };

  return (
    <section id="shops" className="px-6 py-24 max-w-7xl mx-auto border-t border-gray-50 dark:border-zinc-900 transition-colors duration-300">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-bold text-black dark:text-white font-space-grotesk tracking-tight">
            Kupuj tam, gdzie Ci wygodnie
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mt-2">
            Dostępność naszych produktów na największych portalach aukcyjnych zapewnia bezpieczeństwo i wygodę transakcji.
          </p>
        </div>
        <div className="h-px flex-grow bg-gray-100 dark:bg-zinc-800 mx-8 hidden md:block mb-4"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {MARKETPLACES.map((market, index) => {
          const Icon = icons[market.name as keyof typeof icons] || ShoppingCart;
          return (
            <motion.div
              key={market.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              whileHover={{ y: -10 }}
              className="group bg-white dark:bg-zinc-900 p-8 rounded-2xl border border-gray-100 dark:border-zinc-800 hover:border-[#FF6B00] dark:hover:border-[#FF6B00] transition-all duration-500 shadow-sm hover:shadow-xl"
            >
              <div className={`${market.color} w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#FF6B00] group-hover:text-white transition-colors`}>
                <Icon className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-black dark:text-white font-space-grotesk mb-3">
                {market.name}
              </h3>
              <p className="text-gray-500 dark:text-gray-400 mb-8 leading-relaxed">
                {market.description}
              </p>
              <a
                href={market.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#FF6B00] font-bold tracking-tight hover:gap-4 transition-all"
              >
                PRZEJDŹ DO SKLEPU <ArrowRight className="w-5 h-5" />
              </a>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
