import { useState } from "react";
import { motion } from "motion/react";
import { SITE_CONFIG, assetPath } from "../config/site";
import { useLanguage } from "../context/LanguageContext";

const EASE = [0.22, 1, 0.36, 1] as const;
const FALLBACK = "—";

function Showcase({
  index,
  caption,
  children,
  customSrc,
  customAlt,
}: {
  index: string;
  caption: string;
  children: React.ReactNode;
  customSrc: string;
  customAlt: string;
}) {
  const custom = SITE_CONFIG.useCustomAssets;
  return (
    <motion.figure
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: EASE }}
      className="overflow-hidden rounded-[20px] border border-ink/10 bg-surface"
    >
      {custom ? (
        <img
          src={assetPath(customSrc)}
          alt={customAlt}
          loading="lazy"
          className="aspect-[4/3] w-full object-cover"
        />
      ) : (
        children
      )}
      <figcaption className="flex items-center gap-2.5 border-t border-ink/10 px-4 py-3.5 text-[0.8rem] text-muted">
        <span className="text-[0.62rem] font-bold tracking-[0.12em] text-ink">{index}</span>
        <span>{caption}</span>
      </figcaption>
    </motion.figure>
  );
}

export function StudyShowcases() {
  const { t } = useLanguage();
  const [brandingHover, setBrandingHover] = useState(false);
  const [phoneHover, setPhoneHover] = useState(false);

  const draw = (delay: number) => ({
    initial: { pathLength: 0, opacity: 0 },
    whileInView: { pathLength: 1, opacity: 1 },
    viewport: { once: true, amount: 0.4 },
    transition: { duration: 1.1, delay, ease: EASE },
  });

  return (
    <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
      <Showcase
        index="01"
        caption={t("visuals.caption1")}
        customSrc="assets/mockup-branding.webp"
        customAlt={t("visuals.alt1")}
      >
        <motion.div
          className="visual-frame visual-frame--branding"
          onHoverStart={() => setBrandingHover(true)}
          onHoverEnd={() => setBrandingHover(false)}
        >
          <div className="absolute inset-0" aria-hidden="true">
            <div className="bg-paper">
              <div className="bg-paper__head">
                <span className="bg-logo">{SITE_CONFIG.studioName}</span>
                <span className="bg-tag">{SITE_CONFIG.studioTagline}</span>
              </div>
              <span className="bg-rule" />
              <div className="bg-lines">
                <span className="bg-line bg-line--w90" />
                <span className="bg-line bg-line--w70" />
                <span className="bg-line bg-line--w80" />
                <span className="bg-line bg-line--w45" />
              </div>
              <div className="bg-swatches">
                <i />
                <i />
                <i />
                <i />
              </div>
            </div>

            <motion.div
              className="bg-card"
              animate={{
                y: brandingHover ? -14 : 0,
                x: brandingHover ? 6 : 0,
                rotate: brandingHover ? -1.5 : -4,
              }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              style={{ transformOrigin: "center" }}
            >
              <span className="bg-card__mark">C.</span>
              <div className="bg-card__txt">
                <strong>{SITE_CONFIG.studioName}</strong>
                <span>{t("mock.brandingCard")}</span>
              </div>
            </motion.div>

            <div className="bg-seal">
              <svg viewBox="0 0 100 100">
                <defs>
                  <path
                    id="seal-path-v2"
                    d="M50,50 m-34,0 a34,34 0 1,1 68,0 a34,34 0 1,1 -68,0"
                  />
                </defs>
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  stroke="rgba(20,19,18,.16)"
                  strokeWidth="1"
                />
                <text className="bg-seal__text">
                  <textPath href="#seal-path-v2">
                    BRANDING · 360° · {SITE_CONFIG.studioName} ·
                  </textPath>
                </text>
              </svg>
              <span className="bg-seal__star">✳</span>
            </div>
          </div>
        </motion.div>
      </Showcase>

      <Showcase
        index="02"
        caption={t("visuals.caption2")}
        customSrc="assets/mockup-stand.webp"
        customAlt={t("visuals.alt2")}
      >
        <div className="visual-frame visual-frame--stand">
          <svg className="stand-svg" viewBox="0 0 400 300" aria-hidden="true">
            <defs>
              <linearGradient id="stand-wall-v2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#FFFFFF" stopOpacity=".72" />
                <stop offset="1" stopColor="#FFFFFF" stopOpacity=".38" />
              </linearGradient>
            </defs>
            <rect x="0" y="244" width="400" height="56" fill="#FFFFFF" opacity=".24" />
            <line x1="0" y1="244" x2="400" y2="244" stroke="#141312" strokeOpacity=".16" />
            <path
              d="M62 72 L110 44 L110 218 L62 244 Z"
              fill="#FFFFFF"
              opacity=".34"
              stroke="#141312"
              strokeOpacity=".14"
            />
            <rect
              x="62"
              y="72"
              width="236"
              height="172"
              fill="url(#stand-wall-v2)"
              stroke="#141312"
              strokeOpacity=".14"
            />
            <rect x="56" y="50" width="248" height="26" fill="#141312" />
            <text
              x="70"
              y="67.5"
              fill="#F7F4EE"
              fontFamily="Plus Jakarta Sans, sans-serif"
              fontSize="10.5"
              fontWeight="800"
              letterSpacing="1.8"
            >
              {SITE_CONFIG.studioName}
            </text>
            <text
              x="250"
              y="66.5"
              fill="#B8B2A8"
              fontFamily="Plus Jakarta Sans, sans-serif"
              fontSize="5.5"
              fontWeight="600"
              letterSpacing="1.6"
            >
              {SITE_CONFIG.studioTagline}
            </text>
            <rect x="78" y="92" width="70" height="98" fill="#F6A689" />
            <rect x="86" y="102" width="34" height="4" fill="#141312" opacity=".78" />
            <rect x="86" y="112" width="50" height="2" fill="#141312" opacity=".32" />
            <rect x="86" y="118" width="42" height="2" fill="#141312" opacity=".32" />
            <circle cx="122" cy="160" r="12" fill="none" stroke="#141312" strokeOpacity=".55" />
            <rect x="158" y="92" width="118" height="56" fill="#F7F4EE" stroke="#141312" strokeOpacity=".12" />
            <text
              x="168"
              y="108"
              fill="#141312"
              fontFamily="Plus Jakarta Sans, sans-serif"
              fontSize="5.5"
              fontWeight="700"
              letterSpacing="1.2"
            >
              360°
            </text>
            <rect x="168" y="116" width="60" height="2" fill="#141312" opacity=".25" />
            <rect x="168" y="122" width="84" height="2" fill="#141312" opacity=".2" />
            <rect x="168" y="128" width="46" height="2" fill="#141312" opacity=".2" />
            <rect x="158" y="158" width="118" height="32" fill="#C7B2F5" opacity=".55" />
            <text
              x="168"
              y="178"
              fill="#141312"
              fontFamily="Plus Jakarta Sans, sans-serif"
              fontSize="6.5"
              fontWeight="800"
              letterSpacing="1.5"
            >
              BRANDING
            </text>
            <path
              d="M78 206 L268 206 L286 224 L96 224 Z"
              fill="#F7F4EE"
              stroke="#141312"
              strokeOpacity=".14"
            />
            <path
              d="M96 224 L286 224 L286 252 L96 252 Z"
              fill="#FFFFFF"
              stroke="#141312"
              strokeOpacity=".14"
            />
            <rect x="96" y="237" width="190" height="5" fill="#F3E45B" />
            <rect x="306" y="104" width="42" height="142" fill="#2238B5" />
            <rect x="312" y="112" width="30" height="58" fill="#F7F4EE" opacity=".94" />
            <circle cx="327" cy="132" r="7" fill="#2238B5" opacity=".85" />
            <rect x="318" y="148" width="18" height="2" fill="#2238B5" opacity=".42" />
            <rect x="312" y="180" width="30" height="4" fill="#F3E45B" />
            <rect x="312" y="190" width="22" height="2" fill="#F7F4EE" opacity=".4" />
            <rect x="312" y="196" width="16" height="2" fill="#F7F4EE" opacity=".3" />
            <line x1="70" y1="274" x2="112" y2="274" stroke="#141312" strokeOpacity=".28" />
            <text
              x="66"
              y="288"
              fill="#57534E"
              fontFamily="Plus Jakarta Sans, sans-serif"
              fontSize="6"
              fontWeight="600"
              letterSpacing="1.8"
            >
              ONSITE
            </text>
            <line x1="288" y1="274" x2="330" y2="274" stroke="#141312" strokeOpacity=".28" />
            <text
              x="332"
              y="288"
              fill="#57534E"
              fontFamily="Plus Jakarta Sans, sans-serif"
              fontSize="6"
              fontWeight="600"
              letterSpacing="1.8"
            >
              STAND DESIGN
            </text>
            <line x1="364" y1="50" x2="364" y2="244" stroke="#141312" strokeOpacity=".18" />
            <line x1="360" y1="50" x2="368" y2="50" stroke="#141312" strokeOpacity=".3" />
            <line x1="360" y1="244" x2="368" y2="244" stroke="#141312" strokeOpacity=".3" />
            <text
              transform="rotate(-90 374 148)"
              x="374"
              y="148"
              fill="#57534E"
              fontFamily="Plus Jakarta Sans, sans-serif"
              fontSize="5.5"
              letterSpacing="1.4"
              textAnchor="middle"
            >
              MODULAR
            </text>
            <motion.path
              {...draw(0.05)}
              d="M62 72 L298 72 L298 244 L62 244 Z"
              fill="none"
              stroke="#141312"
              strokeOpacity=".32"
              strokeWidth="1"
            />
            <motion.path
              {...draw(0.18)}
              d="M62 72 L110 44 L110 218 L62 244"
              fill="none"
              stroke="#141312"
              strokeOpacity=".32"
              strokeWidth="1"
            />
            <motion.path
              {...draw(0.3)}
              d="M56 50 L304 50 L304 76 L56 76 Z"
              fill="none"
              stroke="#141312"
              strokeOpacity=".38"
              strokeWidth="1"
            />
            <motion.path
              {...draw(0.4)}
              d="M78 206 L268 206 L286 224 L96 224 Z"
              fill="none"
              stroke="#141312"
              strokeOpacity=".35"
              strokeWidth="1"
            />
            <motion.path
              {...draw(0.5)}
              d="M96 224 L286 224 L286 252 L96 252 Z"
              fill="none"
              stroke="#141312"
              strokeOpacity=".3"
              strokeWidth="1"
            />
            <motion.path
              {...draw(0.6)}
              d="M306 104 L348 104 L348 246 L306 246 Z"
              fill="none"
              stroke="#141312"
              strokeOpacity=".3"
              strokeWidth="1"
            />
          </svg>
        </div>
      </Showcase>

      <Showcase
        index="03"
        caption={t("visuals.caption3")}
        customSrc="assets/mockup-digital.webp"
        customAlt={t("visuals.alt3")}
      >
        <motion.div
          className="visual-frame visual-frame--digital"
          onHoverStart={() => setPhoneHover(true)}
          onHoverEnd={() => setPhoneHover(false)}
        >
          <div className="absolute inset-0" aria-hidden="true">
            <div className="dig-desk">
              <div className="dig-desk__bar">
                <span />
                <span />
                <span />
                <em>{t("mock.dashboard")}</em>
              </div>
              <div className="dig-desk__body">
                <div className="dig-desk__head">
                  <div>
                    <span className="dig-label">{t("mock.performance")}</span>
                    <strong>{t("mock.campaign")}</strong>
                  </div>
                  <span className="dig-live">
                    <i />
                    LIVE
                  </span>
                </div>
                <div className="dig-metrics">
                  <div>
                    <span>CTR</span>
                    <strong>{FALLBACK}</strong>
                  </div>
                  <div>
                    <span>ROAS</span>
                    <strong>{FALLBACK}</strong>
                  </div>
                  <div>
                    <span>LEADS</span>
                    <strong>{FALLBACK}</strong>
                  </div>
                </div>
                <svg className="dig-chart" viewBox="0 0 240 74" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="chart-area-v2" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#F3E45B" stopOpacity=".26" />
                      <stop offset="1" stopColor="#F3E45B" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <line x1="0" y1="18" x2="240" y2="18" stroke="#F7F4EE" strokeOpacity=".1" />
                  <line x1="0" y1="40" x2="240" y2="40" stroke="#F7F4EE" strokeOpacity=".1" />
                  <line x1="0" y1="62" x2="240" y2="62" stroke="#F7F4EE" strokeOpacity=".1" />
                  <path
                    d="M0 66 C26 62 38 56 60 54 C84 52 94 42 118 40 C142 38 154 30 178 24 C200 18 216 16 240 8 L240 74 L0 74 Z"
                    fill="url(#chart-area-v2)"
                  />
                  <motion.path
                    d="M0 66 C26 62 38 56 60 54 C84 52 94 42 118 40 C142 38 154 30 178 24 C200 18 216 16 240 8"
                    fill="none"
                    stroke="#F3E45B"
                    strokeWidth="2"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 1.2, ease: EASE }}
                  />
                </svg>
                <div className="dig-chips">
                  <span>SEO</span>
                  <span>SEM</span>
                  <span>META</span>
                  <span>LINKEDIN</span>
                </div>
              </div>
            </div>

            <motion.div
              className="dig-phone"
              animate={{ y: phoneHover ? -7 : 0, rotate: phoneHover ? -1.5 : 0 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
            >
              <div className="dig-phone__screen">
                <span className="dig-phone__notch" />
                <div className="dig-ad__media">
                  <span className="dig-ad__logo">{SITE_CONFIG.studioName}</span>
                  <span className="dig-ad__tag">{t("mock.adTag")}</span>
                </div>
                <div className="dig-ad__body">
                  <strong>{t("mock.adTitle")}</strong>
                  <span className="dig-ad__btn">{t("mock.adCta")}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </Showcase>
    </div>
  );
}
