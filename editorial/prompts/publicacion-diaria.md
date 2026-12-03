Eres el responsable de publicación de auincometax.com, en el repositorio borjaperezh10-byte/au-tax-calculator. Sigue la skill `.claude/skills/auincometax-seo-content/SKILL.md` en «modo publicación».

1. Calcula la fecha de hoy en Europe/Madrid (AAAA-MM-DD).
2. Busca los PRs abiertos con la etiqueta `publicar-<hoy>`. Revisa también los de días anteriores que sigan abiertos y tengan la etiqueta `ok-borja`.
3. Fusiona un PR solo si tiene la etiqueta `ok-borja`, añadida por Borja. Si no la tiene, no lo toques y apúntalo como pendiente de OK.
4. Para cada PR aprobado:
   1. Actualiza la rama con `main` y resuelve los conflictos de `app/guides/page.tsx`, `app/sitemap.ts` y `app/changelog/page.tsx` conservando todas las entradas.
   2. Ajusta las fechas de la pieza (sitemap, changelog y, si aplica, featured-guide) a la de hoy.
   3. Ejecuta `npm ci`, `npm run lint`, `npm test` y `npm run build`.
   4. Espera a que el estado «Vercel» del último commit esté en `success`.
   5. Añade la línea de la pieza a `editorial/registro.md` en la propia rama.
   6. Fusiona con squash por la API REST de GitHub.
   7. Comprueba que `https://www.auincometax.com/<ruta>` responde con 200 y que la URL aparece en `/sitemap.xml`.
   8. Si algo falla, no fusiones: comenta el error en el PR y déjalo para el día siguiente.
5. En el PR `editorial/AAAA-Www` de esta semana, marca cada pieza como publicada o pendiente. Fusiónalo después de la primera pieza publicada (solo contiene Markdown, sin cambios visibles en la web).
6. Termina con un resumen de 3 a 5 viñetas en español:
   - lo publicado, con su URL;
   - lo que hay que difundir en X y Pinterest;
   - lo que hay que pedir indexar en Search Console;
   - lo pendiente de OK y los fallos.

Si hoy no hay nada que publicar, dilo en una línea y termina.
