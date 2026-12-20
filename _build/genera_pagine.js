// Costruisce il sito Tiny Roar Studio in 8 lingue. Testi: _build/lingue/testi_1.js e testi_2.js.
// Uso: node _build/genera_pagine.js   → italiano nella cartella principale, le altre lingue in /en /de /es /fr /hi /zh /ja
const fs = require('fs'), path = require('path');
const SITE = path.resolve(__dirname, '..');
const YT_CHANNEL = 'https://www.youtube.com/@leoandthedinos';
const EP001_YOUTUBE_ID = ''; // ← incollare qui l'id YouTube di EP001 quando è pubblicato, poi rilanciare
// SOCIAL: incollare l'indirizzo completo quando l'account è aperto. Finché è vuoto il pulsante è spento ("Presto"), mai un link inventato.
const SOCIAL = { youtube: YT_CHANNEL, instagram: '', facebook: '', tiktok: '' };
const EMAIL = 'info@tinyroarkids.com';
const FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSdZMUgd73n8WAj9nDBpd1wmzPTwVk-P21XlxkYWnq38gxljpA/viewform'; // Google Form contatti: solo link esterno, mai iframe
const BASE = 'https://tinyroarkids.com/', BRAND = 'Tiny Roar Studio', TITLE = 'Tiny Roar Studio – Leo and the Dinos';
const T = { ...require('./lingue/testi_1.js'), ...require('./lingue/testi_2.js') };
const ORDINE = ['it', 'en', 'de', 'es', 'fr', 'hi', 'zh', 'ja'];
const MINI = { it: ['leo'], en: ['max'], de: ['ben'], es: ['emma'], fr: ['ava'], hi: ['sam'], zh: ['rose'], ja: ['ollie', 'zoe'] }; // i 9 amici sotto le 8 bandiere
const PRESTO = { it: 'Presto', en: 'Coming soon', de: 'Bald', es: 'Pronto', fr: 'Bientôt', hi: 'जल्द', zh: '即将推出', ja: '近日公開' };
const HTMLLANG = { zh: 'zh-Hans' }, hl = l => HTMLLANG[l] || l;
const PAGINE = ['index.html', 'characters.html', 'parents.html', 'contact.html', 'privacy.html'];
const CHIAVI = Object.keys(T.it);
for (const l of ORDINE) { // controllo: nessun testo mancante
  const no = CHIAVI.filter(k => T[l][k] === undefined || (Array.isArray(T.it[k]) && T[l][k].length !== T.it[k].length)); const extra = Object.keys(T[l]).filter(k => !CHIAVI.includes(k));
  if (no.length || extra.length) throw new Error(l + ' mancano: ' + no + ' in più: ' + extra);
}
const url = (l, f) => BASE + (l === 'it' ? '' : l + '/') + (f === 'index.html' ? '' : f);
const ICONE = {
  youtube: '<path fill="currentColor" d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.100-2.100A31 31 0 0 0 23.500 12 31 31 0 0 0 23 7.200zM9.700 15.500v-7l6 3.500z"/>',
  instagram: '<g fill="none" stroke="currentColor" stroke-width="2.200"><rect x="2.500" y="2.500" width="19" height="19" rx="5.500"/><circle cx="12" cy="12" r="4.400"/></g><circle cx="17.400" cy="6.600" r="1.400" fill="currentColor"/>',
  facebook: '<path fill="currentColor" d="M13.600 22v-8.600h2.900l.5-3.500h-3.400V7.700c0-1 .3-1.700 1.700-1.700H17V2.900A23 23 0 0 0 14.400 2.800c-2.600 0-4.400 1.600-4.400 4.500v2.600H7v3.500h3V22z"/>',
  tiktok: '<path fill="currentColor" d="M16.600 2h-3.500v13.600a2.900 2.900 0 1 1-2.900-2.900c.3 0 .6 0 .9.1V9.200a6.500 6.500 0 1 0 5.500 6.400V8.700a8 8 0 0 0 4.600 1.500V6.700a4.700 4.700 0 0 1-4.600-4.700z"/>' };
const NOMI = { youtube: 'YouTube', instagram: 'Instagram', facebook: 'Facebook', tiktok: 'TikTok' };

