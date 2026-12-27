# Morceaux de code prêts à adapter

Changer formes, couleurs et vitesses à chaque site : deux clients ne doivent pas reconnaître les mêmes effets. Prendre 3 ou 4 morceaux par site, pas tous.

Toujours en fin de feuille de style :
```css
html,body{overflow-x:clip}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
```

## Photo de fond qui respire et se décale
```html
<div class="fond"><img src="img/atelier.webp" alt="" data-p="60"></div>
```
```css
.fond{position:absolute;inset:0;overflow:hidden}
.fond img{position:absolute;inset:-8% 0;width:100%;height:116%;object-fit:cover;transform:translateY(var(--p,0))}
.accueil .fond img{animation:zoom 22s ease-out both}
@keyframes zoom{from{scale:1.14}to{scale:1}}
```
```js
const calme=matchMedia('(prefers-reduced-motion:reduce)').matches,P=calme?[]:[...document.querySelectorAll('[data-p]')];let q=0;
const f=()=>{q=0;const h=innerHeight;P.forEach(x=>{const r=x.parentNode.getBoundingClientRect();
  if(r.bottom>-99&&r.top<h+99)x.style.setProperty('--p',((r.top+r.height/2-h/2)/h*-x.dataset.p).toFixed(1)+'px')})};
addEventListener('scroll',()=>q||(q=requestAnimationFrame(f)),{passive:true});addEventListener('resize',f);f();
```
`data-p` reste sous 8 % de la hauteur de la partie, sinon le bord de la photo apparaît.

## Ruban incliné à cheval sur deux parties
Mettre deux fois la même suite de mots, la seconde avec `aria-hidden="true"`.
```css
.ruban{position:relative;z-index:3;rotate:-1.6deg;margin:-42px -2vw;padding:17px 0;overflow:hidden}
.ruban div{display:flex;width:max-content;animation:defile 46s linear infinite}
.ruban span{white-space:nowrap;padding-right:28px}
@keyframes defile{to{transform:translateX(-50%)}}
```

## Deux rangées de photos en sens opposés
Doubler le contenu de chaque rangée en JavaScript (`r.innerHTML+=r.innerHTML`).
```css
.rang{display:flex;gap:16px;width:max-content;animation:file 70s linear infinite}
.rang+.rang{margin-top:16px;animation-direction:reverse;animation-duration:84s}
.rang figure{height:clamp(210px,21vw,320px);flex:none;margin:0;border-radius:12px;overflow:hidden}
.rang figure:nth-child(3n+2){border-radius:200px}
.rang img{height:100%;width:auto;max-width:none}
@keyframes file{to{transform:translateX(calc(-50% - 8px))}} /* 8px = la moitié de l'écart */
```

## Bord en vagues entre deux couleurs
```css
.vague{position:relative;z-index:2;height:26px;margin-top:-26px;background:var(--couleur-du-dessous);
  mask:radial-gradient(circle at 50% 100%,#000 25px,transparent 26px) 50% 0/52px 26px repeat-x}
```

## Carte penchée qui flotte
```css
.carte{rotate:4deg;border-radius:22px;box-shadow:0 24px 50px -16px rgba(0,0,0,.6);animation:flotte 7s ease-in-out infinite alternate}
@keyframes flotte{to{transform:translateY(-14px) rotate(-1.6deg)}}
```

## Volets de photos qui s'ouvrent
Un volet par service. Ouverture au survol (souris) et au toucher (classe `ouvert`). Sur téléphone, `flex-direction:column`.
```css
.volets{display:flex;gap:14px;height:clamp(500px,44vw,660px)}
.volet{position:relative;flex:1;min-width:0;border-radius:18px;overflow:hidden;transition:flex-grow .8s cubic-bezier(.3,.8,.2,1)}
.volet.ouvert{flex-grow:3.4}
```

## Scène collée qui avance avec le défilement
Pour montrer une fabrication ou une transformation par étapes.
```css
.scene{height:420vh}.scene>div{position:sticky;top:0;height:100svh;overflow:hidden}
```
```js
const r=scene.getBoundingClientRect(),avance=Math.min(1,Math.max(0,-r.top/(r.height-innerHeight))); // 0 à 1
```
Relier chaque étape à une phrase courte et à une jauge. Prévoir un état final lisible si les animations sont coupées.

Pièges rencontrés :
- en 3D CSS, une opacité inférieure à 1 aplatit la pile : faire un fondu très court, sans transition d'opacité ;
- `url("…")` dans un attribut `style="…"` casse le code : écrire `&quot;` ;
- un parent en `overflow:hidden` empêche `position:sticky` : utiliser `overflow:clip`.

## Changer l'ambiance d'une partie au clic
Les boutons changent une variable CSS sur la partie (`--tissu`), le fond, l'image et le texte suivent. Bouton choisi : `aria-pressed="true"`, et le style de survol écrit avec `:not([aria-pressed=true])`, sinon le texte disparaît sous la souris.
