// Comprobación de privacidad y consentimiento (no requiere Astro para el código fuente; revisa también dist/ si existe).
// Permite únicamente la etiqueta AdSense oficial indicada abajo; bloquea otras integraciones de publicidad.
// El tratamiento publicitario y las cookies exigen comprobación adicional con la CMP.
import fs from 'node:fs';
import path from 'node:path';
import { CONSENT } from '../src/data/consent.js';
import { LEGAL } from '../src/data/legal.js';

const root = path.resolve(import.meta.dirname, '..');
const problems = [];
const bad = (m) => problems.push(m);
function walk(d) { return fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)])) : []; }
const rel = (f) => path.relative(root, f);
const ADS_URL = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9242108088602528';
const allowAdsenseScript = (filename, text) => {
  if (filename !== 'src/layouts/BaseLayout.astro' && !filename.startsWith('dist/')) return false;
  return text.includes(ADS_URL);
};

// 1. Estado de la CMP: inactiva y coherente
if (CONSENT.enabled) bad('consent.js: la CMP está activada; revisa docs/CMP-GOOGLE-TCF.md antes de publicar');
if (!CONSENT.enabled && (CONSENT.scriptUrl || CONSENT.provider)) bad('consent.js: scriptUrl/provider deben ser null mientras enabled sea false');
if (CONSENT.enabled && !/^https:\/\//.test(CONSENT.scriptUrl ?? '')) bad('consent.js: una CMP activada necesita una scriptUrl https');

// 2. Código fuente: nada de cookies, almacenamiento ni servicios de terceros
const FORBIDDEN = [
  [/document\.cookie/, 'document.cookie'],
  [/\b(localStorage|sessionStorage|indexedDB)\b/, 'almacenamiento del navegador'],
  [/\bnavigator\.sendBeacon\b|\bfetch\s*\(|XMLHttpRequest/, 'petición de red desde el navegador'],
  [/googlesyndication|adsbygoogle|doubleclick|googletagmanager|google-analytics|gtag\s*\(|\bfbq\s*\(|facebook\.net|hotjar|clarity\.ms|plausible\.io|matomo/i, 'servicio de publicidad o analítica'],
  [/fonts\.googleapis|fonts\.gstatic|cdnjs\.|unpkg\.com|jsdelivr/i, 'recurso externo (fuentes/CDN)'],
];
const srcFiles = [...walk(path.join(root, 'src')), ...walk(path.join(root, 'public'))].filter((f) => /\.(astro|js|ts|css|html|svg)$/.test(f));
for (const f of srcFiles) {
  const text = fs.readFileSync(f, 'utf8');
  // Los textos legales mencionan localStorage/sessionStorage para explicar que NO se usan: se admiten solo en fragmentos HTML.
  if (/\.html$/.test(f)) continue;
  // El código de AdSense solo existe en el componente protegido por el interruptor CMP;
  // el HTML compilado en el estado predeterminado debe seguir libre de publicidad.
  const conditionalAds = rel(f) === 'src/components/ConsentSlot.astro';
  const officialAds = allowAdsenseScript(rel(f), text);
  for (const [re, label] of FORBIDDEN) if (re.test(text) && !((conditionalAds || officialAds) && label === 'servicio de publicidad o analítica')) bad(`${rel(f)}: contiene ${label}`);
  for (const m of text.matchAll(/<(?:script|link|img|iframe)\b[^>]*\b(?:src|href)=["'](https?:)?\/\/[^"']+["']/gi)) {
    if (/rel=["']canonical|rel=["']alternate/.test(m[0])) continue;
    if (!(officialAds && m[0].includes(ADS_URL))) bad(`${rel(f)}: recurso externo cargado: ${m[0].slice(0, 80)}`);
  }
}

// 3. dist/ (si se ha compilado): ningún script/estilo/imagen externo ni referencia a servicios de terceros
const dist = path.join(root, 'dist');
let htmlCount = 0;
for (const f of walk(dist).filter((f) => /\.(html|js|css)$/.test(f))) {
  htmlCount += f.endsWith('.html') ? 1 : 0;
  const text = fs.readFileSync(f, 'utf8');
  if (process.env.SITE_INDEXABLE === 'false' && text.includes(ADS_URL)) bad(`${rel(f)}: la demo no debe cargar AdSense`);
  for (const [re, label] of FORBIDDEN.slice(0, 1).concat(FORBIDDEN.slice(3))) if (re.test(text) && !(allowAdsenseScript(rel(f), text) && label === 'servicio de publicidad o analítica')) bad(`${rel(f)}: contiene ${label}`);
  if (/\.html$/.test(f)) for (const m of text.matchAll(/<(?:script|link|img|iframe)\b[^>]*\b(?:src|href)=["'](https?:)?\/\/[^"']+["']/gi)) {
    if (/rel=["'](canonical|alternate)/.test(m[0])) continue;
    if (!(allowAdsenseScript(rel(f), text) && m[0].includes(ADS_URL))) bad(`${rel(f)}: recurso externo cargado: ${m[0].slice(0, 80)}`);
  }
}

// 4. Datos legales: estado coherente
if (LEGAL.status === 'final' && !LEGAL.email.verified) bad('legal.js: no se puede marcar como "final" con el correo sin verificar');
if (!LEGAL.email.verified && !/^[^@\s]+@calculanegocio\.com$/.test(LEGAL.email.address)) bad('legal.js: dirección de correo inesperada');

console.log(problems.length ? 'PROBLEMAS:\n - ' + problems.join('\n - ') : `OK · controles estáticos de privacidad (se admite etiqueta oficial AdSense; CMP aún pendiente)${htmlCount ? ` (dist/: ${htmlCount} páginas revisadas)` : ' (dist/ no compilado: solo código fuente)'}`);
process.exit(problems.length ? 1 : 0);
