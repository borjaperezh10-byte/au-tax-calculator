---
name: auincometax-seo-content
description: Planificar, redactar y programar guías, tablas y calculadoras nuevas para auincometax.com (impuesto sobre la renta en Australia). Úsala en la investigación semanal de los lunes, al crear o actualizar una guía o herramienta del sitio, y al publicar las piezas programadas de la semana.
---

# auincometax.com: contenido SEO semanal

Esta skill define cómo se investiga, se redacta, se revisa y se publica el contenido de
auincometax.com. Tiene tres modos:

- **Modo lunes (planificar y redactar):** investigación semanal, elección de 2 a 4 piezas,
  redacción completa y un PR por pieza con su fecha de publicación.
- **Modo publicación (martes a sábado):** fusionar en `main` solo las piezas del día que
  Borja ha aprobado.
- **Modo manual:** cuando Borja pide una guía o mejora concreta, aplica las mismas reglas
  de los apartados 3 a 7.

El sitio es una app Next.js 16 (App Router) desplegada en Vercel. Cada push a `main` se
publica en producción. Lee `AGENTS.md` antes de tocar código: esta versión de Next.js tiene
cambios respecto a lo que conoces, y su documentación está en `node_modules/next/dist/docs/`.

---

## 1. Principios que no se negocian

1. **Precisión antes que volumen.** Ninguna cifra, umbral, fecha o tipo impositivo se publica
   sin haberlo comprobado ese mismo día en una fuente oficial. Si no se puede verificar,
   la pieza no sale; se apunta como pendiente en el registro semanal.
2. **Año fiscal vigente.** El año fiscal australiano va del 1 de julio al 30 de junio. Indica
   siempre el año al que se refiere cada cifra («2026-27»). Si una cifra cambia el 1 de julio,
   o hay un cambio anunciado pero aún no legislado, dilo de forma explícita.
3. **Valor real, no relleno.** Cada pieza responde a una pregunta concreta que alguien busca
   y aporta algo que la página de la ATO no da: ejemplos resueltos con números, tablas
   comparativas, árboles de decisión, casos de working holiday makers o una herramienta.
4. **No es asesoramiento fiscal.** Borja no es agente fiscal registrado (Tax Practitioners
   Board). El contenido es información general: nunca «te hacemos o revisamos la
   declaración», nunca recomendaciones personalizadas y nunca «experto fiscal».
5. **Producción intocable.** Nunca hagas push directo a `main`. Todo va en rama y PR, con
   build, lint y tests en verde. Solo se fusiona en el modo publicación, con la etiqueta
   `ok-borja`.

---

## 2. Fuentes, por orden de prioridad

1. **ATO:** `ato.gov.au` (tipos, tablas de retención o «schedules», Medicare, HELP, super,
   residencia, WHM, plazos de declaración, cambios del año). Toma nota de la fecha «Last
   updated» o «Published» de cada página.
2. **Legislación y Gobierno australiano:** `legislation.gov.au`, `budget.gov.au`,
   `treasury.gov.au`, `aph.gov.au` (proyectos de ley y su estado).
3. **Organismos relacionados:** `immi.homeaffairs.gov.au` (visados 417/462, días de
   specified work), `fairwork.gov.au` (salarios mínimos, awards), `servicesaustralia.gov.au`,
   `studyassist.gov.au` (HELP), `moneysmart.gov.au` (ASIC), `tpb.gov.au`.
4. **Solo para descubrir temas, nunca como fuente de una cifra:** Google Search Console del
   sitio (panel `/admin/indexing`), Google Trends AU, «People also ask», Reddit
   (r/AusFinance, r/WorkingHolidayAustralia), foros de backpackers y prensa económica
   australiana.

Regla: toda cifra publicada tiene que poder rastrearse hasta una fuente de los niveles 1 a 3,
enlazada en la propia pieza con la fecha en que se comprobó.

---

## 3. Investigación semanal (modo lunes)

1. **Novedades oficiales de los últimos 7 a 10 días:** «What's new» de la ATO, cambios en
   tablas de retención, anuncios de presupuesto o MYEFO, leyes aprobadas, cambios de visados
   WHM, umbrales HELP, cifras de super (Payday Super y garantía), plazos próximos
   (31 de octubre, trimestres de BAS y 30 de junio).
