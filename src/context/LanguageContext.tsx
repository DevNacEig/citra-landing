import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { SITE_CONFIG } from "../config/site";
import {
  translations,
  type Lang,
  type TranslationKey,
} from "../i18n/translations";

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: TranslationKey) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);
const STORAGE_KEY = "citra-language";

function getInitialLang(): Lang {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "pt" || saved === "es") return saved;
  } catch {
    /* localStorage may be unavailable */
  }
  return "es";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(getInitialLang);

  useEffect(() => {
    const dict = translations[lang];
    document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
    document.title = dict["meta.title"].replace(/CITRA\./g, SITE_CONFIG.studioName);
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) description.content = dict["meta.description"];
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* no-op */
    }
  }, [lang]);

  const setLang = useCallback((next: Lang) => setLangState(next), []);
  const t = useCallback((key: TranslationKey) => translations[lang][key], [lang]);

  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside LanguageProvider");
  return context;
}
