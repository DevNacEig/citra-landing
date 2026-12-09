import { useState } from "react";
import { LanguageProvider, useLanguage } from "./context/LanguageContext";
import { Preloader } from "./components/Preloader";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Differentiators } from "./components/Differentiators";
import { Services } from "./components/Services";
import { Modalities } from "./components/Modalities";
import { Founders } from "./components/Founders";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";

export type ServiceRequest = { value: string; id: number };

function SkipLink() {
  const { t } = useLanguage();
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-cream"
    >
      {t("a11y.skip")}
    </a>
  );
}

export default function App() {
  const [serviceRequest, setServiceRequest] = useState<ServiceRequest | null>(null);

  const chooseService = (value: string) => {
    setServiceRequest({ value, id: Date.now() });
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(() => {
      document
        .getElementById("contacto")
        ?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    }, 40);
  };

  return (
    <LanguageProvider>
      <SkipLink />
      <Preloader />
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Differentiators />
        <Services />
        <Modalities onChoose={chooseService} />
        <Founders />
        <ContactSection serviceRequest={serviceRequest} />
      </main>
      <Footer />
    </LanguageProvider>
  );
}
