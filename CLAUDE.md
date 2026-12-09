# CITRA. — V2 (rama v2-react)

Landing one-page React para el estudio CITRA. La V1 estática vive intacta en `main`; esta rama es la V2 con Vite, React, TypeScript, Tailwind v4 y Motion.

## Stack y archivos

- `vite.config.ts`: `base: "./"`, plugin React y `@tailwindcss/vite`.
- `src/index.css`: `@import "tailwindcss"`, tokens en `@theme` y CSS de auras/marquee/mockups/retratos.
- `src/config/site.ts`: `SITE_CONFIG` y helper de assets.
- `src/i18n/translations.ts`: diccionario tipado es/en/pt (completo).
- `src/context/LanguageContext.tsx`: idioma, localStorage, `lang` del documento y título/meta.
- `src/components/`: Preloader, Navbar, Hero, Differentiators, Services, StudyShowcases, Modalities, Founders, ContactSection, Footer.
- `public/assets/`: WebP de V1. `useFounderPhotos: true` carga los retratos; `useCustomAssets: true` reemplaza los showcases interactivos por los mockups.

## Reglas

- No agregar portfolio, casos, testimonios, precios numéricos ni menciones de IA.
- Copy ES con voseo; todo texto visible debe existir en los tres idiomas.
- Secciones `#servicios`, `#modalidades`, `#nosotras`, `#contacto` con 96px de scroll margin.
- Retratos `aspect-[4/3] max-h-[340px]`.
- Formulario demo sin `VITE_WEB3FORMS_KEY`; envío real solo si la clave existe.
- Sin secretos en el repo. La clave de Web3Forms se inyecta en build desde GitHub Actions.

## Verificación

`npx tsc --noEmit`, `npm run build`, preview en 1440/1024/768/375, sin scroll horizontal ni 404 con assets apagados, y formulario ES/EN/PT.
