import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { SplitTitle } from "./SplitTitle";

const EASE = [0.22, 1, 0.36, 1] as const;
const cards = [
  { key: "modalities.1", value: "project", number: "01" },
  { key: "modalities.2", value: "retainer", number: "02" },
  { key: "modalities.3", value: "plan360", number: "03" },
] as const;

export function Modalities({ onChoose }: { onChoose: (value: string) => void }) {
  const { t } = useLanguage();

  return (
    <section
      id="modalidades"
      className="scroll-mt-24 border-y border-ink/10 bg-surface py-20 md:py-32"
    >
      <div className="mx-auto max-w-[1180px] px-5 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <p className="eyebrow text-muted">{t("modalities.eyebrow")}</p>
          <h2 className="section-title mt-4 max-w-[840px]">
            <SplitTitle
              before={t("modalities.titleBefore")}
              accent={t("modalities.titleAccent")}
              after={t("modalities.titleAfter")}
            />
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:mt-16 lg:grid-cols-3">
          {cards.map((card, index) => {
            const title = t(`${card.key}.title` as const);
            return (
              <motion.button
                key={card.key}
                type="button"
                onClick={() => onChoose(card.value)}
                aria-label={`${t("modalities.choose")}: ${title}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.07, ease: EASE }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.995 }}
                className="group flex min-h-0 flex-col rounded-[20px] border border-ink/10 bg-cream p-6 text-left transition-shadow duration-300 hover:shadow-[0_18px_40px_rgba(20,19,18,0.07)] md:p-7"
              >
                <span className="text-[0.72rem] font-semibold tracking-[0.14em] text-muted">
                  {card.number}
                </span>
                <span className="mt-8 text-[1.18rem] font-bold leading-[1.25] tracking-[-0.015em]">
                  {title}
                </span>
                <span className="mt-2.5 flex-1 text-[0.9rem] leading-relaxed text-muted">
                  {t(`${card.key}.text` as const)}
                </span>
                <span className="mt-7 flex items-center justify-between gap-4 border-t border-ink/10 pt-4 text-[0.78rem] font-semibold">
                  <span>{t(`${card.key}.foot` as const)}</span>
                  <ArrowRight
                    size={20}
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className="shrink-0 text-muted transition-transform duration-300 group-hover:translate-x-1"
                  />
                </span>
              </motion.button>
            );
          })}
        </div>

        <motion.aside
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="mt-5 flex flex-col items-start justify-between gap-6 rounded-[20px] border border-ink/10 bg-lemon/30 p-6 md:flex-row md:items-center md:p-8"
        >
          <p className="max-w-[65ch] text-sm leading-relaxed">{t("modalities.banner")}</p>
          <button
            type="button"
            onClick={() => onChoose("call")}
            className="btn btn-dark shrink-0 max-sm:whitespace-normal"
          >
            {t("modalities.bannerCta")}
          </button>
        </motion.aside>
      </div>
    </section>
  );
}