2. **Inventario del repositorio:** lista `app/guides/*`, las herramientas (`app/*` con
   calculadoras y `components/*Calculator*`, `*Checker*` y `*Tracker*`), `app/guides/page.tsx`,
   `app/sitemap.ts` y `app/changelog/page.tsx`. Detecta:
   - páginas con cifras que la novedad deja desactualizadas (prioridad máxima: corregir
     antes que crear);
   - huecos temáticos y preguntas sin página propia;
   - canibalización, es decir, dos páginas que responderían a la misma búsqueda. En ese
     caso se amplía la existente en lugar de crear otra.
3. **Demanda:** cruza los temas con las búsquedas reales (Search Console, «People also ask»
   y foros). Prioriza la intención con fecha (cosas que pasan esta semana o este mes).
4. **Selección:** entre 2 y 4 piezas por semana. Lo normal es una actualización y entre una y
   tres piezas nuevas (guía, tabla o herramienta). Vale más una pieza excelente que cuatro
   flojas. Si una semana no hay nada que aporte valor, se publican menos piezas y se explica
   el motivo en el registro.

---

## 4. Formato de una guía nueva

Copia la estructura de una guía reciente, por ejemplo `app/guides/tax-on-a-bonus/page.tsx`.
Usa siempre `GuideArticle` y sus piezas: `GuideSection`, `B`, `Ext`, `In`, `Callout` y
`SimpleTable` de `@/components/GuideArticle`.

- **Ruta:** `app/guides/<slug>/page.tsx`. El slug va en inglés, en kebab-case, describe la
  búsqueda y no lleva año (por ejemplo `tax-on-a-bonus`), para que la URL sirva para varios
  años.
- **Idioma:** inglés australiano (en-AU): «lodge», «super», «payslip», «tax return»; símbolo
  `$` (AUD) y fechas «1 July 2026».
- **Constantes al principio:** `PATH`, `TITLE` (de 50 a 65 caracteres, con «(2026-27)» si
  depende del año) y `DESC` (de 140 a 160 caracteres, con la respuesta directa). Las URLs de
  la ATO van en constantes propias.
- **`metadata`:** `title`, `description`, `alternates.canonical`, `openGraph` (con
  `type: 'article'`) y `authors` (Borja Pérez, `/about`), igual que en las guías existentes.
- **Props de `GuideArticle`:**
  - `quick`: la respuesta directa en 2 a 4 frases, citable por buscadores e IA.
  - `keyFacts`: entre 4 y 6 hechos verificables.
  - `source`: la fuente oficial principal, con su fecha de publicación.
  - `faqs`: entre 4 y 6 preguntas reales; las respuestas son autosuficientes y llevan cifras.
  - `related`: entre 4 y 6 enlaces internos, siempre con la calculadora (`/`) o la
    herramienta relevante.
  - `updated`: mes y año («December 2026»).
  - `disclaimer`: incluye las fuentes con «checked <fecha>», el enlace a `/methodology` si hay
    cálculos, «It is not tax advice» y el enlace a `/tax-disclaimer`.
- **Cuerpo:** entre 4 y 8 `GuideSection`, con al menos un ejemplo resuelto o una tabla con
  números del año vigente. Escribe frases cortas y párrafos de 2 a 4 frases. No uses relleno
  introductorio («In this article we will…»).
- **Extensión orientativa:** entre 1.000 y 2.000 palabras útiles. No alargues por alargar.

### Archivos que se tocan con cada guía nueva (convención actual del repo)

1. `app/guides/<slug>/page.tsx`: la guía.
2. `app/guides/page.tsx`: entrada en el grupo adecuado (`The basics`, `Your pay`,
   `Tax time` o `Working holiday makers`), con `href`, `title` y `blurb`.
3. `app/sitemap.ts`: entrada con `lastModified: new Date('<fecha de publicación>T00:00:00Z')`,
   `changeFrequency: 'monthly'` y `priority: 0.8`.
4. `app/changelog/page.tsx`: entrada nueva arriba (o línea añadida si ya existe una entrada
   con la misma fecha), con fecha en formato «8 December 2026» y versión incrementada
   (2.10 → 2.11).
5. Enlace interno desde 1 o 2 guías relacionadas, con el mismo estilo de botón que usan.
6. Opcional: `lib/featured-guide.ts`, si es la guía más fuerte de la semana; `lib/nav.ts`,
   solo si merece estar en el menú.

**Fechas:** la fecha que va en `sitemap.ts`, en `changelog` y en `featured-guide.published`
es la **fecha de publicación programada**, no la fecha en que se redacta.

### Herramientas, calculadoras y tablas

- La lógica va en `lib/` como funciones puras y tipadas, y el componente cliente en
  `components/` (como `HecsHelpCalculator.tsx` o `SixMonthChecker.tsx`). La página va en
  `app/<ruta>/page.tsx`.
