# Portafolio de Anthony J. Torres

Next.js 16, React 19, Tailwind 4 y TypeScript. En español (`/es`) e inglés (`/en`).

**Antes de publicar, revisa [PENDIENTES.md](PENDIENTES.md).**

## Abrir la página en tu computadora

Necesitas [Node.js 24](https://nodejs.org) o superior.

1. Descomprime el zip en una carpeta nueva. No lo copies encima del proyecto anterior: la estructura cambió y se mezclarían las dos versiones.
2. Abre una terminal dentro de esa carpeta.
3. Si no tienes pnpm, instálalo:

   ```bash
   npm install -g pnpm
   ```

4. Instala lo necesario y arranca la página:

   ```bash
   pnpm install
   pnpm dev
   ```

5. Abre <http://localhost:3000>. Los cambios se ven al guardar cada archivo.

Para detenerla, presiona `Ctrl + C` en la terminal.

## Dónde se cambia cada cosa

| Qué | Archivo |
| --- | --- |
| Textos, años, cifras, casos, habilidades y enlaces | `lib/content.ts` |
| Diagramas de cada caso | `lib/diagrams.ts` |
| Orden de los perfiles y las secciones | `lib/chapters.ts` y `app/[lang]/page.tsx` |
| Colores y animaciones | `app/globals.css` |
| Foto e imágenes de proyectos | `public/` |

Cada texto lleva los dos idiomas juntos, primero español y luego inglés: `t("Hola", "Hello")`. Cambia siempre ambos.

## Comprobar y publicar

```bash
pnpm exec tsc --noEmit
pnpm lint
pnpm build
```

`pnpm build` se detiene mientras queden datos de ejemplo o casos por confirmar, y muestra cuáles son. Es intencional: evita publicar información sin verificar.

Para probar la compilación antes de resolverlos:

```bash
# PowerShell
$env:ALLOW_SAMPLE_CONTENT="1"; pnpm build; Remove-Item Env:ALLOW_SAMPLE_CONTENT

# macOS o Linux
ALLOW_SAMPLE_CONTENT=1 pnpm build
```

No configures esa variable en Vercel.

Para llevarlo al repositorio actual, crea una rama nueva, elimina en ella las carpetas `app`, `lib` y `types` anteriores y copia el contenido de este proyecto. Así la versión actual queda guardada.