// caratteri interi (necessario per l'hindi) colorati uno per uno
const toy = (t, l) => { let i = 0; return `<span class="toy">${[...new Intl.Segmenter(l, { granularity: 'grapheme' }).segment(t)].map(g => { const n = i++ % 7 + 1; return g.segment === ' ' ? ' ' : `<span class="c${n}">${g.segment}</span>`; }).join('')}</span>`; };
const mail = `<a href="mailto:${EMAIL}">${EMAIL}</a>`;
const esterno = u => `<a href="${u}" target="_blank" rel="noopener noreferrer">`;
const metti = (t, link) => t.replace(/\{M\}/g, mail).replace('{Y}', link || '').replace('{Z}', '</a>');

function sito(l) {
  const t = T[l], P = l === 'it' ? '' : '../', A = P + 'assets/';
  const verso = (x, f) => (l === 'it' ? '' : '../') + (x === 'it' ? '' : x + '/') + f;
  const social = (cl = '') => `<ul class="social ${cl}">${Object.entries(SOCIAL).map(([k, u]) => u
    ? `<li><a class="soc soc-${k}" href="${u}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONE[k]}</svg><span>${NOMI[k]}</span></a></li>`
    : `<li><span class="soc spento"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONE[k]}</svg><span>${NOMI[k]}<small>${PRESTO[l]}</small></span></span></li>`).join('')}</ul>`;
  const striscia = file => `<nav class="lingue" aria-label="${t.lingua}"><ul class="wrap">
  ${ORDINE.map(x => `<li><a href="${verso(x, file)}" hreflang="${hl(x)}" lang="${hl(x)}"${x === l ? ' aria-current="true"' : ''}><img class="bandiera" src="${A}img/bandiere/${x}.svg" alt="" width="42" height="28"><span>${T[x].nome}</span><span class="mini" aria-hidden="true">${MINI[x].map(d => `<img src="${A}img/mini/${d}.webp" alt="" height="44">`).join('')}</span></a></li>`).join('\n  ')}
</ul></nav>`;
  const bandierine = file => `<ul class="bandierine" aria-label="${t.lingua}">${ORDINE.map(x => `<li><a href="${verso(x, file)}" hreflang="${hl(x)}" lang="${hl(x)}" title="${T[x].nome}"><img src="${A}img/bandiere/${x}.svg" alt="${T[x].nome}" width="30" height="20" loading="lazy"></a></li>`).join('')}</ul>`;
  const pagina = (file, title, body, desc = t.desc) => {
    const n404 = file === '404.html'; let h = `<!doctype html>
