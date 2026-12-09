import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { SplitTitle } from "./SplitTitle";
import { StudyShowcases } from "./StudyShowcases";

const EASE = [0.22, 1, 0.36, 1] as const;

const areas = [
  {
    id: "design",
    tagKey: "services.area1.tag",
    titleKey: "services.area1.title",
    leadKey: "services.area1.lead",
    band: "bg-peach",
    tagBg: "bg-peach/25",
    items: [
      { key: "services.area1.item1", badge: true },
      { key: "services.area1.item2", badge: true },
      { key: "services.area1.item3", badge: false },
      { key: "services.area1.item4", badge: false },
    ],
  },
  {
    id: "marketing",
    tagKey: "services.area2.tag",
    titleKey: "services.area2.title",
    leadKey: "services.area2.lead",
    band: "bg-lilac",
    tagBg: "bg-lilac/30",
    items: [
      { key: "services.area2.item1", badge: true },
      { key: "services.area2.item2", badge: false },
      { key: "services.area2.item3", badge: false },
      { key: "services.area2.item4", badge: false },
    ],
  },
] as const;

export function Services() {
  const { t } = useLanguage();
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({
    "design-0": true,
    "marketing-0": true,
  });

  const toggle = (id: string) => {
    setOpenItems((current) => ({ ...current, [id]: !current[id] }));
  };

  return (
    <section
      id="servicios"
      className="relative scroll-mt-24 overflow-x-clip py-20 md:py-32"
    >
      <div className="mx-auto max-w-[1180px] px-5 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="max-w-[840px]"
        >
          <p className="eyebrow text-muted">{t("services.eyebrow")}</p>
          <h2 className="section-title mt-4">
            <SplitTitle
              before={t("services.titleBefore")}
              accent={t("services.titleAccent")}
              after={t("services.titleAfter")}
            />
          </h2>
        </motion.div>

        <div className="mt-12 grid items-stretch gap-5 md:mt-16 lg:grid-cols-2">
          {areas.map((area, areaIndex) => (
            <motion.article
              key={area.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: areaIndex * 0.08, ease: EASE }}
              className="flex flex-col overflow-hidden rounded-[20px] border border-ink/10 bg-surface"
            >
              <div className={`h-1.5 ${area.band}`} />
              <div className="border-b border-ink/10 p-6 md:p-9">
                <span
                  className={`inline-flex rounded-full px-3 py-1.5 text-[0.66rem] font-bold uppercase tracking-[0.12em] ${area.tagBg}`}
                >
                  {t(area.tagKey)}
                </span>
                <h3 className="mt-5 text-[clamp(1.35rem,2.1vw,1.75rem)] font-bold leading-[1.15] tracking-[-0.02em]">
                  {t(area.titleKey)}
                </h3>
                <p className="mt-3 max-w-[39ch] text-sm leading-relaxed text-muted">
                  {t(area.leadKey)}
                </p>
              </div>

              <div className="flex flex-1 flex-col">
                {area.items.map((item, itemIndex) => {
                  const id = `${area.id}-${itemIndex}`;
                  const isOpen = Boolean(openItems[id]);
                  const panelId = `panel-${id}`;
                  return (
                    <div
                      key={item.key}
                      className="border-b border-ink/10 last:border-b-0"
                    >
                      <button
                        type="button"
                        onClick={() => toggle(id)}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        className="group flex w-full items-start justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-cream/55 md:px-9"
                      >
                        <span className="min-w-0 flex-1">
                          <span className="flex flex-wrap items-center gap-2">
                            <span className="text-[1rem] font-semibold leading-snug tracking-[-0.01em]">
                              {t(`${item.key}.title` as const)}
                            </span>
                            {item.badge && (
                              <span className="rounded-full border border-ink/15 bg-cream/60 px-2 py-0.5 text-[0.6rem] font-bold uppercase tracking-[0.1em] text-muted">
                                {t("common.core")}
                              </span>
                            )}
                          </span>
                          <span className="mt-1.5 block max-w-[43ch] text-[0.865rem] leading-relaxed text-muted">
                            {t(`${item.key}.desc` as const)}
                          </span>
                        </span>
                        <span className="flex shrink-0 items-center gap-2 pt-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.1em] text-muted">
                          <span className="hidden sm:inline">{t("services.deliverables")}</span>
                          <motion.span
                            animate={{ rotate: isOpen ? 90 : 0 }}
                            transition={{ duration: 0.25, ease: EASE }}
                            className="text-ink"
                          >
                            <ArrowUpRight size={20} strokeWidth={1.5} aria-hidden="true" />
                          </motion.span>
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={panelId}
                            key={panelId}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.32, ease: EASE }}
                            className="overflow-hidden"
                          >
                            <p className="border-t border-ink/10 px-6 pb-5 pt-4 text-[0.86rem] leading-relaxed text-ink/75 md:px-9">
                              {t(`${item.key}.deliverables` as const)}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </motion.article>
          ))}
        </div>

        <StudyShowcases />
      </div>
    </section>
  );
}
