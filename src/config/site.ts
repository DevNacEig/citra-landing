export const SITE_CONFIG = {
  studioName: "CITRA.",
  studioTagline: "STUDIO",
  useCustomAssets: false, // En false usa las composiciones interactivas; en true carga los mockups WebP
  useFounderPhotos: true, // Fotos reales de Dani y Fer en public/assets (no afecta los showcases)
  web3formsKey: import.meta.env.VITE_WEB3FORMS_KEY || "__WEB3FORMS_ACCESS_KEY__",
  contactEmail: "",
  whatsappNumber: "",
  instagramUrl: "",
  linkedinUrl: "",
} as const;

export const assetPath = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

export const isDemoForm = () =>
  !SITE_CONFIG.web3formsKey || SITE_CONFIG.web3formsKey === "__WEB3FORMS_ACCESS_KEY__";
