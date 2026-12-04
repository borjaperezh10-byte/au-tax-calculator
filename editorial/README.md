# Calendario editorial de auincometax.com

Esta carpeta no se publica en la web (Next.js solo sirve `app/` y `public/`). Sirve para dejar
constancia de qué se investiga, qué se publica y qué se difunde.

- `semanas/AAAA-Www.md`: plan de cada semana ISO (investigación, piezas elegidas y
  descartadas, calendario y estado de cada PR).
- `registro.md`: historial de piezas publicadas y su difusión en X y Pinterest, la más
  reciente arriba.
- `prompts/`: los prompts de las tres tareas programadas.

Las reglas completas están en `.claude/skills/auincometax-seo-content/SKILL.md`.

## Flujo de la semana (autónomo, sin aprobación manual)

1. **Lunes:** «Contenido semanal» investiga, redacta y abre un PR por pieza con la etiqueta
   `publicar-AAAA-MM-DD`.
2. **De martes a sábado:** «Publicación diaria» fusiona en `main` las piezas del día que pasan
   lint, tests, build y Vercel. Vercel despliega automáticamente.
3. **Cada día:** «Difusión en redes» promociona en X y Pinterest (a través de Buffer) las piezas
   con difusión «pendiente» en `registro.md`.
