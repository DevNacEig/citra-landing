import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const { lang, t } = useLanguage();
  const marqueeWords = [
    t("hero.marquee1"),
    t("hero.marquee2"),
    t("hero.marquee3"),
    t("hero.marquee4"),
    t("hero.marquee5"),
    t("hero.marquee6"),
    t("hero.marquee7"),
    t("hero.marquee8"),
  ];

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.65, delay, ease: EASE },
  });

  return (
    <section id="top" className="relative scroll-mt-24 overflow-x-clip pt-12 md:pt-20">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="aura aura--lemon" />
        <div className="aura aura--peach" />
        <div className="aura aura--lilac" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1180px] px-5 pb-16 md:px-10 md:pb-20">
        <motion.p {...fadeUp(0.02)} className="eyebrow mb-6 text-muted md:mb-8">
          {t("hero.eyebrow")}
        </motion.p>

        <motion.h1
          key={lang}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
          className="hero-title max-w-[18ch]"
        >
          <span className="block">{t("hero.line1")}</span>
          <span className="block md:pl-[clamp(2rem,5.5vw,5rem)]">
            <em className="font-serif-accent">{t("hero.accent")}</em> {t("hero.line2")}
          </span>
        </motion.h1>

        <div className="mt-10 grid max-w-[1010px] gap-6 md:mt-14 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <motion.p
            {...fadeUp(0.16)}
            className="max-w-[610px] text-[clamp(1rem,1.35vw,1.125rem)] leading-relaxed text-muted"
          >
            {t("hero.sub")}
          </motion.p>

          <motion.div
            {...fadeUp(0.22)}
            className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap lg:justify-end"
          >
            <a href="#contacto" className="btn btn-dark max-sm:whitespace-normal">
              {t("hero.ctaPrimary")}
              <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" />
            </a>
            <a
              href="#servicios"
              className="btn btn-outline max-sm:whitespace-normal"
            >
              {t("hero.ctaSecondary")}
            </a>
          </motion.div>
        </div>
      </div>

      <div className="marquee relative z-10">
        <div className="marquee-track">
          <div className="marquee-group">
            {marqueeWords.map((word, index) => (
              <span key={`${word}-${index}`}>{word}</span>
            ))}
          </div>
          <div className="marquee-group" aria-hidden="true">
            {marqueeWords.map((word, index) => (
              <span key={`dup-${word}-${index}`}>{word}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
