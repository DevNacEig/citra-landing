import { Aperture, BriefcaseBusiness, Mail, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "../config/site";
import { useLanguage } from "../context/LanguageContext";

function webHref(value: string) {
  if (!value) return "";
  return /^https?:\/\//i.test(value) ? value : `https://${value.replace(/^\/+/, "")}`;
}

export function Footer() {
  const { t } = useLanguage();
  const email = SITE_CONFIG.contactEmail.trim();
  const whatsapp = SITE_CONFIG.whatsappNumber.trim().replace(/\D/g, "");

  const socials = [
    {
      key: "instagram",
      label: "Instagram",
      href: webHref(SITE_CONFIG.instagramUrl.trim()),
      Icon: Aperture,
    },
    {
      key: "linkedin",
      label: "LinkedIn",
      href: webHref(SITE_CONFIG.linkedinUrl.trim()),
      Icon: BriefcaseBusiness,
    },
    {
      key: "email",
      label: "Email",
      href: email ? `mailto:${email}` : "",
      Icon: Mail,
    },
    {
      key: "whatsapp",
      label: "WhatsApp",
      href: whatsapp ? `https://wa.me/${whatsapp}` : "",
      Icon: MessageCircle,
    },
  ].filter((social) => social.href);

  return (
    <footer className="border-t border-hairline-dark bg-ink py-10 text-cream">
      <div className="mx-auto grid max-w-[1180px] gap-6 px-5 md:grid-cols-[1fr_auto_auto] md:items-center md:px-10">
        <div className="flex flex-col gap-1.5">
          <span className="text-[1.12rem] font-extrabold leading-none tracking-[-0.03em]">
            {SITE_CONFIG.studioName}
          </span>
          <p className="text-[0.78rem] text-ink-muted">{t("footer.tagline")}</p>
        </div>

        <div className="flex flex-col gap-2.5 md:items-center">
          <p className="text-[0.78rem] text-ink-muted">Buenos Aires · Barcelona</p>
          {socials.length > 0 && (
            <div className="flex gap-2">
              {socials.map(({ key, label, href, Icon }) => (
                <a
                  key={key}
                  href={href}
                  aria-label={label}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="grid h-9 w-9 place-items-center rounded-full border border-hairline-dark text-ink-muted transition-colors hover:bg-cream hover:text-ink"
                >
                  <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
                </a>
              ))}
            </div>
          )}
        </div>

        <p className="text-[0.76rem] text-ink-muted">
          © 2027 {SITE_CONFIG.studioName}
        </p>
      </div>
    </footer>
  );
}
