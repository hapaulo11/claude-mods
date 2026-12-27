#!/usr/bin/env node
// Regarde une page comme un visiteur : captures écran par écran (ordinateur et téléphone)
// réunies en planches, puis mesure ce que l'œil rate.
// Usage : node regarder.cjs <adresse ou fichier.html> <dossier de sortie>
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const [cible, sortie = 'regard'] = process.argv.slice(2);
if (!cible) {
  console.error('Usage : node regarder.cjs <adresse ou fichier.html> <dossier>');
  process.exit(1);
}
const adresse = /^https?:/.test(cible) ? cible : 'file://' + path.resolve(cible);
const ECRANS = [
  { nom: 'ordinateur', width: 1440, height: 900, colonnes: 3, vignette: 660 },
  { nom: 'telephone', width: 390, height: 844, colonnes: 6, vignette: 330 },
  { nom: 'tablette', width: 820, height: 1180, accueilSeul: true },
  { nom: 'petit-portable', width: 1366, height: 700, accueilSeul: true },
];

// Exécuté dans la page.
function mesurer() {
  const visible = (e) => {
    const r = e.getBoundingClientRect();
    const s = getComputedStyle(e);
    return r.width > 1 && r.height > 1 && s.visibility !== 'hidden' && s.display !== 'none';
  };
  const extrait = (e) => e.textContent.trim().replace(/\s+/g, ' ').slice(0, 45);
  const textes = [...document.querySelectorAll('body *')].filter(
    (e) => visible(e) && [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()),
  );
  const alertes = [];
  const largeur = document.documentElement.clientWidth;

  if (document.documentElement.scrollWidth > largeur + 1) alertes.push('La page déborde sur le côté');

  const tailles = {};
  const polices = {};
  for (const e of textes) {
    // Copie décorative d'un ruban qui défile : elle dépasse exprès.
    const defile = e.closest('[aria-hidden="true"]');
    const s = getComputedStyle(e);
    const t = Math.round(parseFloat(s.fontSize));
    const n = e.textContent.trim().length;
    tailles[t] = (tailles[t] || 0) + 1;
    const p = s.fontFamily.split(',')[0].replace(/["']/g, '');
    polices[p] = (polices[p] || 0) + 1;
    const r = e.getBoundingClientRect();
    if (t < 13) alertes.push(`Texte trop petit (${t} px) : « ${extrait(e)} »`);
    if (!defile && r.right > largeur + 2 && getComputedStyle(e).position !== 'fixed')
      alertes.push(`Texte coupé à droite : « ${extrait(e)} »`);
    if (n > 140 && s.display !== 'inline') {
      const signes = r.width / (parseFloat(s.fontSize) * 0.48);
      if (signes > 85) alertes.push(`Ligne trop longue (environ ${Math.round(signes)} signes) : « ${extrait(e)} »`);
    }
    if (t >= 40 && parseFloat(s.lineHeight) / t > 1.25)
      alertes.push(`Grand titre trop aéré (interligne ${(parseFloat(s.lineHeight) / t).toFixed(2)}) : « ${extrait(e)} »`);
  }

  for (const i of document.querySelectorAll('img')) {
    if (!i.complete || !i.naturalWidth) {
      if (i.loading !== 'lazy' && i.getAttribute('src')) alertes.push(`Image absente : ${i.getAttribute('src')}`);
      continue;
    }
    // Taille avant rotation ou zoom : une image tournée a un cadre plus grand qu'elle.
    const r = { width: i.offsetWidth, height: i.offsetHeight };
    if (r.width && getComputedStyle(i).objectFit !== 'contain') {
      const zoom = Math.max(r.width / i.naturalWidth, r.height / i.naturalHeight);
      if (zoom > 1.1) alertes.push(`Photo agrandie ${zoom.toFixed(1)} fois, donc floue : ${i.getAttribute('src')}`);
      if (getComputedStyle(i).objectFit === 'fill') {
        const ecart = r.width / r.height / (i.naturalWidth / i.naturalHeight);
        if (ecart > 1.04 || ecart < 0.96) alertes.push(`Photo déformée : ${i.getAttribute('src')}`);
      }
    }
  }

  if (largeur < 500)
    for (const e of document.querySelectorAll('a,button,input,select,textarea')) {
      const r = e.getBoundingClientRect();
      if (visible(e) && getComputedStyle(e).display !== 'inline' && r.height < 40)
        alertes.push(`Zone à toucher trop petite (${Math.round(r.height)} px) : « ${extrait(e) || e.name || e.id} »`);
    }

  for (const e of document.querySelectorAll('h1,h2')) {
    if (!visible(e)) continue;
    e.scrollIntoView({ block: 'center', behavior: 'instant' });
    const zone = document.createRange();
    zone.selectNodeContents(e);
    const caches = [...zone.getClientRects()].some((l) =>
      [0.1, 0.35, 0.65, 0.9].some((px) =>
        [0.3, 0.5, 0.8].some((py) => {
          const x = l.left + l.width * px;
          const y = l.top + l.height * py;
          if (x < 0 || x > innerWidth || y < 0 || y > innerHeight) return false;
          const dessus = document.elementFromPoint(x, y);
          return dessus && !e.contains(dessus) && !dessus.contains(e);
        }),
      ),
    );
    if (caches) alertes.push(`Titre peut-être recouvert, à vérifier : « ${extrait(e)} »`);
  }

  const titres = [...document.querySelectorAll('h1,h2')].filter(visible).map((e) => ({
    texte: extrait(e),
    taille: Math.round(parseFloat(getComputedStyle(e).fontSize)),
    gauche: Math.round(e.getBoundingClientRect().left),
  }));
  return { alertes: [...new Set(alertes)], tailles, polices, titres, hauteur: document.documentElement.scrollHeight };
}

(async () => {
  fs.mkdirSync(sortie, { recursive: true });
  const nav = await chromium.launch();
  await Promise.all(
    ECRANS.map(async (ecran) => {
      const lignes = [];
      const dire = (...m) => lignes.push(m.join(' '));
      const page = await nav.newPage({ viewport: { width: ecran.width, height: ecran.height } });
      const recus = [];
      page.on('requestfinished', (q) =>
        recus.push(
          q
            .response()
            .then((r) => r.body())
            .then((c) => c.length)
            .catch(() => 0),
        ),
      );
      page.on('pageerror', (e) => dire('Erreur dans la page :', e.message));
      await page.goto(adresse, { waitUntil: 'load' });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(1500);

      // Captures prises au fil du défilement : une capture pleine page montre vides
      // les blocs qui apparaissent au défilement.
      const vues = [];
      const max = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < max && vues.length < (ecran.accueilSeul ? 1 : 24); y += ecran.height) {
        await page.evaluate((v) => window.scrollTo({ top: v, behavior: 'instant' }), y);
        await page.waitForTimeout(y ? 450 : 100);
        const f = path.join(sortie, `${ecran.nom}-${String(vues.length + 1).padStart(2, '0')}.jpg`);
        await page.screenshot({ path: f, type: 'jpeg', quality: 88 });
        vues.push(f);
      }
      const m = await page.evaluate(mesurer);
      const poids = (await Promise.all(recus)).reduce((a, b) => a + b, 0);

      if (!ecran.accueilSeul) {
        const planche = await nav.newPage({ viewport: { width: ecran.colonnes * (ecran.vignette + 12) + 12, height: 400 } });
        await planche.setContent(
          `<body style="margin:12px;background:#777;display:grid;gap:12px;grid-template-columns:repeat(${ecran.colonnes},1fr)">` +
            vues
              .map((f) => `<img style="width:100%" src="data:image/jpeg;base64,${fs.readFileSync(f).toString('base64')}">`)
              .join(''),
        );
        await planche.screenshot({
          path: path.join(sortie, `planche-${ecran.nom}.jpg`),
          type: 'jpeg',
          quality: 85,
          fullPage: true,
        });
        await planche.close();
      }

      dire(`\n== ${ecran.nom} (${ecran.width} px)`);
      dire(`Longueur : ${(m.hauteur / ecran.height).toFixed(1)} écrans. Poids chargé : ${(poids / 1e6).toFixed(1)} Mo.`);
      dire('Polices :', Object.keys(m.polices).join(', '));
      dire('Tailles de texte :', Object.keys(m.tailles).join(', '));
      dire('Titres :', m.titres.map((t) => `${t.taille}px à ${t.gauche}px « ${t.texte} »`).join(' | '));
      dire(m.alertes.length ? m.alertes.map((a) => '- ' + a).join('\n') : 'Aucune alerte.');
      await page.close();
      console.log(lignes.join('\n'));
    }),
  );
  await nav.close();
  console.log(`\nPlanches à regarder : ${sortie}/planche-ordinateur.jpg et ${sortie}/planche-telephone.jpg`);
})();
