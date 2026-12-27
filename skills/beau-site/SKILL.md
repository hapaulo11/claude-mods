---
name: beau-site
description: Méthode pour fabriquer un site vitrine riche, vivant et plein de photos, avec ce qui marche dans 37 sites de fin 2026, des morceaux de code prêts et une relecture à l'écran obligatoire. À utiliser à chaque création, refonte ou maquette de site (client, prospect ou PELION), et dès que Paul trouve un site moche, vide, banal, trop simple, « trop IA » ou « trop SaaS ».
---

# Faire un beau site

Les autres skills disent quoi éviter (`site-sans-ia`) et quels styles Paul aime (`styles-vitrine`). Celui-ci dit comment fabriquer.

Ordre de priorité en cas de désaccord entre skills : la demande de Paul ou du client, puis les retours datés de Paul, puis ce fichier, puis les autres.

Fichiers à ouvrir au bon moment, dans ce dossier :
- `photos-texte-ordre.md` : placer et cadrer les photos, texte lisible sur image, ordre des blocs par métier. **À lire avant de composer.**
- `morceaux.md` : code prêt à adapter (ruban, vagues, rangées de photos, parallaxe, animation qui part toute seule).
- `sites-etudies.md` : les 37 sites regardés, ce qu'on garde et ce qu'on laisse.

## Ce que Paul a refusé (27/12/2026)
Deux essais faits avec la première version de cette méthode ont été jugés « super moches ». À ne jamais refaire :
- un gros texte en deux couleurs qui porte la page à la place des photos ;
- un objet détouré posé sur un aplat de couleur ;
- des sections blanches, du vide autour de peu de choses ;
- une seule grande image, puis du texte ;
- uniquement des rectangles à angles droits ;
- aucune photo en arrière-plan, aucune animation.

La deuxième version (photos partout, formes, incrustations) lui a plu : « une base vraiment, vraiment beaucoup mieux ». Il en a retiré quatre choses, à ne pas refaire non plus :
- **un produit dessiné ou qui fait « généré »** (des paquets de café en dessin). Un produit est toujours une vraie photo. Pas de photo du produit : montrer sa vraie matière en gros plan, ou un vrai modèle 3D réaliste, jamais un dessin ;
- **une photo découpée en rond et posée en grand** comme une roue : « image découpée sur Canva ». Le rond reste pour les petites photos incrustées ; en grand, la photo va jusqu'aux bords de l'écran ;
- **une animation liée au défilement** : elle retient ceux qui veulent juste descendre ;
- **deux parties pleines d'images à la suite**, sans rien entre les deux : lourd.

