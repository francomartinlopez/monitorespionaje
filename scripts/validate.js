// Validador del Monitor de Espionaje.
// Uso: node scripts/validate.js            → controla los datos
//      node scripts/validate.js --browser  → además abre todas las páginas en Chromium (requiere playwright de Python)
// Sale con código 1 si hay errores. Los avisos no bloquean.
// Microestados: el mapa 1:110M no tiene resolución para comprobar coordenadas.
const TINY = new Set(["Vatican", "Monaco", "San Marino", "Liechtenstein", "Andorra", "Malta", "Singapore", "Bahrain"]);
const fs = require("fs"), path = require("path"), vm = require("vm"), { execFileSync } = require("child_process");
const root = path.join(__dirname, "..");
const ctx = {}; ctx.window = ctx; vm.createContext(ctx);
const load = f => vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, { filename: f });
["vendor/d3-array.min.js", "vendor/d3-geo.min.js", "vendor/topojson-client.min.js", "data/world.js", "data/meta.js", "data/nombres.js", "data/paises.js", "data/relaciones.js", "data/explorar.js"].forEach(load);
fs.readdirSync(path.join(root, "data/paises")).filter(f => f.endsWith(".js")).forEach(f => load("data/paises/" + f));

const errors = [], warns = [];
const err = (w, m) => errors.push(`✗ ${w}: ${m}`), warn = (w, m) => warns.push(`! ${w}: ${m}`);
const { PAISES, FICHAS, EV_TYPES, RUBROS, WORLD, d3, topojson } = ctx;
const feats = topojson.feature(WORLD, WORLD.objects.countries).features;
const names = new Set(feats.map(f => f.properties.name));
const byName = Object.fromEntries(feats.map(f => [f.properties.name, f]));
const ids = new Set(PAISES.map(p => p.id));
const isDate = s => /^\d{4}(-\d{2}(-\d{2})?)?$/.test(String(s));
const isUrl = s => /^https?:\/\//.test(String(s));

// países
PAISES.forEach(p => {
  if (!names.has(p.map)) err(p.id, `nombre de mapa desconocido "${p.map}"`);
  const codes = p.agencies.map(a => a.code);
  if (new Set(codes).size !== codes.length) err(p.id, "códigos de organismo repetidos");
  if (!p.agencies.some(a => a.g === "k")) warn(p.id, "sin organismo de coordinación");
  if (!FICHAS[p.id]) err(p.id, "falta data/paises/" + p.id + ".js");
});

