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

## Animation qui explique et part toute seule
Pour montrer une fabrication ou une transformation par étapes. Une vidéo muette de 13 s, une liste d'étapes cliquables, et une image finale nette posée dessus à la fin. Ne jamais la relier au défilement (refusé par Paul).
```html
<div id="film"><video muted playsinline preload="none" poster="img/debut.webp"><source src="img/film.webm" type="video/webm"><source src="img/film.mp4" type="video/mp4"></video><img src="img/fini.webp" alt="Le fauteuil terminé"></div>
<ol id="pas"><li><button>Les sangles</button></li>…</ol><button id="revoir">Revoir les étapes</button>
```
```js
const boite=document.querySelector('#film'),film=boite.querySelector('video'),pas=[...document.querySelectorAll('#pas li')],DEBUT=[0,2.6,4.6]; // seconde où commence chaque étape
let fini=false,vue=false;
const etape=t=>pas.forEach((l,i)=>l.classList.toggle('la',i===DEBUT.findLastIndex(d=>t>=d)));
const termine=()=>{fini=true;etape(1e9);boite.classList.add('fini')};            // montre l'image finale
const joue=t=>{fini=false;boite.classList.remove('fini');film.currentTime=t;film.play().catch(()=>vue&&termine())};
const suit=()=>{if(film.paused)return;etape(film.currentTime);requestAnimationFrame(suit)};
film.onplay=suit;film.onended=termine;
pas.forEach((l,i)=>l.firstChild.onclick=()=>joue(DEBUT[i]+.02));document.querySelector('#revoir').onclick=()=>joue(0);
if(matchMedia('(prefers-reduced-motion:reduce)').matches)termine();
else new IntersectionObserver(e=>{const r=e[0].intersectionRatio;vue=r>=.8;if(vue&&!fini&&film.paused)joue(film.currentTime);else if(r<.25)film.pause()},{threshold:[.25,.8]}).observe(boite);
```
La boîte doit tenir dans l'écran (`max-height:100svh`), sinon elle n'est jamais visible à 80 % et rien ne part. Prévoir une deuxième vidéo en hauteur pour le téléphone.

### Fabriquer la vidéo en 3D, gratuitement
Quand on n'a pas de film du vrai travail (à demander au client d'abord) :
1. Modèles, matières et lumières libres (CC0) de Poly Haven ; paquet npm `fitout-assets` pour fauteuils, canapés, tissus, sols et murs quand le site est bloqué.
2. Scène `three`, rendue image par image dans Chromium : l'heure de la scène est donnée par le numéro de l'image, jamais par l'horloge.
3. Montage : `ffmpeg` en VP9 (crf 35) et H.264 (crf 24, hauteur paire), 24 images par seconde. Compter 1 à 3 Mo par version.
4. **Contrôler l'objet nu**, sous trois angles et de près, avant de calculer l'animation. Un modèle gratuit est souvent une coque creuse : ce que le tissu cachait n'existe pas, et ça fait des trous.
   - Derrière les trous, ajouter les vraies pièces du métier : pour un fauteuil, traverses et montants en bois brut, ceinture d'assise, clous. C'est plus juste et plus beau qu'un bouche-trou.
   - Matière tachée ou presque noire : la remplacer par une vraie texture de bois, veines dans le sens de la pièce, en gardant l'ancienne seulement pour assombrir les creux.
   - Pièces glissées dessous un peu en retrait, sinon elles percent par endroits.
   - Le geste doit être juste : des sangles se croisent une fois dessus, une fois dessous.
5. Regarder ensuite dix images de l'animation : objets qui se traversent, reflets blancs au sol, murs tachés.

Dire au client que c'est une image de synthèse, et ne jamais la présenter comme une de ses réalisations.

## Matière dans une forme, avec petite photo incrustée
Pour une gamme de produits sans photo de chaque produit. Vraie matière en gros plan dans une arche (une sur deux retournée et décalée de 64 px), petite photo ronde qui dépasse d'un coin, étiquette penchée de 3°.
```css
.niche{position:relative;aspect-ratio:.74}
.matiere{position:absolute;inset:0;overflow:hidden;border-radius:50% 50% 26px 26px/37% 37% 26px 26px} /* 999px écraserait les petits coins */
.incruste{position:absolute;width:43%;aspect-ratio:1;right:-5%;bottom:-5%;border-radius:50%;overflow:hidden;border:6px solid var(--clair)}
.etiquette{position:absolute;left:16px;bottom:16px;padding:7px 14px;border-radius:8px;background:var(--clair);rotate:-3deg}
```
Sur téléphone, remonter l'étiquette pour qu'elle ne touche pas la petite photo.

## Changer l'ambiance d'une partie au clic
Les boutons changent une variable CSS sur la partie (`--tissu`), le fond, l'image et le texte suivent. Bouton choisi : `aria-pressed="true"`, et le style de survol écrit avec `:not([aria-pressed=true])`, sinon le texte disparaît sous la souris. Le plus parlant : changer la matière sur l'objet lui-même (le tissu sur le fauteuil), pas seulement le fond.
