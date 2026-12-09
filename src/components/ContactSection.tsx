import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Check,
  ChevronDown,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { SITE_CONFIG, isDemoForm } from "../config/site";
import { useLanguage } from "../context/LanguageContext";
import type { TranslationKey } from "../i18n/translations";
import { SplitTitle } from "./SplitTitle";

const EASE = [0.22, 1, 0.36, 1] as const;

type FormValues = {
  name: string;
  email: string;
  company: string;
  service: string;
  message: string;
  website_hp: string;
};

type FieldName = "name" | "email" | "service" | "message";
type Errors = Partial<Record<FieldName, TranslationKey>>;
type Status = "idle" | "sending" | "success";

const initialValues: FormValues = {
  name: "",
  email: "",
  company: "",
  service: "",
  message: "",
  website_hp: "",
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function FieldError({
  id,
  message,
}: {
  id: string;
  message: string | undefined;
}) {
  return (
    <AnimatePresence initial={false}>
      {message && (
        <motion.p
          id={id}
          role="alert"
          aria-live="polite"
          initial={{ opacity: 0, y: -3 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -3 }}
          transition={{ duration: 0.18, ease: EASE }}
          className="text-[0.74rem] leading-snug text-red-700"
        >
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

export function ContactSection({
  serviceRequest,
}: {
  serviceRequest: { value: string; id: number } | null;
}) {
  const { t } = useLanguage();
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [genericError, setGenericError] = useState<TranslationKey | null>(null);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const serviceRef = useRef<HTMLSelectElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const fieldsRef: Record<FieldName, React.RefObject<HTMLElement | null>> = {
    name: nameRef,
    email: emailRef,
    service: serviceRef,
    message: messageRef,
  };

  const email = SITE_CONFIG.contactEmail.trim();
  const whatsapp = SITE_CONFIG.whatsappNumber.trim();
  const whatsappDigits = whatsapp.replace(/\D/g, "");

  useEffect(() => {
    if (!serviceRequest) return;
    setValues((current) => ({ ...current, service: serviceRequest.value }));
    setErrors((current) => ({ ...current, service: undefined }));
  }, [serviceRequest]);

  useEffect(() => {
    if (status !== "success") return;
    const timer = window.setTimeout(() => {
      const node = successRef.current;
      if (!node) return;
      node.focus({ preventScroll: true });
      node.scrollIntoView({
        block: "center",
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
    }, 440);
    return () => window.clearTimeout(timer);
  }, [status]);

  const updateField = (field: keyof FormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    if (field !== "company" && field !== "website_hp") {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }
    setGenericError(null);
  };

  const validate = () => {
    const next: Errors = {};
    if (!values.name.trim()) next.name = "form.error.name";
    if (!values.email.trim()) next.email = "form.error.email";
    else if (!emailPattern.test(values.email.trim())) next.email = "form.error.emailInvalid";
    if (!values.service) next.service = "form.error.service";
    if (!values.message.trim()) next.message = "form.error.message";

    setErrors(next);

    const first = (["name", "email", "service", "message"] as FieldName[]).find(
      (field) => next[field],
    );
    if (first) {
      fieldsRef[first].current?.focus();
      return false;
    }
    return true;
  };

  const finishSuccess = () => {
    setStatus("success");
    setValues(initialValues);
    setErrors({});
    setGenericError(null);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    if (values.website_hp.trim()) {
      finishSuccess();
      return;
    }
    if (!validate()) return;

    const name = values.name.trim();
    const emailValue = values.email.trim();
    const company = values.company.trim();
    const service =
      serviceRef.current?.selectedOptions[0]?.textContent?.trim() || values.service;
    const message = values.message.trim();

    setStatus("sending");
    setGenericError(null);

    try {
      if (isDemoForm()) {
        await new Promise((resolve) => window.setTimeout(resolve, 500));
        console.warn(
          "CITRA. — Formulario en modo demo: configurá VITE_WEB3FORMS_KEY para enviar consultas reales.",
        );
        finishSuccess();
        return;
      }

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: SITE_CONFIG.web3formsKey,
          subject: `Nueva consulta web (${service}) - ${name}`,
          from_name: SITE_CONFIG.studioName,
          name,
          email: emailValue,
          company,
          service,
          message,
        }),
      });

      const result = await response.json();
      if (response.ok && result.success) {
        finishSuccess();
      } else {
        throw new Error(result?.message || "send failed");
      }
    } catch (error) {
      console.warn("CITRA. — No se pudo enviar el formulario:", error);
      setStatus("idle");
      setGenericError("form.error.generic");
    }
  };

  const resetForm = () => {
    setStatus("idle");
    setValues(initialValues);
    setErrors({});
    setGenericError(null);
    window.setTimeout(() => nameRef.current?.focus(), 440);
  };

  const channels = (email || whatsapp) && (
    <div className="mt-8 flex flex-wrap gap-2.5 border-t border-ink/10 pt-6">
      {email && (
        <a
          href={`mailto:${email}`}
          className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/60 px-3.5 py-2 text-[0.84rem] font-semibold transition-colors hover:border-ink/30 hover:bg-white"
        >
          <Mail size={18} strokeWidth={1.5} aria-hidden="true" />
          {t("contact.emailLabel")}
          <span className="font-medium text-muted">{email}</span>
        </a>
      )}
      {whatsappDigits && (
        <a
          href={`https://wa.me/${whatsappDigits}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/60 px-3.5 py-2 text-[0.84rem] font-semibold transition-colors hover:border-ink/30 hover:bg-white"
        >
          <MessageCircle size={18} strokeWidth={1.5} aria-hidden="true" />
          WhatsApp
          <span className="font-medium text-muted">{whatsapp}</span>
        </a>
      )}
    </div>
  );

  const inputClass = (hasError: boolean) =>
    `w-full rounded-xl border bg-[#fbfaf7] px-3.5 py-3 text-[0.94rem] leading-snug transition-colors placeholder:text-[#6f6a62] focus:border-ink/45 focus:bg-white ${
      hasError ? "border-red-700/70 bg-red-50/40" : "border-ink/10"
    }`;

  return (
    <section
      id="contacto"
      className="relative scroll-mt-24 overflow-x-clip py-20 md:py-32"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className="aura aura--lemon"
          style={{ top: "6%", right: "32%", left: "auto", bottom: "auto" }}
        />
        <div
          className="aura aura--lilac"
          style={{ top: "auto", right: "-8%", bottom: "2%", left: "auto" }}
        />
      </div>

      <div className="relative z-10 mx-auto grid max-w-[1180px] gap-10 px-5 md:px-10 lg:grid-cols-[45fr_55fr] lg:gap-16">
        <div className="pt-1">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <p className="eyebrow text-muted">{t("contact.eyebrow")}</p>
            <h2 className="section-title mt-4 max-w-[12ch]">
              <SplitTitle
                before={t("contact.titleBefore")}
                accent={t("contact.titleAccent")}
                after={t("contact.titleAfter")}
              />
            </h2>
            <p className="mt-5 max-w-[42ch] leading-relaxed text-muted">{t("contact.text")}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
          >
            <ul className="mt-8 flex flex-wrap gap-2">
              <li className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/55 px-3 py-2 text-[0.82rem]">
                <MapPin size={20} strokeWidth={1.5} className="text-muted" aria-hidden="true" />
                {t("contact.city1")}
              </li>
              <li className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/55 px-3 py-2 text-[0.82rem]">
                <MapPin size={20} strokeWidth={1.5} className="text-muted" aria-hidden="true" />
                {t("contact.city2")}
              </li>
              <li className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/55 px-3 py-2 text-[0.82rem]">
                <Globe size={20} strokeWidth={1.5} className="text-muted" aria-hidden="true" />
                {t("contact.mode")}
              </li>
            </ul>
            {channels}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, delay: 0.05, ease: EASE }}
          className="flex w-full max-w-[680px] flex-col rounded-[20px] border border-ink/10 bg-surface p-6 shadow-[0_24px_60px_rgba(20,19,18,0.06)] md:p-9"
        >
          <AnimatePresence mode="wait" initial={false}>
            {status === "success" ? (
              <motion.div
                key="success"
                ref={successRef}
                tabIndex={-1}
                role="status"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="flex min-h-[420px] flex-1 flex-col items-center justify-center gap-4 text-center outline-none focus:outline-none focus-visible:outline-none"
              >
                <span className="grid h-14 w-14 place-items-center rounded-full border border-green-800/20 bg-green-800/10 text-green-900">
                  <Check size={20} strokeWidth={1.5} aria-hidden="true" />
                </span>
                <h3 className="text-[1.4rem] font-bold leading-tight tracking-[-0.02em]">
                  {t("form.successTitle")}
                </h3>
                <p className="max-w-[34ch] text-muted">{t("form.successText")}</p>
                <button type="button" onClick={resetForm} className="btn btn-outline btn-sm mt-2">
                  {t("form.successReset")}
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                noValidate
                onSubmit={handleSubmit}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="relative flex flex-1 flex-col"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="name" className="text-[0.79rem] font-semibold">
                      {t("form.name")}
                    </label>
                    <input
                      ref={nameRef}
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={values.name}
                      onChange={(event) => updateField("name", event.target.value)}
                      placeholder={t("form.namePh")}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby="error-name"
                      className={inputClass(Boolean(errors.name))}
                    />
                    <FieldError id="error-name" message={errors.name ? t(errors.name) : undefined} />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="email" className="text-[0.79rem] font-semibold">
                      {t("form.email")}
                    </label>
                    <input
                      ref={emailRef}
                      id="email"
                      name="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      required
                      value={values.email}
                      onChange={(event) => updateField("email", event.target.value)}
                      placeholder={t("form.emailPh")}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby="error-email"
                      className={inputClass(Boolean(errors.email))}
                    />
                    <FieldError id="error-email" message={errors.email ? t(errors.email) : undefined} />
                  </div>
                </div>

                <div className="mt-4 flex flex-col gap-1.5">
                  <label htmlFor="company" className="text-[0.79rem] font-semibold">
                    {t("form.company")}{" "}
                    <span className="font-normal text-muted">{t("form.optional")}</span>
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    value={values.company}
                    onChange={(event) => updateField("company", event.target.value)}
                    placeholder={t("form.companyPh")}
                    className={inputClass(false)}
                  />
                </div>

                <div className="mt-4 flex flex-col gap-1.5">
                  <label htmlFor="service" className="text-[0.79rem] font-semibold">
                    {t("form.service")}
                  </label>
                  <div className="relative">
                    <select
                      ref={serviceRef}
                      id="service"
                      name="service"
                      required
                      value={values.service}
                      onChange={(event) => updateField("service", event.target.value)}
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby="error-service"
                      className={`${inputClass(Boolean(errors.service))} appearance-none pr-10`}
                    >
                      <option value="" disabled>
                        {t("form.servicePh")}
                      </option>
                      <option value="rebranding">{t("form.option1")}</option>
                      <option value="graphic">{t("form.option2")}</option>
                      <option value="stands">{t("form.option3")}</option>
                      <option value="online">{t("form.option4")}</option>
                      <option value="plan360">{t("form.option5")}</option>
                      <option value="project">{t("form.optionProject")}</option>
                      <option value="retainer">{t("form.optionRetainer")}</option>
                      <option value="call">{t("form.option6")}</option>
                      <option value="other">{t("form.option7")}</option>
                    </select>
                    <ChevronDown
                      size={18}
                      strokeWidth={1.5}
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted"
                    />
                  </div>
                  <FieldError
                    id="error-service"
                    message={errors.service ? t(errors.service) : undefined}
                  />
                </div>

                <div className="mt-4 flex flex-col gap-1.5">
                  <label htmlFor="message" className="text-[0.79rem] font-semibold">
                    {t("form.message")}
                  </label>
                  <textarea
                    ref={messageRef}
                    id="message"
                    name="message"
                    rows={4}
                    required
                    value={values.message}
                    onChange={(event) => updateField("message", event.target.value)}
                    placeholder={t("form.messagePh")}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby="error-message"
                    className={`${inputClass(Boolean(errors.message))} min-h-[112px] resize-y`}
                  />
                  <FieldError
                    id="error-message"
                    message={errors.message ? t(errors.message) : undefined}
                  />
                </div>

                <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
                  <label htmlFor="website_hp">Website</label>
                  <input
                    id="website_hp"
                    name="website_hp"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.website_hp}
                    onChange={(event) => updateField("website_hp", event.target.value)}
                  />
                </div>

                <AnimatePresence>
                  {genericError && (
                    <motion.p
                      role="alert"
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      className="mt-3 rounded-xl border border-red-700/20 bg-red-50/50 px-3 py-2.5 text-[0.8rem] text-red-700"
                    >
                      {t(genericError)}
                    </motion.p>
                  )}
                </AnimatePresence>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  aria-busy={status === "sending"}
                  className="btn btn-dark btn-full mt-4"
                >
                  {status === "sending" ? t("form.sending") : t("form.submit")}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