- Reutiliza `lib/tax.ts` para cualquier cálculo de impuestos. No dupliques tipos ni umbrales:
  si falta una cifra, añádela en `lib/tax.ts` con un comentario de su fuente.
- Añade tests en `tests/` para la lógica nueva, con casos comprobados a mano contra un
  ejemplo oficial de la ATO cuando exista.
- Una herramienta siempre va acompañada de un texto explicativo con método, supuestos,
  límites y fuentes (que no sea una página «solo widget»).

### Actualizar una página existente

- Cambia solo lo necesario, actualiza `updated` y la fecha «checked» del disclaimer, y añade
  la línea correspondiente en el changelog. Si la URL ya está en `sitemap.ts` con su propia
  fecha, actualiza su `lastModified`.
- Si cambia una cifra que está en `lib/tax.ts`, cambia también los tests y verifica la
  calculadora.

---

## 5. Reglas de precisión numérica

1. Cada cifra va con su año fiscal y su fuente. No mezcles años en una misma tabla salvo que
   sea una comparación etiquetada.
2. Calcula los ejemplos con `lib/tax.ts` (o con un script que lo importe), nunca a mano. Deja
   en el PR el script o los comandos y la salida.
3. Redondea como la ATO: los dólares enteros en tablas de resultados, los porcentajes con el
   mismo número de decimales que la fuente y los umbrales exactos («$18,200», no «about
   $18k»).
4. Explica los supuestos debajo de cada tabla: residente o no, año completo, seguro privado,
   deuda HELP y tax-free threshold.
5. Distingue siempre la retención (lo que retiene el empleador) del impuesto final (lo que se
   liquida en la declaración).
6. Si la ATO y otra fuente oficial no coinciden, usa la ATO y menciona la discrepancia. Si
   algo no está confirmado (por ejemplo, un cambio anunciado pero no legislado), escribe
   «announced, not yet law» y no lo apliques a los cálculos.
7. Antes del PR, relee cada número de la pieza contra su fuente y márcalo en la checklist del
   PR.

---

## 6. Checklist anti «low value content» (AdSense y calidad)

Una pieza solo se programa si cumple todo esto:

- [ ] Responde a una intención de búsqueda concreta que no cubre ya otra página del sitio.
- [ ] Aporta algo propio: ejemplo resuelto, tabla calculada, comparación, herramienta o caso
      de WHM. No es una paráfrasis de la ATO.
- [ ] La respuesta directa (`quick`) aparece arriba. Nada de introducciones vacías.
- [ ] Todas las cifras están verificadas hoy, con fuente oficial enlazada y fecha «checked».
- [ ] Tiene descargo de información general y enlace a `/tax-disclaimer`.
- [ ] Autoría visible (Borja Pérez, `/about`) y fecha `updated` correcta.
- [ ] No es una página plantilla que solo cambia cifras: el sitio ya retiró 17 páginas de
      salario por eso; no repetir el patrón.
- [ ] Sin texto generado de relleno, sin repeticiones y sin listas de palabras clave. La
      densidad de palabras clave es natural.
- [ ] Entre 4 y 6 enlaces internos útiles, y la página nueva enlazada desde al menos una
      página existente (que no quede huérfana).
- [ ] Ni anuncios ni bloques de anuncios añadidos a mano: AdSense se carga en el layout, tras
      el consentimiento.
- [ ] Sin promesas («avoid ATO fines», «maximise your refund guaranteed»), sin consejo
      personalizado y sin «tax expert».
- [ ] El producto de pago (Leaving Australia Money Kit), como máximo un enlace contextual y
      solo si encaja con el tema.
- [ ] `npm run lint`, `npm test` y `npm run build` pasan.

---

## 7. E-E-A-T

- **Experiencia:** cuando encaje, incluye casos de WHM y de quien llega o se va de
  Australia, que es el nicho del sitio.
- **Pericia:** usa el método de la ATO paso a paso y cita la tabla o «schedule» concreta.
- **Autoridad:** enlaza fuentes oficiales y cita nombres exactos de páginas y documentos.
- **Confianza:** fechas de revisión, descargo, `/methodology` y changelog público. Si se
  corrige un error, el changelog lo dice.

---

## 8. Calendario y publicación escalonada

### Convención de ramas y PRs (un PR por pieza)

- **Rama:** `contenido/AAAA-MM-DD-<slug>`, donde la fecha es la de publicación prevista.
- **Título del PR:** `[Publicar AAAA-MM-DD] <tipo>: <título>`, donde el tipo es
  `Guía nueva`, `Actualización`, `Herramienta` o `Tabla`.