// fichas
const needed = ["updated", "summary", "keyFacts", "power", "priorities", "focos", "bodies", "civil", "law", "rights", "events", "timeline", "cases", "companies", "struggles", "sources"];
let real = 0;
Object.entries(FICHAS).forEach(([id, f]) => {
  const p = PAISES.find(x => x.id === id), w = "ficha " + id;
  if (!p) return err(w, "no está en data/paises.js");
  needed.forEach(k => { if (f[k] == null) err(w, "falta " + k); });
  if (!f.sample) real++;
  if (!isDate(f.updated)) err(w, "updated inválido");
  RUBROS.forEach(r => { const v = f.power?.[r.k]; if (!(v >= 1 && v <= 5)) err(w, `power.${r.k} fuera de 1–5`); });
  if (!f.sample && !f.powerWhy) err(w, "ficha real sin powerWhy");
  p.agencies.forEach(a => { if (!f.bodies?.[a.code]) err(w, `falta bodies["${a.code}"]`); });
  Object.keys(f.bodies || {}).forEach(k => { if (!p.agencies.some(a => a.code === k)) warn(w, `bodies["${k}"] no corresponde a ningún organismo`); });
  (f.rights || []).forEach((r, i) => { if (!["amplia", "recorta"].includes(r.dir)) err(w, `rights[${i}].dir inválido`); if (!r.h) err(w, `rights[${i}] sin título`); });
  (f.events || []).forEach((e, i) => {
    if (!isDate(e.d)) err(w, `events[${i}] fecha inválida "${e.d}"`);
    if (!EV_TYPES[e.t]) err(w, `events[${i}] tipo inválido "${e.t}"`);
    if (!e.nomap && !(Math.abs(e.lat) <= 90 && Math.abs(e.lon) <= 180)) err(w, `events[${i}] coordenadas inválidas`);
    if (!f.sample && !isUrl(e.u)) err(w, `events[${i}] sin fuente (u)`);
    if (e.op && !["asesinato", "intento", "secuestro", "atentado"].includes(e.op)) err(w, `events[${i}] op inválido "${e.op}"`);
    if (e.por && !ids.has(e.por)) err(w, `events[${i}] por: id desconocido "${e.por}"`);
    if (!f.sample && e.c && byName[e.c] && !e.nomap && !e.disputed && !TINY.has(e.c) && !d3.geoContains(byName[e.c], [e.lon, e.lat])) warn(w, `events[${i}] "${e.h}": las coordenadas no caen en ${e.c}`);
  });
  for (let i = 1; i < (f.events || []).length; i++) if (f.events[i].d < f.events[i - 1].d) warn(w, `events no están en orden de fecha (${f.events[i].d})`);
  (f.cases || []).forEach((c, i) => {
    if (![1, 2, 3, 4].includes(c.ev)) err(w, `cases[${i}].ev inválido`);
    if (!c.who) err(w, `cases[${i}] sin "who" (quién lo afirma)`);
    if (c.ev > 1 && !c.missing && c.ev < 4) warn(w, `cases[${i}] sin "missing"`);
    if (c.ev === 4 && !c.debunk) err(w, `cases[${i}] conspirativo sin "debunk"`);
    if (!f.sample && !isUrl(c.u)) err(w, `cases[${i}] sin fuente (u)`);
  });
  if (!f.sample && !(f.failures || []).length) warn(w, "ficha real sin fallas ni falsas banderas");
  if (!f.sample) (ctx.MODUS || []).forEach(m => { if (!f.modus?.[m.k]) warn(w, `modus.${m.k} vacío (cómo operan)`); });
  if (!f.sample && !(f.insiders || []).length) warn(w, "ficha real sin denunciantes, topos ni desertores");
  (f.insiders || []).forEach((x, i) => {
    if (!["denunciante", "topo", "desertor"].includes(x.k)) err(w, `insiders[${i}].k inválido`);
    if (!["sale", "entra"].includes(x.dir)) err(w, `insiders[${i}].dir inválido (sale|entra)`);
    if (![1, 2, 3, 4].includes(x.ev)) err(w, `insiders[${i}].ev inválido`);
    if (!x.d || !x.h || !x.x || !x.who) err(w, `insiders[${i}] incompleto (d, h, x, who)`);
    if (!f.sample && !isUrl(x.u)) err(w, `insiders[${i}] sin fuente (u)`);
  });
  if (!f.sample && !f.practicas) warn(w, "ficha real sin \"practicas\" (qué hacen y a quién espían)");
  if (f.practicas) (ctx.PRACTICAS || []).forEach(m => { const v = f.practicas[m.k];
    if (!v) { warn(w, `practicas.${m.k} vacío`); return; }
    if (![0, 1, 2, 3, 4].includes(v.ev)) err(w, `practicas.${m.k}.ev inválido (0 a 4)`);
    if (!v.x) err(w, `practicas.${m.k} sin texto (x)`);
    if (!f.sample && v.ev > 0 && !isUrl(v.u)) err(w, `practicas.${m.k} sin fuente (u)`);
  });
  if (!f.sample) (ctx.DINERO || []).forEach(m => { if (!f.dinero?.[m.k]) warn(w, `dinero.${m.k} vacío (dinero y coberturas)`); });
  if (!f.sample && !(f.fondos || []).length) warn(w, "ficha real sin casos de dinero y coberturas");
  (f.fondos || []).forEach((x, i) => {
    if (!["presupuesto", "fachada", "banco", "crimen", "cobertura", "desvio"].includes(x.k)) err(w, `fondos[${i}].k inválido`);
    if (!["autor", "blanco"].includes(x.rol)) err(w, `fondos[${i}].rol inválido (autor|blanco)`);
    if (![1, 2, 3, 4].includes(x.ev)) err(w, `fondos[${i}].ev inválido`);
    if (!x.d || !x.h || !x.x || !x.who) err(w, `fondos[${i}] incompleto (d, h, x, who)`);
    if (!f.sample && !isUrl(x.u)) err(w, `fondos[${i}] sin fuente (u)`);
  });
  if (!f.sample && !(f.leaks || []).length) warn(w, "ficha real sin filtraciones ni desinformación");
  (f.leaks || []).forEach((x, i) => {
    if (!["filtracion", "accidental", "robo", "ocultamiento", "desinfo"].includes(x.k)) err(w, `leaks[${i}].k inválido`);
    if (!["autor", "blanco"].includes(x.rol)) err(w, `leaks[${i}].rol inválido (autor|blanco)`);
    if (![1, 2, 3, 4].includes(x.ev)) err(w, `leaks[${i}].ev inválido`);
    if (!x.d || !x.h || !x.x || !x.who) err(w, `leaks[${i}] incompleto (d, h, x, who)`);
    if (x.k === "ocultamiento" && !x.aquien) err(w, `leaks[${i}] ocultamiento sin "aquien"`);
    if (!f.sample && !isUrl(x.u)) err(w, `leaks[${i}] sin fuente (u)`);
  });
  if (!f.sample && (!f.cuentas || ![1, 2, 3].includes(f.cuentas.n) || !f.cuentas.x)) err(w, "falta \"cuentas\" {n: 1 a 3, x}");
  (f.doctrina || []).forEach((d, i) => { if (!d.h || !d.x) err(w, `doctrina[${i}] incompleta`); });
  if (!f.sample && !Array.isArray(f.proxies)) warn(w, "ficha real sin \"proxies\" (puede ser una lista vacía)");
  (f.proxies || []).forEach((x, i) => {
    ["id", "s", "n", "d", "x", "who", "st"].forEach(k => { if (!x[k]) err(w, `proxies[${i}] sin ${k}`); });
    if (!ctx.PROXY_TIPOS?.[x.k]) err(w, `proxies[${i}].k inválido`);
    if (!ctx.PROXY_ROLES?.[x.rol]) err(w, `proxies[${i}].rol inválido`);
    if (![1, 2, 3, 4].includes(x.ev)) err(w, `proxies[${i}].ev inválido`);
    if (typeof x.hoy !== "boolean") err(w, `proxies[${i}].hoy debe ser true o false`);
    if (!isUrl(x.u)) err(w, `proxies[${i}] sin fuente (u)`);
  });
  (f.failures || []).forEach((x, i) => {
    if (!["acierto", "falla", "omision", "falsa"].includes(x.k)) err(w, `failures[${i}].k inválido`);
    if (![1, 2, 3, 4].includes(x.ev)) err(w, `failures[${i}].ev inválido`);
    if (![1, 2, 3].includes(x.w)) err(w, `failures[${i}].w inválido (1–3)`);
    if (!x.why) err(w, `failures[${i}] sin "why" (por qué está o no en duda)`);
    if (!x.who) err(w, `failures[${i}] sin "who"`);
    if (!f.sample && !isUrl(x.u)) err(w, `failures[${i}] sin fuente (u)`);
  });
  Object.entries(f.interest || {}).forEach(([n, l]) => { if (!names.has(n)) err(w, `interest: país desconocido "${n}"`); if (![1, 2, 3].includes(l)) err(w, `interest["${n}"] fuera de 1–3`); });
  if (!f.sample) {
    const txt = JSON.stringify(f);
    if (/Texto de prueba|de prueba|\[DATO\]|\[LEY\]/.test(txt)) err(w, "ficha real con restos de contenido de prueba");
    (f.sources || []).forEach((s, i) => { if (!isUrl(s.u)) err(w, `sources[${i}] sin URL`); });
  }
});

