// Comprueba en el build las reglas medibles de la skill (apartado 6).
// Uso, después de `npm run build`:
//   node .claude/skills/auincometax-seo-content/comprobar.mjs /guides/<slug> [AAAA-MM-DD]
// La fecha es la de publicación. Sale con código 1 si alguna regla falla.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';

const MIN_WORDS = 800;
const MIN_INBOUND = 4;
const CTA_WORDS = 200;
const TOOLS = [
  '/', '/88-days-calculator', '/fortnightly-tax-table', '/hecs-help-repayment', '/hourly-to-salary-calculator',
  '/payday-super-calculator', '/tax-cuts-calculator', '/weekly-tax-table', '/working-holiday-maker',
];
const APP = '.next/server/app';

const [path, date] = process.argv.slice(2);
if (!path?.startsWith('/')) {
  console.error('Uso: comprobar.mjs /ruta [AAAA-MM-DD]');
  process.exit(2);
}
if (!existsSync(join(APP, `${path}.html`))) {
  console.error(`No existe ${path} en el build. Ejecuta antes npm run build.`);
  process.exit(2);
}

// El HTML de <main> sin scripts, estilos ni comentarios.
const main = file => {
  const html = readFileSync(file, 'utf8').replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->/g, '');
  const start = html.search(/<main[\s>]/);
  return start < 0 ? '' : html.slice(start, html.lastIndexOf('</main>'));
};
const words = html => (html.replace(/<[^>]+>/g, ' ').replace(/&[#\w]+;/g, ' ').match(/[\p{L}\p{N}$][^\s]*/gu) ?? []).length;
const hrefs = html => [...html.matchAll(/<a\b[^>]*?href="([^"]*)"/g)].map(m => ({ to: m[1].split(/[?#]/)[0] || '#', at: m.index }));
const pages = dir => readdirSync(dir, { withFileTypes: true }).flatMap(e =>
  e.isDirectory() ? pages(join(dir, e.name)) : e.name.endsWith('.html') ? [join(dir, e.name)] : []);

const results = [];
const check = (ok, text) => results.push(`${ok ? 'OK   ' : 'FALLA'} ${text}`) && ok;
let pass = true;

// 1. Enlaces entrantes dentro de <main>: el menú y el pie no cuentan.
const skip = new Set([path, '/guides', '/changelog']);
const inbound = pages(APP)
  .map(f => ({ f, url: '/' + relative(APP, f).replace(/\.html$/, '').replace(/^index$/, '') }))
  .filter(({ f, url }) => !skip.has(url) && !/^\/(_|admin|embed)/.test(url) && hrefs(main(f)).some(h => h.to === path))
  .map(p => p.url);
pass = check(inbound.length >= MIN_INBOUND, `enlaces entrantes: ${inbound.length} (mínimo ${MIN_INBOUND}) ${inbound.join(' ')}`) && pass;

// 2. Fecha del sitemap.
const lastmod = readFileSync('app/sitemap.ts', 'utf8').match(new RegExp(`path: '${path}', updated: '([\\d-]+)'`))?.[1];
pass = check(lastmod && (!date || lastmod === date), `sitemap: ${lastmod ?? 'no está'}${date ? ` (esperada ${date})` : ''}`) && pass;

// 3. Texto explicativo: sin tablas, formularios, menús ni «Related reading».
const html = main(join(APP, `${path}.html`));
const prose = words(html
  .replace(/<h2[^>]*>Related reading<\/h2>[\s\S]*$/, '')
  .replace(/<(table|form|nav|aside|select|button|label)\b[\s\S]*?<\/\1>/g, ' '));
pass = check(prose >= MIN_WORDS, `texto sin tablas: ${prose} palabras (mínimo ${MIN_WORDS})`) && pass;

// 4. En las guías, la calculadora se enlaza en las primeras 200 palabras tras el H1.
if (path.startsWith('/guides/')) {
  const body = html.slice(html.indexOf('</h1>'));
  const cta = hrefs(body).find(h => TOOLS.includes(h.to));
  const at = cta ? words(body.slice(0, cta.at)) : Infinity;
  pass = check(at <= CTA_WORDS, cta ? `calculadora ${cta.to} tras ${at} palabras (máximo ${CTA_WORDS})` : 'sin enlace a una calculadora') && pass;
}

console.log(`${path}\n${results.join('\n')}`);
process.exit(pass ? 0 : 1);
