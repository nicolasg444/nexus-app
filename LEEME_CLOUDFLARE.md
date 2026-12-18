# Portal Comercial NexoAula & NexoExp — Listo para Cloudflare Pages

Página web comercial oficial de **NexoAula** (23 módulos de gestión escolar) y **NexoExp** (55 laboratorios virtuales 2D y 3D WebGL), con 14 capturas reales en alta resolución, galería interactiva a pantalla completa y contacto directo por WhatsApp y llamada al **305 812 2939**.

## Cómo subirla a Cloudflare Pages (3 opciones)

### Opción 1 — Subida directa en 1 minuto (sin Git, la más rápida)
1. Entra a **Cloudflare Dashboard → Workers & Pages → Create → Pages → Drag and drop your files (Upload assets)**.
2. Asigna un nombre al proyecto (por ejemplo `nexoaula-soluciones`).
3. Arrastra únicamente la carpeta **`dist/`** de este proyecto.
4. Haz clic en **Deploy site**. ¡Tu página quedará publicada con HTTPS gratis al instante!

### Opción 2 — Por terminal con Wrangler
```bash
npm run deploy
```
*(La primera vez abrirá tu navegador para iniciar sesión en Cloudflare).*

### Opción 3 — Conectando a GitHub
1. Sube esta carpeta a un repositorio de GitHub.
2. En **Cloudflare Pages → Connect to Git**, selecciona el repositorio y configura:
   - **Build command:** *(dejar vacío)*
   - **Build output directory:** `dist`

## Probar localmente en tu PC
```bash
npm run dev
```
Luego abre `http://127.0.0.1:4180` en tu navegador.