// relaciones y explorar
ctx.RELACIONES.forEach((r, i) => { if (!ids.has(r.a) || !ids.has(r.b)) err("relaciones", `[${i}] id desconocido ${r.a}/${r.b}`); if (!ctx.REL_TYPES[r.t]) err("relaciones", `[${i}] tipo ${r.t}`); });
const seen = new Set(); ctx.RELACIONES.forEach(r => { const k = [r.a, r.b].sort().join("-"); if (seen.has(k)) warn("relaciones", "par repetido " + k); seen.add(k); });
ctx.ALIANZAS.forEach(a => a.members.forEach(n => { if (!names.has(n)) err("alianzas " + a.id, `país desconocido "${n}"`); }));
if (ctx.PODER) { PAISES.forEach(p => { const v = ctx.PODER.paises[p.id]; if (!v) err("poder", `falta ${p.id}`); else { if (![1, 2, 3, 4].includes(v.n)) err("poder", `${p.id} nivel inválido`); if (!v.x) err("poder", `${p.id} sin explicación`); (v.dep || []).forEach(d => { if (!ctx.PODER.paises[d]) err("poder", `${p.id} depende de desconocido ${d}`); }); } }); } else err("poder", "falta window.PODER");
if (ctx.BLOQUES) { const bid = new Set(ctx.BLOQUES.defs.map(b => b.id)), vis = new Set();
  ctx.BLOQUES.paises.forEach(([n, b, g]) => { if (!names.has(n)) err("bloques", `país desconocido "${n}"`); if (!bid.has(b)) err("bloques", `bloque desconocido "${b}" (${n})`); if (!ctx.BLOQUES.grados[g]) err("bloques", `grado desconocido "${g}" (${n})`); if (vis.has(n)) warn("bloques", `país repetido "${n}"`); vis.add(n); });
  PAISES.forEach(p => { if (!vis.has(p.map)) warn("bloques", `país del monitor sin bloque: ${p.id}`); });
} else err("bloques", "falta window.BLOQUES");
ctx.INFRA.forEach(x => { if (!ctx.INFRA_TYPES[x.t]) err("infra " + x.n, "tipo inválido"); });
ctx.EXPULSIONES.forEach((e, i) => { if (!ids.has(e.a) || !ids.has(e.b)) err("expulsiones", `[${i}] id desconocido`); });
const orgIds = new Set(ctx.ORGS_RED.map(o => o.id));
ctx.PERSONAS.forEach(p => [...p.w, ...p.s].forEach(o => { if (!orgIds.has(o)) err("personas " + p.n, `organismo desconocido "${o}"`); }));
// sin datos de prueba y con fuente
const noSample = (lbl, arr) => arr.forEach((x, i) => { if (x.sample) err(lbl, `[${i}] marcado como de prueba`); if (!isUrl(x.u)) err(lbl, `[${i}] sin fuente (u)`); });
noSample("relaciones", ctx.RELACIONES); noSample("software espía", ctx.SPYWARE.flows); noSample("expulsiones", ctx.EXPULSIONES); noSample("archivo", ctx.ARCHIVO.docs); noSample("alertas", ctx.ALERTS);
ctx.INFRA.forEach((x, i) => { if (x.sample) err("infra", `[${i}] marcado como de prueba`); });
ctx.RELACIONES.forEach((r, i) => { if (!r.x) err("relaciones", `[${i}] sin explicación (x)`); });
ctx.SPYWARE.flows.forEach((f, i) => { if (!names.has(f.c)) err("software espía", `[${i}] país desconocido "${f.c}"`); if (![1, 2, 3, 4].includes(f.ev)) err("software espía", `[${i}] ev inválido`); });
(ctx.JEFES || []).forEach((j, i) => { if (!["gobierno", "cargo", "sombra"].includes(j.k)) err("jefes", `[${i}] tipo inválido`); if (!isDate(j.d)) err("jefes", `[${i}] fecha inválida`); if (!j.n || !j.de || !j.a || !j.x) err("jefes", `[${i}] faltan campos`); if (!isUrl(j.u)) err("jefes", `[${i}] sin fuente`); if (j.c && !ids.has(j.c)) err("jefes", `[${i}] id desconocido`); if (!j.c && !j.pais) err("jefes", `[${i}] sin país`); });
ctx.EXPULSIONES.forEach((e, i) => { if (!["expulsion", "canje"].includes(e.k)) err("expulsiones", `[${i}] tipo inválido`); if (!isDate(e.d)) err("expulsiones", `[${i}] fecha inválida`); });
if (![4, 8, 12].includes(ctx.ALERTS.length)) err("alertas", `tiene que haber 4, 8 o 12 alertas (hay ${ctx.ALERTS.length})`);
const upd = Date.parse(ctx.MONITOR_META.updated); ctx.ALERTS.forEach((a, i) => { const age = (upd - Date.parse(a.date)) / 864e5; if (a.level > 0 && age > 14) warn("alertas", `[${i}] "${a.title}" tiene ${Math.round(age)} días: pasala a nivel 0 o reemplazala`); });
ctx.ALERTS.forEach((a, i) => { if (!ids.has(a.target)) err("alertas", `[${i}] target desconocido`); if (!isDate(a.date)) err("alertas", `[${i}] fecha inválida`); if (![0, 1, 2, 3, 4, 5].includes(a.level)) err("alertas", `[${i}] nivel inválido`); });

