# Radiografía de correos · TEC360

Presentación ejecutiva (5 slides, 16:9) para la sesión de alineación con Marketing.

## Editar contenido
Todo el texto, cifras y notas están en `src/content.ts`.
La fecha de validación se define en `FECHA_VALIDACION` (mientras sea `null`, se muestra «[fecha]» en violeta).

## Comandos
```bash
npm install
npm run dev      # local en http://localhost:5173
npm test         # consistencia lógica de cifras (Vitest)
npm run build    # genera dist/index.html autocontenido (doble clic para abrir)
```

## Controles
→ / ← / Espacio / Re Pág / Av Pág · swipe · Inicio / Fin · F pantalla completa · N notas del presentador · `#3` en la URL.

## Deploy en Cloudflare

El proyecto ya trae `wrangler.jsonc` (Cloudflare Workers con assets estáticos desde `./dist`).

### Opción A · Conectar el repo (recomendado, se despliega solo en cada push)
1. Cloudflare dashboard → **Workers & Pages** → **Create** → **Import a repository** → elige `jjohnson-Coke/NotificacionesMarketing`.
2. Configuración:
   - Build command: `npm run build`
   - Deploy command: `npx wrangler deploy`
   - Rama de producción: `main`
3. Guardar y desplegar. La URL queda como `https://notificaciones-marketing.<tu-subdominio>.workers.dev`.

### Opción B · Desde tu computadora
```bash
npm install
npx wrangler login
npm run deploy
```

`npm run cf:preview` levanta la versión de Cloudflare en local antes de publicar.

> Nota: la URL es pública por defecto. Si la presentación debe ser solo interna, protégela con **Cloudflare Access** (Zero Trust → Access → Applications) usando el dominio del Tec.
