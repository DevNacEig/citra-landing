import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useLanguage } from "../context/LanguageContext";
import { SITE_CONFIG } from "../config/site";

const SEEN_KEY = "citra-preloader-seen";
const EASE = [0.22, 1, 0.36, 1] as const;

function hasSeenPreloader() {
  try {
    return window.sessionStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return false;
  }
}

export function Preloader() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(() => !hasSeenPreloader());
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (!visible) return;
    try {
      window.sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      /* no-op */
    }
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => setLeaving(true), 700);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, [visible]);

  const skip = () => {
    setLeaving(true);
  };

  return (
    <AnimatePresence
      onExitComplete={() => {
        setVisible(false);
        document.body.style.overflow = "";
      }}
    >
      {visible && !leaving && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[200] overflow-hidden bg-ink"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.01, delay: 0.46 } }}
          role="status"
          aria-label={`${SITE_CONFIG.studioName} ${SITE_CONFIG.studioTagline}`}
        >
          <div className="absolute inset-0 flex">
            {[0, 1, 2].map((index) => (
              <motion.div
                key={index}
                className="h-full flex-1 bg-ink"
                exit={{ y: "-100%" }}
                transition={{ duration: 0.46, ease: EASE, delay: index * 0.045 }}
              />
            ))}
          </div>

          <motion.div
            className="relative z-10 flex h-full flex-col justify-between p-6 text-cream md:p-10"
            exit={{ opacity: 0, y: -14, transition: { duration: 0.25, ease: EASE } }}
          >
            <div className="flex items-center justify-between gap-4">
              <span className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-ink-muted">
                {SITE_CONFIG.studioTagline}
              </span>
              <span className="text-[0.65rem] font-medium tracking-[0.18em] text-ink-muted">
                2027
              </span>
            </div>

            <div className="max-w-[760px]">
              <p className="text-[clamp(2.8rem,9vw,7rem)] font-extrabold leading-[0.9] tracking-[-0.055em]">
                {SITE_CONFIG.studioName}
              </p>
              <p className="mt-4 text-sm tracking-[0.08em] text-ink-muted md:text-base">
                {t("preloader.tagline")}
              </p>
              <motion.span
                className="mt-8 block h-px w-full origin-left bg-lemon"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.7, ease: EASE }}
              />
            </div>

            <div className="flex items-end justify-between gap-6">
              <p className="max-w-[24ch] text-[0.68rem] uppercase leading-relaxed tracking-[0.18em] text-ink-muted">
                BUENOS AIRES · BARCELONA
              </p>
              <button
                type="button"
                onClick={skip}
                className="rounded-full border border-cream/25 px-4 py-2 text-xs font-semibold tracking-[0.08em] text-cream transition-colors hover:bg-cream hover:text-ink focus-visible:outline-lemon"
              >
                {t("preloader.skip")}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
