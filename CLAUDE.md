# CITRA. — contexto del proyecto

Landing one-page estática para un estudio de diseño, branding y marketing 360° (Buenos Aires / Barcelona, lanzamiento 2027). Sin build, sin frameworks, sin dependencias npm.

## Archivos

- `index.html`: estructura y copy base en español.
- `styles.css`: tokens, layout, composiciones visuales CSS/SVG, responsive y reduced motion.
- `i18n.js`: diccionarios es/en/pt. Default `es`.
- `app.js`: `SITE_CONFIG`, idioma, menú mobile, scroll reveal, assets opcionales y formulario.
- `assets/`: retratos WebP y mockups para el modo `useCustomAssets`.

## Reglas que no se deben romper

- No agregar portfolio, casos, testimonios, precios numéricos ni menciones de IA.
- Copy español con voseo; todo texto visible debe estar en los tres idiomas.
- `useCustomAssets: false` por default: nada de `<img>` apuntando a `assets/` hasta activarlo.
- El reveal solo oculta con `html.js-ready` y respeta `prefers-reduced-motion`.
- Sin secretos en el repo. La Access Key de Web3Forms llega por `secrets.WEB3FORMS_ACCESS_KEY` en deploy.
- Formulario: validación accesible, honeypot, POST JSON a Web3Forms o modo demo con 500 ms.

## Verificación

Servir con `python3 -m http.server 3000` y probar 1440 px + 375 px: sin scroll horizontal, sin 404 en consola, idiomas completos, formulario con leyenda de 48 horas y canales vacíos ocultos.
