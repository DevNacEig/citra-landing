import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { ArrowRight, Menu, X } from "lucide-react";
import { SITE_CONFIG } from "../config/site";
import { useLanguage } from "../context/LanguageContext";
import type { Lang } from "../i18n/translations";

const langs: { id: Lang; label: string }[] = [
  { id: "es", label: "ES" },
  { id: "en", label: "EN" },
  { id: "pt", label: "PT" },
];

const navItems = [
  { href: "#servicios", key: "nav.services" },
  { href: "#modalidades", key: "nav.modalities" },
  { href: "#nosotras", key: "nav.about" },
  { href: "#contacto", key: "nav.contact" },
] as const;

export function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.2 });

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-[100] px-4 pt-4">
      <motion.div
        className="fixed inset-x-0 top-0 z-[120] h-[2px] origin-left bg-ink"
        style={{ scaleX }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1180px]">
        <div className="flex items-center gap-2 rounded-full border border-ink/10 bg-white/85 py-2 pl-4 pr-2 shadow-[0_10px_30px_rgba(20,19,18,0.05)] backdrop-blur-xl md:gap-4 md:pl-5">
          <a
            href="#top"
            aria-label={`${SITE_CONFIG.studioName} ${SITE_CONFIG.studioTagline}`}
            className="flex shrink-0 flex-col leading-none"
          >
            <span className="text-[1.05rem] font-extrabold tracking-[-0.03em] md:text-[1.12rem]">
              {SITE_CONFIG.studioName}
            </span>
            <span className="mt-1 text-[0.46rem] font-semibold uppercase tracking-[0.3em] text-muted">
              {SITE_CONFIG.studioTagline}
            </span>
          </a>

          <nav
            aria-label={t("a11y.nav")}
            className="hidden flex-1 items-center justify-center gap-6 md:flex lg:gap-8"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative py-1 text-sm font-medium text-muted transition-colors hover:text-ink"
              >
                {t(item.key)}
                <span className="absolute inset-x-0 bottom-0 h-px origin-right scale-x-0 bg-ink transition-transform duration-300 ease-out group-hover:origin-left group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2 md:gap-3">
            <div
              className="relative flex items-center rounded-full border border-ink/10 bg-ink/[0.035] p-0.5"
              role="group"
              aria-label={t("a11y.lang")}
            >
              {langs.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  data-lang={item.id}
                  onClick={() => setLang(item.id)}
                  aria-pressed={lang === item.id}
                  className="relative isolate rounded-full px-2 py-1 text-[0.64rem] font-semibold tracking-[0.04em] transition-colors md:px-2.5"
                >
                  {lang === item.id && (
                    <motion.span
                      layoutId="active-lang-pill"
                      className="absolute inset-0 z-0 rounded-full bg-ink"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span
                    className={
                      lang === item.id
                        ? "relative z-10 text-cream"
                        : "relative z-10 text-muted hover:text-ink"
                    }
                  >
                    {item.label}
                  </span>
                </button>
              ))}
            </div>

            <a href="#contacto" className="btn btn-dark btn-sm hidden md:inline-flex">
              {t("nav.cta")}
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={t(menuOpen ? "a11y.closeMenu" : "a11y.openMenu")}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 text-ink transition-colors hover:bg-ink/[0.04] md:hidden"
            >
              {menuOpen ? (
                <X size={20} strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Menu size={20} strokeWidth={1.5} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, y: -8, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -8, height: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 top-[calc(100%+8px)] overflow-hidden rounded-[24px] border border-ink/10 bg-white/[0.97] shadow-[0_24px_60px_rgba(20,19,18,0.14)] backdrop-blur-xl md:hidden"
            >
              <nav aria-label={t("a11y.mobileNav")} className="flex flex-col p-2">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="border-b border-ink/10 px-3 py-3.5 text-[0.95rem] font-medium last:border-b-0 hover:text-cobalt"
                  >
                    {t(item.key)}
                  </a>
                ))}
              </nav>
              <div className="p-2 pt-0">
                <a
                  href="#contacto"
                  onClick={() => setMenuOpen(false)}
                  className="btn btn-dark btn-full"
                >
                  {t("nav.cta")}
                  <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
