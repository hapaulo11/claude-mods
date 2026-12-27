---
name: styles-vitrine
description: Catalogue des styles de sites vitrines que Paul aime, avec la recette pour refaire chacun (mise en page, typo, couleurs, animations, photos nécessaires). À utiliser au moment de choisir le style d'un site client, quand un client montre un site qu'il aime, et quand Paul envoie une nouvelle image d'inspiration (Pinterest, capture) à ajouter au catalogue.
---

# Styles de sites vitrines

Le but : savoir refaire n'importe quel style qu'un client peut vouloir, au lieu de toujours produire le même site. Chaque style ci-dessous a sa recette. Beaucoup d'inspirations sont des vidéos (Pinterest) : regarder toute l'animation, pas seulement la première image (télécharger la vidéo et en extraire des images clés avec `ffmpeg`). On s'en inspire, on ne copie jamais un site existant (ni son texte, ni ses images, ni son nom).

## Ce que ces sites ont en commun
- **La photo fait le site.** Grandes photos plein écran, de très bonne qualité, peu de texte. Sans bonnes images, aucun de ces styles ne marche : c'est la première chose à régler avec le client (voir « Photos » plus bas).
- **Un titre court** posé sur la photo, d'une seule couleur. Il accompagne l'image, il ne la remplace pas (Paul, 27/12/2026 : pas de gros texte partout, pas de titre en deux couleurs).
- **Peu de couleurs** : une ambiance (sombre chaude, crème, béton), une seule couleur d'accent.
- **Une idée par écran, mais jamais un écran vide** : photo ou matière en fond, pas de grandes zones blanches (Paul, 27/12/2026).
- **La mise en page part des images** : on choisit d'abord les photos, puis on construit chaque section autour d'elles (photo pleine largeur, mosaïque, photo avec carte posée dessus), pas l'inverse.
- **Animations discrètes au défilement** (retour de Paul, 19/12/2026) : textes et photos qui apparaissent en fondu, zoom très lent sur la photo d'accueil. Toujours un peu, jamais trop ; couper si le visiteur demande moins d'animations.

## Les styles

