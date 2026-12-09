# CITRA. — Landing

One-page estática de HTML5 + CSS3 + JavaScript vanilla, sin build ni dependencias de producción. Lista para GitHub Pages.

## Ver en local

Abrí la carpeta con cualquier servidor estático:

```bash
python3 -m http.server 3000
```

Después visitá `http://localhost:3000`.

## Configuración

Todo se concentra en `SITE_CONFIG`, al inicio de `app.js`:

| Campo | Uso |
|---|---|
| `studioName` | Wordmark del estudio (nav, footer, mockups y título). |
| `studioTagline` | Línea superior del wordmark (`STUDIO`). |
| `useCustomAssets` | `true` usa `assets/dani.webp`, `assets/fer.webp` y los tres mockups; `false` muestra las composiciones editoriales en HTML/CSS/SVG. |
| `web3formsKey` | Reemplazá `__WEB3FORMS_ACCESS_KEY__` por tu Access Key de Web3Forms. Sin clave, el formulario funciona en modo demo (500 ms + confirmación). |
| `contactEmail` | Si está vacío, se ocultan los enlaces de email. |
| `whatsappNumber` | Solo dígitos, con código de país (ej. `54911XXXXXXXX`). Vacío = oculto. |
| `instagramUrl` / `linkedinUrl` | Vacío = icono oculto. |

No guardes tokens de GitHub ni credenciales privadas en el repositorio.

## Formulario real

1. Creá una Access Key en Web3Forms.
2. En GitHub: **Settings → Secrets and variables → Actions → New repository secret** con el nombre `WEB3FORMS_ACCESS_KEY`.
3. El workflow `.github/workflows/deploy.yml` reemplaza el placeholder al publicar. Si el secret no existe, el deploy no falla y el formulario queda en modo demo.

El envío se hace desde el navegador por `fetch` JSON a `https://api.web3forms.com/submit`, con honeypot `website_hp` y validación en JS.

## Idiomas

`i18n.js` contiene los diccionarios `es`, `en` y `pt`. Todo texto nuevo debe llevar `data-i18n` (o `data-i18n-html`, `data-i18n-placeholder`, `data-i18n-aria-label`) y su clave en los tres idiomas. El idioma elegido se guarda en `localStorage`.

## Deploy

Subí el repo a GitHub y activá **Pages → Source: GitHub Actions**. El workflow publica en cada push a `main`.
