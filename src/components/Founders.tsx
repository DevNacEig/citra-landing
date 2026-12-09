import { motion } from "motion/react";
import { SITE_CONFIG, assetPath } from "../config/site";
import { useLanguage } from "../context/LanguageContext";
import { SplitTitle } from "./SplitTitle";

const EASE = [0.22, 1, 0.36, 1] as const;

const founders = [
  {
    id: "dani",
    name: "Dani",
    initial: "D.",
    lilac: false,
    src: "assets/dani.webp",
    labelKey: "about.dani.label",
    altKey: "about.dani.alt",
    roleKey: "about.dani.role",
    bioKey: "about.dani.bio",
    brandsKey: "about.dani.brands",
    brands: [
      "Wahl",
      "Editorial Atlántida",
      "Fundación Pupi",
      "Konica Minolta",
      "Pop Art Music",
    ],
  },
  {
    id: "fer",
    name: "Fer",
    initial: "F.",
    lilac: true,
    src: "assets/fer.webp",
    labelKey: "about.fer.label",
    altKey: "about.fer.alt",
    roleKey: "about.fer.role",
    bioKey: "about.fer.bio",
    brandsKey: "about.fer.brands",
    brands: ["Retail", "E-commerce", "FinTech"],
  },
] as const;

export function Founders() {
  const { t } = useLanguage();
  const custom = SITE_CONFIG.useCustomAssets;

  return (
    <section id="nosotras" className="scroll-mt-24 py-20 md:py-32">
      <div className="mx-auto max-w-[1180px] px-5 md:px-10">
        <div className="grid items-end gap-5 lg:grid-cols-[1.18fr_0.82fr] lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <p className="eyebrow text-muted">{t("about.eyebrow")}</p>
            <h2 className="section-title mt-4 max-w-[15ch]">
              <SplitTitle
                before={t("about.titleBefore")}
                accent={t("about.titleAccent")}
                after={t("about.titleAfter")}
              />
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
            className="max-w-[46ch] text-[0.98rem] leading-relaxed text-muted lg:pb-1"
          >
            {t("about.lead")}
          </motion.p>
        </div>

        <div className="mt-12 grid gap-5 md:mt-16 md:grid-cols-2">
          {founders.map((founder, index) => {
            const brands =
              founder.id === "fer"
                ? [
                    t("about.fer.industry1"),
                    t("about.fer.industry2"),
                    t("about.fer.industry3"),
                  ]
                : founder.brands;
            return (
            <motion.article
              key={founder.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: index * 0.08, ease: EASE }}
              className="flex flex-col overflow-hidden rounded-[20px] border border-ink/10 bg-surface"
            >
              <div className={`portrait ${founder.lilac ? "portrait--lilac" : ""}`}>
                {custom ? (
                  <>
                    <img
                      src={assetPath(founder.src)}
                      alt={t(founder.altKey)}
                      loading="lazy"
                      className="absolute inset-0 z-[1] h-full w-full object-cover object-[center_24%]"
                    />
                    <div
                      className="absolute inset-x-0 bottom-0 z-[1] h-1/3 bg-gradient-to-t from-ink/35 to-transparent"
                      aria-hidden="true"
                    />
                  </>
                ) : (
                  <>
                    <div className="portrait-grid" aria-hidden="true" />
                    <span className="portrait-initial" aria-hidden="true">
                      {founder.initial}
                    </span>
                  </>
                )}
                <span className="absolute bottom-4 left-4 z-[2] rounded-full border border-ink/10 bg-cream/75 px-2.5 py-1.5 text-[0.6rem] font-semibold tracking-[0.13em] backdrop-blur-sm">
                  {t(founder.labelKey)}
                </span>
              </div>

              <div className="flex flex-1 flex-col gap-4 p-6 md:p-8">
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <h3 className="text-[1.32rem] font-bold tracking-[-0.02em]">{founder.name}</h3>
                  <span className="text-[0.66rem] font-semibold uppercase leading-relaxed tracking-[0.11em] text-muted">
                    {t(founder.roleKey)}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-muted">{t(founder.bioKey)}</p>

                <div className="mt-auto border-t border-ink/10 pt-5">
                  <span className="block text-[0.68rem] font-semibold uppercase tracking-[0.08em]">
                    {t(founder.brandsKey)}
                  </span>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {brands.map((brand) => (
                      <li
                        key={brand}
                        className="rounded-full border border-ink/10 bg-cream/55 px-2.5 py-1 text-[0.74rem] text-muted"
                      >
                        {brand}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