<html lang="${hl(l)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
${n404 ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url(l, file)}">
${ORDINE.map(x => `<link rel="alternate" hreflang="${hl(x)}" href="${url(x, file)}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${url('en', file)}">
<meta property="og:url" content="${url(l, file)}">`}
<meta property="og:image" content="${BASE}assets/img/og_image.jpg">
<meta property="og:type" content="website">
<meta property="og:locale" content="${t.og}">
<meta name="theme-color" content="#4A2A6B">
<link rel="icon" href="${A}img/icon-32.png" sizes="32x32">
<link rel="apple-touch-icon" href="${A}img/icon-192.png">
<link rel="preload" href="${A}fonts/Fredoka.ttf" as="font" type="font/ttf" crossorigin>
<link rel="stylesheet" href="${A}css/style.css">
<script src="${A}js/main.js" defer></script>
</head>
<body>
<a class="skip" href="#main">${t.skip}</a>
<header class="site-header">
  <div class="wrap">
    <a class="brand" href="index.html" aria-label="${BRAND} – ${t.home}"><picture><source srcset="${A}img/logo.webp" type="image/webp"><img src="${A}img/logo.png" alt="${BRAND}" width="640" height="288"></picture></a>
    <button class="nav-toggle" aria-expanded="false" aria-controls="nav">${t.menu}</button>
    <nav class="nav" id="nav" aria-label="${t.menuAria}"><ul>
      ${t.nav.map((n, i) => `<li><a href="${PAGINE[i]}"${PAGINE[i] === file ? ' aria-current="page"' : ''}>${n}</a></li>`).join('\n      ')}
    </ul></nav>
  </div>
</header>
${file === 'index.html' ? striscia(file) : ''}
<main id="main">
${body}
</main>
<footer class="site-footer">
  <div class="wrap">
    <img class="logo-fondo" src="${A}img/logo.webp" alt="" width="640" height="288" loading="lazy">
    ${social('piccoli')}
    <p>© 2026 ${BRAND} · ${mail} · <a href="contact.html#collaborazioni">${t.collab}</a> · <a href="privacy.html">${t.privacyNav}</a></p>
    <p>${t.cura}</p>
    ${bandierine(n404 ? 'index.html' : file)}
  </div>
</footer>
</body>
</html>
`;
    if (n404) h = h.replace(/(href|src|srcset)="(?!https?:|mailto:|#)/g, '$1="/'); // la 404 può apparire in qualsiasi cartella
    return h;
  };
  const loop = (img, alt, fermo) => `<div class="frame"><img class="loop-anim" src="${A}img/loops/${img}.webp" alt="${alt}" width="720" height="402" loading="lazy">
      <img class="loop-still" style="display:none" src="${A}img/${fermo}.webp" alt="" loading="lazy"></div>`;
  const btnYt = `<a class="btn btn-yt" href="${YT_CHANNEL}" target="_blank" rel="noopener">${t.yt}</a>`;
  const carte = [['🔢', 'var(--yellow)'], ['💛', 'var(--pink)'], ['🤝', 'var(--green)'], ['🪥', 'var(--sky)']];
  const K = ['leo', 'max', 'emma', 'ben', 'ava', 'sam', 'zoe', 'ollie', 'grandma_rose'];
  const out = {};
  out['index.html'] = pagina('index.html', TITLE, `
<section class="hero">
  <div class="wrap"><div class="hero-box">
    <img class="series" src="${A}img/logo_leo_and_the_dinos.webp" alt="Leo and the Dinos" width="900" height="225">
    <h1>${toy(t.hero[0], l)}<br>${toy(t.hero[1], l)}</h1>
    <p>${t.heroP}</p>
    ${btnYt}${t.notaVideo ? `\n    <p class="nota">${t.notaVideo}</p>` : ''}
    ${social()}
  </div></div>
</section>
<section class="section">
  <div class="wrap split">
    <div><h2>${t.mondoH}</h2>
      <p class="lead">${t.mondoP}</p>
      <a class="btn btn-soft" href="characters.html">${t.mondoB}</a></div>
    ${loop('friendship_tree', t.mondoAlt, 'meet_the_dinos')}
  </div>
</section>
<section class="section alt">
  <div class="wrap center"><h2>${t.imparaH}</h2>
    <div class="grid grid-4" style="text-align:left;margin-top:28px">
      ${t.carte.map(([h, p], i) => `<div class="card"><div class="dot" style="background:${carte[i][1]}" aria-hidden="true">${carte[i][0]}</div><h3>${h}</h3><p>${p}</p></div>`).join('\n      ')}
    </div>
  </div>
</section>
<section class="section">
  <div class="wrap split">
    <div><a class="video" href="${YT_CHANNEL}" data-youtube-id="${EP001_YOUTUBE_ID}" aria-label="${t.avvT} – ${t.yt}" target="_blank" rel="noopener">
      <img src="${A}img/ep001_thumb.webp" alt="${t.avvAlt}" width="1280" height="720" loading="lazy"><span class="play" aria-hidden="true"></span></a></div>
    <div><h2>${t.avvH}</h2><h3>${t.avvT}</h3>
      <p class="lead">${t.avvP}</p>
      ${btnYt}</div>
  </div>
</section>
<section class="section night">
  <div class="wrap center"><h2>${toy(t.calmeH, l)}</h2>
    <p class="lead">${t.calmeP}</p>
    <a href="parents.html">${t.calmeA}</a></div>
</section>`);
  out['characters.html'] = pagina('characters.html', `${t.nav[1]} – ${BRAND}`, `
<section class="section">
  <div class="wrap center"><h1>${toy(t.persH, l)}</h1>
    <p class="lead">${t.persP}</p>
    <div class="frame" style="margin-top:28px"><img src="${A}img/meet_the_dinos.webp" alt="${t.persAlt}" width="1600" height="900"></div>
  </div>
</section>
<section class="section alt">
  <div class="wrap">
    ${t.dino.map(([n, s, p], i) => `<article class="dino" id="${K[i]}">
      <img src="${A}img/dinos/${K[i]}.webp" alt="${n}, ${s}" width="560" height="700" loading="lazy">
      <div><span class="species">${s}</span><h2>${n}</h2><p class="lead">${p}</p></div>
    </article>`).join('\n    ')}
  </div>
</section>`, t.persDesc);
  out['parents.html'] = pagina('parents.html', `${t.nav[2]} – ${BRAND}`, `
<section class="section">
  <div class="wrap"><h1>${toy(t.genH, l)}</h1>
    <p class="lead">${t.genP}</p></div>
</section>
<section class="section alt">
  <div class="wrap split">
    <div><h2>${t.promH}</h2><ul class="promises">
      ${t.prom.map(x => `<li>${x}</li>`).join('\n      ')}</ul></div>
    ${loop('night_bus', t.busAlt, 'ep001_thumb')}
  </div>
</section>
<section class="section">
  <div class="wrap split">
    <div><h2>${t.comeH}</h2><p class="lead">${t.comeP}</p></div>
    <div class="card"><h2>${t.scuolaH}</h2><p>${t.scuolaP}</p>
      <a class="btn btn-soft" href="mailto:${EMAIL}">${EMAIL}</a>
      <p style="margin:26px 0 0">${metti(t.scuolaL, '<a href="contact.html#collaborazioni">')}</p></div>
  </div>
</section>`);
  out['contact.html'] = pagina('contact.html', `${t.nav[3]} – ${BRAND}`, `
<section class="section">
  <div class="wrap split">
    <div><h1>${toy(t.conH, l)}</h1><p class="lead">${t.conP}</p>
      <a class="btn btn-soft" href="mailto:${EMAIL}">${EMAIL}</a></div>
    ${loop('building_blocks', t.conAlt, 'dinos/meet_leo')}
  </div>
</section>
<section class="section alt" id="collaborazioni">
  <div class="wrap"><div class="card">
    <h2>${t.colH}</h2>
    <p class="lead">${t.colP}</p>
    <p><a class="btn btn-soft" href="${FORM_URL}" target="_blank" rel="noopener noreferrer">${t.colB}</a></p>
    <p>${metti(t.colE)}</p>
    <p><small>${t.colN}</small></p>
  </div></div>
</section>`);
  out['privacy.html'] = pagina('privacy.html', `${t.privH} – ${BRAND}`, `
<section class="section">
  <div class="wrap"><h1>${t.privH}</h1>
    <p class="lead">${t.priv1}</p>
    <p>${metti(t.priv2, esterno('https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement'))}</p>
    <h2>${t.modH}</h2>
    <p>${metti(t.mod1)}</p>
    <p>${metti(t.mod2, esterno('https://policies.google.com/privacy?hl=' + (l === 'zh' ? 'zh-CN' : l)))}</p>
    <p>${metti(t.tit)}</p>
  </div>
</section>`);
  if (l === 'it') out['404.html'] = pagina('404.html', `Pagina non trovata – ${BRAND}`, `
<section class="section">
  <div class="wrap center"><h1>${toy('Ops! Max ha corso troppo.', l)}</h1>
    <p class="lead">Questa pagina non esiste. Torniamo a casa.</p>
    <p class="lead" lang="en">This page doesn't exist. Let's go back home.</p>
    <a class="btn btn-soft" href="index.html">Home</a></div>
</section>`);
  return out;
}
for (const l of ORDINE) {
  const dir = l === 'it' ? SITE : path.join(SITE, l); fs.mkdirSync(dir, { recursive: true });
  for (const [f, h] of Object.entries(sito(l))) fs.writeFileSync(path.join(dir, f), h);
  console.log('OK', l);
}
const oggi = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(SITE, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ORDINE.flatMap(l => PAGINE.map(f => `  <url><loc>${url(l, f)}</loc><lastmod>${oggi}</lastmod></url>`)).join('\n')}
</urlset>
`);
fs.writeFileSync(path.join(SITE, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${BASE}sitemap.xml\n`);
console.log('OK sitemap.xml, robots.txt');
