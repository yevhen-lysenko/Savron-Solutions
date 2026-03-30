import { motion } from "motion/react";

export function Hero() {
  return (
    <section className="px-6 py-24 md:py-40 lg:py-48 max-w-7xl mx-auto overflow-hidden">
      <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex-1 text-center lg:text-left"
        >
          <h1 className="text-6xl md:text-8xl font-black text-black dark:text-white leading-[0.9] tracking-tighter font-space-grotesk mb-8">
            Import części<br />
            <span className="text-[#FF6B00]">z Hiszpanii</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-500 dark:text-gray-400 font-medium font-space-grotesk mb-12 max-w-xl mx-auto lg:mx-0">
            Savron Solution – Twój partner w częściach do busów. Gwarancja braku korozji.
          </p>
          <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-black dark:bg-white text-white dark:text-black px-10 py-5 rounded-full font-bold text-lg hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-all font-space-grotesk"
            >
              Zobacz Ofertę
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white dark:bg-zinc-900 text-black dark:text-white px-10 py-5 rounded-full font-bold text-lg border border-zinc-200 dark:border-zinc-800 hover:border-black dark:hover:border-white transition-all font-space-grotesk"
            >
              Kontakt
            </motion.button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex-1 w-full max-w-2xl relative"
        >
          <div className="aspect-square relative flex items-center justify-center">
            <div className="absolute inset-0 bg-[#FF6B00]/5 dark:bg-[#FF6B00]/10 rounded-full blur-3xl"></div>
            <motion.img
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              alt="High quality engine component"
              className="relative z-10 w-full h-auto drop-shadow-2xl dark:invert dark:brightness-125"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBcd-u4gK_R6BwcyLid8PUMSXltceK5S74--KAjDABs01KB41d99tjS1DPV85P9wZEssrntN4-2nbBG9aFGj4NNipnPO3BmVMSRLxKNEHvEY0wix2ZO_aAsekDfnwvDIyFE1wyIOxC3wHP5ssMniHyeADj2LX3iAWBbmvBLmyDNVZaGq8baLsInnRRpUehmbV1QNFkyO3UvPOpuXoaD9PkKN9U_9ypJNRUq4_MazowkBGKSlkPz4M5uqw3P1Dw86sNTi4U0Xdv3wUw"
              style={{ filter: "grayscale(1) contrast(1.1)" }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
