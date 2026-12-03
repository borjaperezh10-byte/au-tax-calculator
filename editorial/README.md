# Calendario editorial de auincometax.com

Esta carpeta no se publica en la web (Next.js solo sirve `app/` y `public/`). Sirve para dejar
constancia de qué se investiga, qué se programa y qué se publica cada semana.

- `semanas/AAAA-Www.md`: plan de cada semana ISO (investigación, piezas elegidas y
  descartadas, calendario y estado de cada PR).
- `registro.md`: historial de piezas publicadas, la más reciente arriba.
- `prompts/`: los prompts de las dos tareas programadas.

Las reglas completas están en `.claude/skills/auincometax-seo-content/SKILL.md`.

## Flujo de la semana

1. **Lunes:** la tarea «Contenido semanal» investiga, redacta y abre un PR por pieza con la
   etiqueta `publicar-AAAA-MM-DD`.
2. **Borja revisa cada PR** (con su preview de Vercel) y añade la etiqueta `ok-borja` a los
   que aprueba. Sin esa etiqueta no se publica nada.
3. **De martes a sábado:** la tarea «Publicación diaria» fusiona en `main` solo los PRs del día
   que tienen `ok-borja` y el build en verde. Vercel despliega automáticamente.
