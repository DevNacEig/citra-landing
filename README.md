# CITRA. — Landing V2

V2 de la landing one-page del estudio, en la rama `v2-react`. La V1 estática permanece intacta en `main`.

## Stack

- Vite + React 19 + TypeScript.
- Tailwind CSS v4 con `@tailwindcss/vite` y `@theme` en `src/index.css` (sin `tailwind.config.js` ni `postcss.config.js`).
- Motion desde `motion/react`, envuelto en `MotionConfig reducedMotion="user"`.
- Lucide React con `strokeWidth={1.5}`.
- `base: "./"` en `vite.config.ts` para GitHub Pages en dominio propio o subcarpeta.

## Desarrollo

```bash
npm ci
npm run dev
```

Build de producción y preview:

```bash
npm run build
npm run preview
```

Chequeo de tipos:

```bash
npx tsc --noEmit
```

## Configuración

- `src/config/site.ts`: nombre, tagline, canales opcionales, `useCustomAssets` (showcases) y `useFounderPhotos` (retratos reales).
- `src/i18n/translations.ts`: diccionario tipado ES / EN / PT. La preferencia se guarda en `localStorage`.
- `public/assets/`: retratos WebP y mockups reutilizados de la V1. Con `useCustomAssets: false` los showcases siguen siendo interactivos; `useFounderPhotos: true` muestra los retratos reales de Dani y Fer.
- La V1 permanece en `main`; esta rama reemplaza el frontend por React y no modifica esa rama.

## Formulario

- POST JSON a `https://api.web3forms.com/submit`.
- La clave llega desde `VITE_WEB3FORMS_KEY`; nunca se escribe en el repo.
- Sin clave, el formulario queda en modo demo con 500 ms y confirmación visible.

## Deploy

El workflow `.github/workflows/deploy.yml` corre `npm ci && npm run build` con `VITE_WEB3FORMS_KEY: ${{ secrets.WEB3FORMS_ACCESS_KEY }}` y publica `./dist` en GitHub Pages cuando la rama se mergea a `main`.

No guardes tokens de GitHub ni credenciales privadas en el repositorio.