Sur la troisième version (« c'est super »), deux défauts de finition, à vérifier à chaque fois :
- **des petites photos rondes mal cadrées** : tasse coupée ou décentrée. Chaque petite photo est recadrée à la main sur son sujet, entier et centré (voir `photos-texte-ordre.md`) ;
- **un bois en 3D avec des trous de couleur** : « ça fait mauvaise génération 3D ». Chaque matière d'un objet en 3D est regardée de près avant de calculer l'animation (voir `morceaux.md`).

Ce qu'il a aimé, à garder : le placement des photos et des textes incrustés, les rangées de photos en sens opposés, la quantité de texte, l'animation qui montre ce qu'on ne voit pas.

« Sobre » n'est pas un compliment ici. En cas de doute entre trop calme et trop riche, choisir plus riche, puis vérifier que tout reste lisible.

## 1. Réunir les photos
Il en faut **8 à 12** pour une page d'accueil, regardées ensemble sur une planche : 2 ou 3 grandes (1 600 px de large au moins), 2 ou 3 matières en gros plan (cuir, grains, bois, pierre) pour les fonds, 3 à 6 petites (gestes, détails, gens, produits). Même lumière, mêmes couleurs ; celle qui jure est écartée.

Pas assez de photos : le dire à Paul tout de suite. Pour une maquette, prendre des photos de banque libre et le signaler. Ne pas compenser par du texte géant ou des icônes.

## 2. Écrire la direction en trois lignes
1. **Ce qu'on doit ressentir**, avec les mots du métier.
2. **L'idée qui explique le métier**, une seule, qui bouge ou se manipule. Exemples : un fauteuil se refait couche par couche, tout seul, jusqu'au fauteuil fini ; on choisit un tissu et toute la partie change ; une maison dessinée s'agrandit service après service. Si on peut la recopier chez un plombier et chez un avocat, chercher encore. D'un métier à l'autre, on garde les principes (photo en fond, incrustations, chevauchements, rythme) et on change tout le reste : dessins, formes, matières, couleurs. Les vagues et les arches du café n'ont rien à faire chez une entreprise de BTP.
3. **Ce qu'on refuse** : la première solution qui vient en tête, et la composition du dernier site qu'on a fait.

## 3. Choisir les réglages
- **Fonds** : aucun blanc. Partir des couleurs des photos : un très foncé chaud, un clair teinté, une ou deux couleurs du métier (brique, sang de bœuf, vert bouteille), et des photos en fond. Le clair teinté sert à une partie, pas à toute la page.
- **Police de titre** : une seule, avec du caractère, choisie en écrivant le vrai titre dans 6 à 9 polices. Jamais celle du site précédent. Une seule police de texte, sans empattement.

| Rôle | Ordinateur | Téléphone (390 px) | Interligne |
|---|---|---|---|
| Titre d'accueil | 60 à 105 px, une seule couleur | 42 à 60 px | 0,98 à 1,05 |
| Titre de section | 44 à 72 px | 32 à 42 px | 1,05 à 1,1 |
| Petit titre | 22 à 30 px | 21 à 24 px | 1,2 |
| Texte | 17 à 20 px | 17 à 18 px | 1,5 |

- **Formes** : deux ou trois par site, reprises partout. Au choix : arche, rond, coins très arrondis, cadre penché, bord en vagues, ruban incliné. Les rectangles droits restent pour les photos plein bord.
- **Marges** : la même partout pour le texte (`clamp(20px, 4vw, 64px)`) ; les photos vont jusqu'au bord ou dépassent.

## 4. Composer
**Le premier écran** : une photo ou une vidéo le remplit, bord à bord. Titre en bas à gauche, dans la zone calme, sur un dégradé posé seulement sous le texte. Une phrase, un bouton. Au pied de l'image, quelque chose d'utile : bandeau de trois infos (horaires, zone, délai), ruban qui défile, ou petite carte penchée. Le numéro ou la réservation en haut.

**La suite** : 6 à 9 parties. Vérifier avant de coder que la liste coche tout :
- une photo **en arrière-plan** dans 2 à 4 parties, en plus de l'accueil ;
- deux parties de suite n'ont jamais la même forme ni le même fond ;
- après une partie pleine d'images (rangées, mosaïque, volets), une partie d'un autre genre : une animation, un texte court sur une matière, des prix, un déroulé. Avec de l'air autour (90 à 160 px sur ordinateur) ;
- au moins deux chevauchements : ruban à cheval sur deux parties, photo qui dépasse, bord en vagues ;
- une rangée ou un groupe de photos de tailles différentes ;
- l'idée du site, en grand, au milieu de la page ;
- des choses précises à lire : prix, horaires, délais, zone, étapes, questions ;
- un contact aussi soigné que l'accueil, avec photo.

L'ordre des parties dépend du métier : voir `photos-texte-ordre.md`.

**Peu de texte à la fois** : deux ou trois lignes par bloc. Quand il en faut plus, le répartir sur des photos (volets, légendes) au lieu d'un pavé.

## 5. Mettre du mouvement
Toujours trois niveaux, doux et continus :
1. **Le fond respire** : zoom lent de la photo d'accueil (20 à 25 s), léger décalage des photos de fond au défilement.
2. **Quelque chose avance tout seul** : ruban, rangées de photos en sens opposés, pointillé qui court.
3. **L'idée du métier** : une animation qui part toute seule, ou un choix au clic. Jamais liée au défilement.

Règles de l'animation qui explique (Paul, 27/12/2026) :
- elle démarre quand elle est **entièrement visible** à l'écran, une seule fois, et se met en pause si on s'en va ;
- 12 à 15 secondes pour 6 ou 7 étapes, soit environ 2 secondes par étape : le temps de lire une phrase courte ;
- elle **finit toujours sur l'objet terminé**, chez le client si possible, et y reste ;
- les étapes sont cliquables, avec un bouton pour revoir ; on peut descendre dans la page à tout moment.

Le contenu reste visible si l'animation ne part pas. Tout s'arrête avec `prefers-reduced-motion`. Animer seulement `transform` et `opacity`. Une animation qui saccade est retirée. Déjà refusés par Paul : la photo qui se dessine, la visite de pièces en simples fondus, la scène qui avance avec le défilement, le même effet d'apparition sur chaque bloc.

## 6. Finitions
- `text-wrap: balance` sur les titres, apostrophes courbes, espace insécable avant « : ; ? ! ».
- Boutons de 48 px de haut au moins, avec les mots de l'action. Bouton choisi lisible aussi quand la souris est dessus.
- `overflow-x: clip` sur `html` et `body` dès qu'un élément est penché ou dépasse.
- Photos en WebP, moins de 2 Mo au total pour la page, hors vidéo chargée seulement à l'approche.
- Champs de formulaire à 16 px au moins, nom du champ au-dessus.

## 7. Composer le téléphone à part
Photo d'accueil recadrée **en hauteur**, titre en bas, photos de fond gardées, rangées qui défilent gardées. Ce qui s'ouvrait au survol s'ouvre au toucher. Aucune partie ne devient un pavé de texte sur fond uni.

## 8. Regarder, corriger, recommencer (trois tours au moins)
```bash
node regarder.cjs <fichier.html ou adresse> <dossier>
```
Le script fait une planche ordinateur, une planche téléphone, le premier écran sur tablette et petit portable, et signale débordements, titres recouverts, textes trop petits, photos floues ou déformées. Il ne juge pas la beauté : **ouvrir les planches et le premier écran en grand**. Cliquer aussi sur chaque commande et regarder le résultat.

À chaque tour, écrire les **trois choses les plus laides** et les corriger. Chercher dans cet ordre :
1. La planche vue de loin : une vignette surtout blanche, unie ou faite de texte est à refaire.
2. Deux vignettes de suite qui se ressemblent.
3. Un texte qu'on lit mal sur une photo, un visage ou un sujet coupé. Ouvrir chaque petite photo incrustée en grand : sujet entier, centré, rien d'autre qui entre dans le cadre.
4. Uniquement des rectangles à l'écran.
5. Les alignements, les mots seuls à la ligne.
6. Le téléphone, avec la même sévérité.

## 9. Noter avant de montrer
Noter sur 5 en regardant les captures **à côté d'un des sites de `sites-etudies.md`** :

| Critère | 5 sur 5 quand |
|---|---|
| Premier écran | la photo donne envie d'y aller, le titre se lit sans effort |
| Richesse | chaque écran a une photo ou une matière, aucun vide |
| Finition | petites photos cadrées une par une, matières 3D sans trou ni tache |
| Formes | on trouve autre chose que des rectangles, avec des chevauchements |
| Mouvement | la page vit sans qu'on touche à rien, et rien ne gêne la lecture |
| Idée | impossible d'y mettre le logo d'un autre métier |
| Téléphone | il a ses propres cadrages |

Une ligne sous 4 : refaire cette partie. Ensuite, relire avec `site-sans-ia`. Donner à Paul le lien, la note la plus basse et pourquoi, et ce qui manque. La note est celle de Claude, pas un accord de Paul : tant qu'il n'a pas validé, le dire.

## Corrections
Si Paul corrige un résultat obtenu avec ce skill, appliquer aussi le skill `ameliorer-skills` pour mettre ce fichier à jour.
