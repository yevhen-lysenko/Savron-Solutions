import { motion } from "motion/react";
import { SUPPORTED_MODELS } from "../../constants";

export function SupportedModels() {
  const images = [
    {
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuC0gCjU7763AlstPTaDt51YKrVwg7UmXpmNHy7neQvwQgdBmN189paslWszv5-EN7lm_-w3I1jTnh1MpKYU8eKPzpATVFTHu_LPTmN-nQ4HuFpm5xjxOyLh_mMG5K4A4-KnlRgxW6y-OZDmj1lS-MI_NTmNICBKaGaPS3N6NdS0qDBC0q6AA3fNaztuzRcY784oP4TgNt7k27Z511ZgSJoiteFSI-6yj900ulpxWQDKO5ndLnt4nWXTwEWhAMKEtpXlwS2XNJq0XxA",
      height: "h-48",
    },
    {
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCko_vsPjESBbq6YtP-OZLl6BizhPUAUfBYTIJPMQeXZj_1CO6K8J8HlRVIg9ZbB91uEp3I7EVnyIfSgBoUoDKudMBtNPRHmZ_q1BOfQtcMQT7mqwsVmcobcUulmfS5pAYVrrv4TnjukKTTCO8PM3OGW2ZUd5dDXP27zZDYXsmeDVFkxBRNUB4psVOJ5MmoHVRNk_lBLwkt_sJ2bp_VwITaMXHzaZS7Lgpg1sbY5pNxbkJ8F6nI_1TKgQvcyjTnvspgP6mnQ_EAD9g",
      height: "h-64",
    },
    {
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBcd-u4gK_R6BwcyLid8PUMSXltceK5S74--KAjDABs01KB41d99tjS1DPV85P9wZEssrntN4-2nbBG9aFGj4NNipnPO3BmVMSRLxKNEHvEY0wix2ZO_aAsekDfnwvDIyFE1wyIOxC3wHP5ssMniHyeADj2LX3iAWBbmvBLmyDNVZaGq8baLsInnRRpUehmbV1QNFkyO3UvPOpuXoaD9PkKN9U_9ypJNRUq4_MazowkBGKSlkPz4M5uqw3P1Dw86sNTi4U0Xdv3wUw",
      height: "h-64",
    },
    {
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCRXB9_MzI-Myc8ZCRlLqCyho5M3x0Qc3p4W-ePZnZrXLDiQWXakUi8H7VHQMrhL-f8A7mciBNBbIwzmgVV0xoiRdVp8g91ZBOKl6s7mL3CYUI5QBX-GIM_Lh3BxaCxebh6TtpA5aBXgU04a9au30CFJf37O-yMLYYDyUcgrQbYFgJtV4zRQu0irTyNFSs3Zq03KhsJrkykUhW2u-aOLPwi7-IxKBGCH69gmktmTrTfC-Ys76hp5iSMl37QbZFbJL_eTD2M-8JxodU",
      height: "h-48",
    },
  ];

  return (
    <section id="about" className="bg-gray-50 dark:bg-zinc-950 py-24 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5 space-y-6 lg:sticky lg:top-32"
        >
          <h2 className="text-4xl font-black text-black dark:text-white font-space-grotesk tracking-tighter leading-none uppercase">
            Obsługiwane<br />Modele
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Specjalizujemy się w szerokiej gamie pojazdów dostawczych. Zapewniamy części do najpopularniejszych modeli na rynku.
          </p>
          <div id="parts" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-y-3 pt-6">
            {SUPPORTED_MODELS.map((model, index) => (
              <motion.div
                key={model}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                className="flex items-center gap-3 group"
              >
                <span className="w-8 h-px bg-[#FF6B00] group-hover:w-12 transition-all"></span>
                <span className="text-sm font-bold text-black dark:text-white font-space-grotesk uppercase">
                  {model}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="lg:col-span-7 grid grid-cols-2 gap-4">
          <div className="space-y-4">
            {images.slice(0, 2).map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 0.6 }}
                className={`${img.height} rounded-2xl overflow-hidden bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 shadow-sm`}
              >
                <img
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                  src={img.src}
                  alt={`Automotive component ${i}`}
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            ))}
          </div>
          <div className="pt-12 space-y-4">
            {images.slice(2, 4).map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: (i + 2) * 0.2, duration: 0.6 }}
                className={`${img.height} rounded-2xl overflow-hidden bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 shadow-sm`}
              >
                <img
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                  src={img.src}
                  alt={`Automotive component ${i + 2}`}
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