const corteMax = (() => { const t = new Date(String(ctx.MONITOR_META.updated).slice(0, 10)); t.setDate(t.getDate() + 7); return t.toISOString().slice(0, 10); })();
// secciones opcionales: hechos en el país (locales) y empresas e infraestructura (infra)
Object.entries(FICHAS).forEach(([id, f]) => {
  [["locales", ctx.LOCAL_AREAS, ctx.LOCAL_ROLES], ["infra", ctx.INFRA_SECTORES, ctx.INFRA_ROLES]].forEach(([k, K, R]) => {
    if (f[k] === undefined) return;
    if (!Array.isArray(f[k])) return err("ficha " + id, `${k} debe ser una lista`);
    f[k].forEach((x, i) => {
      const w = `${k}[${i}]`;
      ["d", "h", "x", "who", "u", "st"].forEach(c => { if (!x[c]) err("ficha " + id, `${w} sin ${c}`); });
      if (!K[x.k]) err("ficha " + id, `${w} k desconocido "${x.k}"`);
      if (!R[x.rol]) err("ficha " + id, `${w} rol desconocido "${x.rol}"`);
      if (![1, 2, 3, 4].includes(x.ev)) err("ficha " + id, `${w} ev fuera de 1-4`);
      if (x.u && !isUrl(x.u)) err("ficha " + id, `${w} URL mal formada`);
      if (k === "infra" && !(x.quien === "local" || x.quien === "sin atribuir" || ctx.PAISES.some(p => p.id === x.quien))) err("ficha " + id, `${w} quien debe ser un id de país, "local" o "sin atribuir"`);
      if (x.d && /^\d{4}-\d{2}-\d{2}$/.test(x.d) && x.d > corteMax) err("ficha " + id, `${w} fecha futura ${x.d}`);
    });
  });
});