- **Etiquetas:** `publicar-AAAA-MM-DD`, más `contenido-semanal`. Crea las etiquetas si no
  existen.
- **Cuerpo del PR:**
  - qué es y para qué búsqueda;
  - fuentes oficiales consultadas, con fecha;
  - tabla «cifra → fuente»;
  - comandos o script de los ejemplos y su salida;
  - checklist del apartado 6 marcada;
  - enlace a la preview de Vercel.
- **Reparto:** de martes a sábado, como máximo una pieza por día. Primero va lo urgente
  (correcciones de cifras o novedades con fecha), después las guías nuevas y al final las
  herramientas, que necesitan más revisión.
- Cada PR parte de `main` y solo contiene su pieza. Los archivos compartidos
  (`app/guides/page.tsx`, `sitemap.ts`, `changelog`) pueden dar conflicto entre PRs: se
  resuelven el día de publicación (modo publicación), no antes.

### Registro editorial

- `editorial/semanas/AAAA-Www.md` (semana ISO): investigación de la semana (novedades con
  enlace y fecha), piezas elegidas y descartadas con el motivo, y calendario con día, pieza,
  rama, PR y estado.
- `editorial/registro.md`: una línea por pieza publicada (fecha, URL, PR y tipo), la más
  reciente arriba. La línea se añade **dentro del propio PR de la pieza** justo antes de
  fusionarlo, así el registro llega a `main` junto con la pieza.
- El archivo de la semana se sube en un PR propio (rama `editorial/AAAA-Www`, etiqueta
  `contenido-semanal`). El modo publicación lo fusiona junto con la primera pieza aprobada
  de la semana; solo contiene Markdown fuera de `app/`, así que no cambia nada visible en la
  web. Si no se aprueba ninguna pieza, se queda abierto como constancia.

### Modo publicación (cada día, de martes a sábado)

1. Busca los PRs abiertos con la etiqueta `publicar-<hoy>`.
2. Para cada uno:
   - **Sin la etiqueta `ok-borja`:** no lo fusiones. Apúntalo como «pendiente de OK» y
     déjalo para el día siguiente.
   - **Con `ok-borja`:**
     1. Actualiza la rama con `main` y resuelve los conflictos de listas (guías, sitemap y
        changelog) conservando las dos entradas.
     2. Pon las fechas de la pieza en la de hoy si se ha retrasado.
     3. Ejecuta `npm ci`, `npm run lint`, `npm test` y `npm run build`.
     4. Espera a que el estado «Vercel» del commit esté en `success`.
     5. Fusiona con squash.
     6. Comprueba que la URL responde con 200 en `https://www.auincometax.com/<ruta>` y que
        aparece en `/sitemap.xml`.
   - **Si algo falla:** no fusiones, deja un comentario en el PR con el error y pásalo al
     día siguiente.
   Antes de fusionar cada pieza, añade su línea a `editorial/registro.md` en la propia rama.
3. Si hay un PR `editorial/AAAA-Www` abierto de esta semana, actualiza el estado del
   calendario en él (publicado o pendiente) y fusiónalo después de la primera pieza.
4. Deja anotado para la rutina diaria qué guías nuevas hay que difundir en X y Pinterest y
   cuáles hay que pedir indexar en Search Console.

---

## 9. Lo que nunca se toca

- `.env*`, `app/api/admin/*`, `app/admin/*`, `lib/admin-auth.ts`, `lib/gsc.ts`,
  `components/ConsentBanner.tsx`, `public/ads.txt`, `app/layout.tsx` (scripts, AdSense y
  verificación), `next.config.ts` (redirecciones), `package.json` y `package-lock.json`
  (dependencias), `app/privacy-policy`, `app/terms-of-use` y `app/tax-disclaimer`.
- Si una pieza necesita cambiar alguno de ellos, no lo hagas: propónlo en el registro
  semanal para que Borja decida.
- No borres ni redirijas páginas existentes sin el OK explícito de Borja.

---

## 10. Informe final de cada ejecución

Termina con un resumen breve, en español y en viñetas, para Borja:

- **Lunes:**
  - las novedades relevantes;
  - las piezas programadas con día, título y enlace al PR;
  - las piezas descartadas y el motivo;
  - lo que necesita su OK: añadir la etiqueta `ok-borja` a cada PR que apruebe.
- **Publicación:**
  - lo publicado, con su URL;
  - lo pendiente de OK;
  - cualquier fallo.
