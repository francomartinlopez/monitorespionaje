// Genera una página estática por país (p/<id>.html) y sitemap.xml.
// Sirven para que buscadores y redes sociales vean título, resumen e imagen de cada ficha;
// quien las abre en un navegador pasa enseguida a la ficha interactiva (#p-<id>).
// Uso: node scripts/paginas.js          → escribe los archivos
//      node scripts/paginas.js --check  → sale con código 1 si alguna página está desactualizada
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, ".."), BASE = "https://francomartinlopez.github.io/monitorespionaje/";
const ctx = {}; ctx.window = ctx; vm.createContext(ctx);
const load = f => vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, { filename: f });
["data/meta.js", "data/paises.js"].forEach(load);
fs.readdirSync(path.join(root, "data/paises")).filter(f => f.endsWith(".js")).sort().forEach(f => load("data/paises/" + f));
const { PAISES, FICHAS } = ctx;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const strip = s => String(s).replace(/<[^>]+>/g, "");
const cut = (s, n) => { s = strip(s); if (s.length <= n) return s; const t = s.slice(0, n); return t.slice(0, t.lastIndexOf(" ")) + "…"; };

const out = {};
PAISES.forEach(p => {
  const f = FICHAS[p.id]; if (!f) return;
  const sum = (Array.isArray(f.summary) ? f.summary : [f.summary]).map(strip);
  const desc = cut(sum[0], 200), url = `${BASE}p/${p.id}.html`, title = `${p.name}: servicios de inteligencia · Monitor de Espionaje`;
  const ag = p.agencies.map(a => `<li>${esc(a.name)} (${esc(a.code)})</li>`).join("\n");
  out[`p/${p.id}.html`] = `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Monitor de Espionaje">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${BASE}img/og.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="../img/favicon.svg" type="image/svg+xml">
<script>location.replace("../#p-${p.id}");</script>
<style>body{background:#040605;color:#cfe0d6;font:16px/1.6 Georgia,serif;max-width:720px;margin:40px auto;padding:0 20px}a{color:#5fe08f}</style>
</head>
<body>
<p><a href="../#p-${p.id}">Abrir la ficha interactiva de ${esc(p.name)}</a></p>
<h1>${esc(p.name)}: servicios de inteligencia</h1>
<p>Ficha al ${esc(f.updated)}.</p>
${sum.map(x => `<p>${esc(x)}</p>`).join("\n")}
<h2>Organismos</h2>
<ul>
${ag}
</ul>
<p><a href="../">Monitor de Espionaje</a></p>
</body>
</html>
`;
});
out["sitemap.xml"] = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
<url><loc>${BASE}</loc></url>
${PAISES.filter(p => FICHAS[p.id]).map(p => `<url><loc>${BASE}p/${p.id}.html</loc><lastmod>${FICHAS[p.id].updated}</lastmod></url>`).join("\n")}
</urlset>
`;
out["robots.txt"] = `User-agent: *\nAllow: /\nSitemap: ${BASE}sitemap.xml\n`;


// ---------- datos-informe.json: archivo de datos para la web de informes de Plexum ----------
// Formato acordado en "Datos que cada web publica" v1.3. Novedades de los últimos 90 días con impacto en empresas:
// hechos marcados con el campo `empresas` en cualquier ficha y todos los casos de `infra` de las fichas.
{
  const SITE = BASE, corte = String(ctx.MONITOR_META.updated).slice(0, 10);
  const desde = (() => { const t = new Date(corte); t.setDate(t.getDate() - 90); return t.toISOString().slice(0, 10); })();
  const ES = Object.fromEntries(PAISES.map(p => [p.map, p.name]));
  const PROV = ["Buenos Aires", "CABA", "Catamarca", "Chaco", "Chubut", "Córdoba", "Corrientes", "Entre Ríos", "Formosa", "Jujuy", "La Pampa", "La Rioja", "Mendoza", "Misiones", "Neuquén", "Río Negro", "Salta", "San Juan", "San Luis", "Santa Cruz", "Santa Fe", "Santiago del Estero", "Tierra del Fuego", "Tucumán"];
  const RUB = { energia: ["Energía"], telecom: ["Comercio y servicios"], puertos: ["Agro", "Comercio y servicios"], espacio: ["Comercio y servicios"], datos: ["Comercio y servicios"] };
  const EXP = { puertos: ["Exporta"] };
  const slug = s => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);
  const iso = d => /^\d{4}-\d{2}-\d{2}$/.test(d) ? d : /^\d{4}-\d{2}$/.test(d) ? d + "-01" : null;
  const corto = (t, n = 60) => { const w = String(t).split(/\s+/); return w.length <= n ? t : w.slice(0, n).join(" ") + "…"; };
  const alcance = (c, prov) => c === "Argentina" || !c
    ? { nivel: prov ? "provincia" : "nacional", provincia: prov || "", localidad: "", pais: "Argentina" }
    : { nivel: "país", provincia: "", localidad: "", pais: ES[c] || c };
  const nov = [], vistos = new Set();
  const add = (o) => { if (!o.fecha_dato || o.fecha_dato < desde || o.fecha_dato > corte) return; const k = o.fecha_dato + "|" + o.titulo; if (vistos.has(k)) return; vistos.add(k); nov.push(o); };
  PAISES.forEach(p => { const f = FICHAS[p.id]; if (!f) return;
    ["events", "cases", "leaks", "fondos", "locales"].forEach(sec => (f[sec] || []).forEach((x, i) => { if (!x.empresas) return; const E = x.empresas;
      if (E.provincia && !PROV.includes(E.provincia)) throw new Error(`${p.id} ${sec}[${i}] empresas.provincia "${E.provincia}" no está en la lista`);
      add({ id: `${iso(x.d)}-${p.id}-${slug(x.h)}`, fecha_dato: iso(x.d), titulo: x.h, resumen: corto(E.resumen || x.x), tipo: E.tipo || "otro", eje: "Política nacional",
        alcance: alcance(x.c || (sec === "locales" ? p.map : x.c), E.provincia), rubros: E.rubros || [], subrubros: E.subrubros || [], exposicion: E.exposicion || [],
        fuente_original: x.st || "", url_fuente: x.u || "", url: sec === "events" ? `${SITE}#p-${p.id}/mapa` : `${SITE}#p-${p.id}/${{ cases: "casos", leaks: "filtraciones", fondos: "dinero", locales: "locales" }[sec]}/${i}` }); }));
    (f.infra || []).forEach((x, i) => { const E = x.empresas || {};
      add({ id: `${iso(x.d)}-${p.id}-${slug(x.h)}`, fecha_dato: iso(x.d), titulo: x.h, resumen: corto(E.resumen || x.x), tipo: E.tipo || (/licitaci/i.test(x.h + x.x) ? "licitación" : "otro"), eje: "Política nacional",
        alcance: alcance(p.map, E.provincia), rubros: E.rubros || RUB[x.k] || [], subrubros: E.subrubros || [], exposicion: E.exposicion || EXP[x.k] || [],
        fuente_original: x.st || "", url_fuente: x.u || "", url: `${SITE}#p-${p.id}/infra/${i}` }); });
  });
  nov.sort((a, b) => b.fecha_dato.localeCompare(a.fecha_dato));
  const cuerpo = { web: "Monitor Espionaje", version: "1.3", generado: "", indicadores: [], novedades: nov, agenda: [], faltantes: [] };
  const fp = path.join(root, "datos-informe.json");
  const viejo = fs.existsSync(fp) ? JSON.parse(fs.readFileSync(fp, "utf8")) : null;
  const igual = viejo && JSON.stringify({ ...viejo, generado: "" }) === JSON.stringify(cuerpo);
  if (igual) out["datos-informe.json"] = fs.readFileSync(fp, "utf8");
  else {
    const ahora = new Date(Date.now() - 3 * 3600e3).toISOString().slice(0, 19) + "-03:00";
    out["datos-informe.json"] = JSON.stringify({ ...cuerpo, generado: ahora }, null, 2) + "\n";
  }
}

const check = process.argv.includes("--check"); let stale = [];
fs.mkdirSync(path.join(root, "p"), { recursive: true });
Object.entries(out).forEach(([f, s]) => {
  const fp = path.join(root, f), old = fs.existsSync(fp) ? fs.readFileSync(fp, "utf8") : null;
  if (old === s) return;
  if (check) stale.push(f); else fs.writeFileSync(fp, s);
});
if (check) { if (stale.length) { console.log("Páginas desactualizadas (correr node scripts/paginas.js): " + stale.join(", ")); process.exit(1); } console.log("Páginas al día"); }
else console.log(Object.keys(out).length + " archivos al día");