### 1. « Prestige sombre » (architecte, constructeur haut de gamme, rénovation de standing)
Référence : site d'architecte vu sur Pinterest (pin.it/4JAqpIA1P).
- **Accueil** : photo plein écran d'une réalisation au crépuscule (lumières allumées). Le nom de l'entreprise en lettres géantes, blanches semi-transparentes, posées sur le haut de la photo (le bâtiment passe devant ou à travers : texte en `opacity: .55` ou `mix-blend-mode: overlay`, ou photo détourée placée au-dessus du texte). Une phrase courte en bas à gauche, un bouton « Voir les réalisations ».
- **Encadrés vitrés** sur la photo (fond noir à 40 %, `backdrop-filter: blur(12px)`) pour 2 ou 3 infos fortes : année de création, nombre de chantiers, ville. **Seulement des chiffres donnés par le client.**
- **Suite de la page** : fond presque noir (#111 à #1a1a1a), titres en serif élégante (ex. Cormorant, Playfair) et texte en sans-serif, sections « À propos » (texte + grande photo intérieure), services en rangée, galerie de 4 réalisations côte à côte, un projet mis en avant (photo large + fiche : lieu, type, surface), avis Google avec photo du client et note réelle, bandeau contact avec photo.
- Coins légèrement arrondis (12 à 16 px), boutons en pilule avec petite icône.
- **Attention** : ce style cumule des tics du skill `site-sans-ia` (petits surtitres, cartes, flèches). Il marche grâce aux photos ; avec des photos moyennes, il fait « modèle ». En garder l'esprit (photo + nom géant + fond sombre), alléger le reste.

### 2. « Récit produit au défilement » (commerce, café, boulangerie, caviste, artisan d'un produit)
**Paul, 27/12/2026** : une animation liée au défilement gêne ceux qui veulent juste descendre. Garder le récit et les étapes, mais faire partir l'animation toute seule quand elle est visible (voir `morceaux.md` dans `beau-site`).
Référence : vidéo d'un site de café sur Pinterest (pin.it/4OtrAM9Sf). Ce n'est pas une image fixe : tout le site est une histoire qui avance quand on fait défiler.
- **Ce qu'on voit, dans l'ordre** :
  1. Chapitre 1 « Wake the beans » : fond clair, titre géant en serif très grasse à gauche, un grain de café au centre qui s'ouvre et laisse tomber des grains dans une carafe en verre.
  2. Le café coule de la carafe, la page descend en suivant le filet de café jusqu'au chapitre 2.
  3. Chapitre 2 « Let it bloom » : une bouilloire verse sur un filtre, le café goutte dans une carafe ; le titre passe à gauche en bas, puis en haut.
  4. Chapitre 3 « Make time taste better » : un ruban de café tombe en spirale dans une tasse de latte, titre à droite, puis la tasse s'installe à côté d'étiquettes de paquets de café.
- **Le principe à retenir** : un fil conducteur (le produit, un liquide, un outil) **traverse les sections** et relie chaque chapitre au suivant ; chaque chapitre = un titre court de 2 à 4 mots + une image forte ; les titres changent de côté pour donner du rythme. Le chiffre « 1, 2, 3 » est légitime ici : ce sont de vraies étapes (du grain à la tasse).
- **Recette avec des images (ce que PELION fera le plus souvent)** :
  1. Photos détourées du produit (PNG/WebP transparent) placées en couches : premier plan, produit, fond.
  2. Chaque chapitre est une section haute (150 à 200 vh) dont le contenu reste collé à l'écran (`position: sticky`) ; pendant qu'on défile, on fait bouger les couches (descente, rotation légère, fondu) selon l'avancée dans la section.
  3. Le passage d'un chapitre à l'autre : l'élément du bas du chapitre 1 (le filet, la carafe) est aussi en haut du chapitre 2, pour que l'œil suive.
  4. Outil : JavaScript simple (`IntersectionObserver` + position de défilement) ou la bibliothèque GSAP avec ScrollTrigger (gratuite, à vérifier au moment de l'utiliser). Désactiver les mouvements si le visiteur demande moins d'animations.
- **Recette riche (si le client a une vidéo)** : une vidéo du produit (tournage réel, ou rendu 3D) découpée en images, redessinées dans un `<canvas>` selon le défilement (on « rembobine » en remontant). Prévoir 60 à 150 images WebP légères, chargées progressivement.
- Typo : serif display très grasse et serrée (ex. DM Serif Display, Bodoni Moda en gras), texte en petite sans-serif.
- **Attention** : le fond crème est un tic du skill `site-sans-ia`. Le remplacer par la couleur du produit ou de la marque (kraft, couleur de l'emballage) ou une matière en photo, sauf si le client le veut.

### 3. « Visite pièce par pièce » (architecte d'intérieur, constructeur, cuisiniste, menuisier, agenceur, immobilier)
Référence : vidéo d'un site d'architecture intérieure sur Pinterest (pin.it/30Cuv8zAQ). Le site est une visite de maison : on avance dans la maison en faisant défiler.
- **Ce qu'on voit, dans l'ordre** : l'entrée avec le nom « FORMA », puis on avance de pièce en pièce, comme si on marchait : salon (« The living space »), salle à manger, cuisine, chambre principale, chambre côté jardin, salle de bain, et pour finir la grande baie vitrée sur le paysage (« The grand view »). Chaque pièce a son nom en grandes capitales fines, placé à un endroit différent de l'écran (gauche, droite, en bas), et une petite phrase dessous.
- **Le principe à retenir** : un seul mouvement continu vers l'avant ; le texte est minimal ; la dernière image est la plus belle (la vue).
- **Recette avec des photos (le plus courant)** : une section plein écran par pièce, collée à l'écran pendant le défilement ; la photo grossit lentement (`scale` de 1 à 1,15) pour donner l'impression d'avancer, puis laisse place en fondu à la pièce suivante ; le nom de la pièce apparaît puis s'efface. Photos prises du même point de vue « en marchant » pour que l'enchaînement soit naturel.
- **Recette riche** : une vidéo de visite filmée par le client ou un vidéaste (téléphone sur stabilisateur, ou drone), découpée en images et rejouée au défilement dans un `<canvas>` (même technique que le style 2). Une vraie visite filmée vaut mieux qu'un rendu 3D : c'est une réalisation réelle du client.
- **Retour de Paul (12/12/2026)** : la démo avec des photos qui zooment et s'enchaînent en fondu ne rend pas l'effet des références. L'effet voulu vient d'un vrai déplacement continu dans un espace modélisé en 3D (ou filmé). À retravailler avec Paul avant de reproposer ce style ; ne pas présenter la version photos comme équivalente.
- Typo : sans-serif étroite et fine en capitales (ex. Inter Tight, Archivo Narrow), petite police à chasse fixe pour les légendes ; menu minuscule en haut ; dégradé sombre discret derrière les titres pour la lisibilité.

### 4. « Éditorial photo sombre » (service B2B, bâtiment, artisan, architecte, tout métier sans produit à montrer)
Références : 5 images envoyées par Paul le 19/12/2026 (sites d'architectes et d'architecture intérieure sombres, affiches de voiture de sport avec photos en éventail). Ce n'est pas la police qu'il retient, c'est **la façon dont la page est construite autour des images**.
- **Accueil** : photo plein écran (de nuit ou au crépuscule, lumières allumées) avec zoom très lent ; titre en capitales fines condensées (ex. Barlow Condensed 200/300) sur 2 lignes ; 2 ou 3 encadrés vitrés avec des chiffres vrais posés en surimpression sur la photo.
- **Suite** : alternance photo grande + texte court ; une carte vitrée posée sur une photo (montre le produit ou un extrait du livrable) ; rangée de 3 ou 4 photos avec légende courte ; un bandeau photo pleine largeur avec une seule phrase en grand ; contact sur fond photo avec formulaire vitré.
- **Typo** : une seule serif élégante pour tous les titres (à choisir par essai, skill `beau-site`, partie 3 ; une ligne en italique possible pour le rythme), sans-serif sobre (ex. Manrope) pour le texte. Paul a trouvé moches les capitales fines condensées (Barlow Condensed) et le mélange de deux polices de titre (19/12/2026).
- **Peu de texte** : une phrase sous chaque titre, listes de 3 ou 4 lignes, FAQ de 3 questions. Sur téléphone, rien ne doit se chevaucher : cartes posées sur les photos remises sous la photo, voile plus sombre derrière le texte sur photo.
- **Couleurs** : fond presque noir chaud, un accent doux (laiton, sable) utilisé très peu. Jamais noir + jaune ou couleur acide.
- **Marche même pour un service sans réalisation à photographier** : choisir des photos d'ambiance du métier (chantier de nuit, plans, gestes d'artisans) bien éclairées et cohérentes entre elles.

### 5. « Atelier vivant » (artisan, commerce, café, restaurant, fabricant)
Références : 37 sites de fin 2026, voir `sites-etudies.md` dans le skill `beau-site`. Essais PELION du 27/12/2026 (café et tapissier inventés). Paul, 27/12/2026 : bonne base, « vraiment beaucoup mieux » ; corrections demandées reportées dans `beau-site`, version corrigée jugée « super », avec deux finitions demandées (cadrage des petites photos, bois du fauteuil).
- **Accueil** : photo du métier plein écran avec zoom lent, titre moyen en bas à gauche, trois infos utiles ou un ruban au pied de l'image.
- **Suite** : aucun fond blanc ; photos et matières en arrière-plan ; rangées de photos qui avancent ; arches, ronds, cadres penchés, bords en vagues ; parties qui se chevauchent.
- **L'idée** : une scène qui montre comment c'est fait (fauteuil reconstruit couche par couche jusqu'au fauteuil fini, café choisi selon le goût). Elle part toute seule quand elle est visible, jamais liée au défilement.
- **Autre métier** : garder les principes de placement et d'incrustation, changer les formes, les dessins et les matières.
- **Couleurs** : prises dans les photos, chaudes et profondes, avec un clair teinté pour une partie.
- **Photos nécessaires** : 8 à 12, de la même famille.

**Refusé, ne plus proposer** : « l'objet sur son mur de couleur » (objet détouré sur un aplat, gros texte en deux couleurs). Paul, 27/12/2026 : trop vide, trop simple, moche.

## Photos (le point qui décide de tout)
Par ordre de préférence :
1. Photos du client (chantiers, réalisations, produits) : demander les meilleures, en grand format. Les recadrer, corriger la lumière.
2. Séance photo à prévoir avec le client si ses photos sont faibles (à proposer dans le devis).
3. Images générées par IA : seulement pour une ambiance (fond, texture, produit stylisé), jamais pour faire croire à une réalisation qui n'existe pas. Prévenir Paul avant tout outil payant.
4. Banques d'images gratuites (Unsplash, Pexels) : pour une maquette, en le disant au client.

## Choisir un style avec le client
1. Montrer 2 ou 3 styles de ce catalogue qui collent à son métier, avec une capture.
2. Lui demander ce qu'il aime et n'aime pas, et s'il a lui-même des sites de référence.
3. Vérifier qu'on a les photos nécessaires au style choisi avant de commencer.
4. Construire avec le skill `beau-site`, puis appliquer le skill `site-sans-ia` pour la relecture : on garde le style voulu par le client, mais aucun chiffre inventé et des textes naturels.

## Ajouter une inspiration au catalogue
Quand Paul envoie une image ou un lien (Pinterest, capture, site) :
1. Ouvrir le lien (pour `pin.it`, l'image est dans la balise `og:image` de la page ; si c'est une vidéo, son adresse `.mp4` est dans la page sur `v1.pinimg.com`), regarder l'image, ou les images clés de la vidéo.
2. Si elle ressemble à un style existant, compléter ce style ; sinon, ajouter un style numéroté avec : nom, métiers adaptés, référence (lien), accueil, suite de page, typo, couleurs, animation, recette technique, points d'attention.
3. Ne pas enregistrer l'image elle-même dans ce dépôt (il est public et l'image appartient à son auteur) : seulement le lien et la description.

## Corrections
Si Paul corrige un résultat obtenu avec ce skill, appliquer aussi le skill `ameliorer-skills` pour mettre ce fichier à jour.