// controles generales (revisión del 2026-11-20)
{
  const corte = String(ctx.MONITOR_META.updated).slice(0, 10), LISTS = ["events", "cases", "failures", "insiders", "leaks", "fondos", "rights", "timeline"];
  const mas = (d, n) => { const t = new Date(corte); t.setDate(t.getDate() + n); return t.toISOString().slice(0, 10); };
  // URLs bien formadas y fechas que no pasen la fecha de corte (con una semana de margen)
  Object.entries(FICHAS).forEach(([id, f]) => {
    LISTS.forEach(k => (f[k] || []).forEach((x, i) => {
      if (x.u && !isUrl(x.u)) err("ficha " + id, `${k}[${i}] URL mal formada "${x.u}"`);
      if (x.d && isDate(x.d) && String(x.d).length === 10 && x.d > mas(corte, 7)) err("ficha " + id, `${k}[${i}] fecha futura ${x.d}`);
    }));
    ["events", "cases", "failures", "insiders", "leaks"].forEach(k => {
      const seen = new Set();
      (f[k] || []).forEach((x, i) => { const key = (x.d || "") + "|" + x.h; if (seen.has(key)) warn("ficha " + id, `${k}[${i}] repetido "${x.h}"`); seen.add(key); });
    });
    Object.entries(f.practicas || {}).forEach(([k, v]) => { if (v.u && !isUrl(v.u)) err("ficha " + id, `practicas.${k} URL mal formada`); });
  });
  // pares de relaciones repetidos
  const pares = new Set();
  (ctx.RELACIONES || []).forEach((r, i) => { const a = Array.isArray(r) ? r : [r.a, r.b], k = [a[0], a[1]].sort().join("-"); if (pares.has(k)) err("relaciones", `[${i}] par repetido ${k}`); pares.add(k); });
  // páginas estáticas por país al día
  try { execFileSync("node", [path.join(__dirname, "paginas.js"), "--check"], { encoding: "utf8" }); }
  catch (e) { err("páginas", "p/*.html o sitemap.xml desactualizados: correr node scripts/paginas.js"); }
}

// navegador
if (process.argv.includes("--browser")) {
  try {
    const out = execFileSync("python3", ["-I", path.join(__dirname, "browser_check.py"), root, ...PAISES.map(p => "p-" + p.id)], { encoding: "utf8" });
    out.trim().split("\n").filter(Boolean).forEach(l => l.startsWith("ERROR") ? errors.push("✗ navegador: " + l.slice(6)) : null);
  } catch (e) { errors.push("✗ navegador: no se pudo correr la prueba (" + e.message.split("\n")[0] + ")"); }
}

warns.forEach(m => console.log(m));
errors.forEach(m => console.log(m));
console.log(`\n${Object.keys(FICHAS).length} fichas (${real} reales) · ${errors.length} errores · ${warns.length} avisos`);
process.exit(errors.length ? 1 : 0);
