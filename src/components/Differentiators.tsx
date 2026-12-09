import { motion } from "motion/react";
import { useLanguage } from "../context/LanguageContext";
import { SplitTitle } from "./SplitTitle";

const EASE = [0.22, 1, 0.36, 1] as const;

const cards = [
  { key: "diff.1", number: "01" },
  { key: "diff.2", number: "02" },
  { key: "diff.3", number: "03" },
] as const;

export function Differentiators() {
  const { t } = useLanguage();

  return (
    <section className="bg-ink py-20 text-cream md:py-32">
      <div className="mx-auto max-w-[1180px] px-5 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <p className="eyebrow text-lemon">{t("diff.eyebrow")}</p>
          <h2 className="section-title mt-4 max-w-[800px]">
            <SplitTitle
              before={t("diff.titleBefore")}
              accent={t("diff.titleAccent")}
              after={t("diff.titleAfter")}
            />
          </h2>
        </motion.div>

        <motion.div
          className="mt-12 grid md:mt-16 md:grid-cols-3"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.12 } },
          }}
        >
          {cards.map((card, index) => (
            <motion.article
              key={card.key}
              variants={{
                hidden: { opacity: 0, y: 18 },
                show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
              }}
              className={`group relative border-t border-cream/15 py-8 pr-6 transition-colors duration-500 after:pointer-events-none after:absolute after:inset-0 after:border after:border-transparent after:transition-colors after:duration-500 hover:bg-lemon/[0.025] hover:after:border-lemon/25 md:px-8 ${
                index > 0 ? "md:border-l md:border-cream/15" : ""
              }`}
            >
              <span className="text-[0.72rem] font-semibold tracking-[0.14em] text-lemon">
                {card.number}
              </span>
              <h3 className="mt-10 text-xl font-semibold tracking-[-0.015em] md:mt-16">
                {t(`${card.key}.title`)}
              </h3>
              <p className="mt-3 max-w-[33ch] text-sm leading-relaxed text-ink-muted">
                {t(`${card.key}.text`)}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
