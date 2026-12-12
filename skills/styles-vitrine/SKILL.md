---
name: styles-vitrine
description: Catalogue des styles de sites vitrines que Paul aime, avec la recette pour refaire chacun (mise en page, typo, couleurs, animations, photos nécessaires). À utiliser au moment de choisir le style d'un site client, quand un client montre un site qu'il aime, et quand Paul envoie une nouvelle image d'inspiration (Pinterest, capture) à ajouter au catalogue.
---

# Styles de sites vitrines

Le but : savoir refaire n'importe quel style qu'un client peut vouloir, au lieu de toujours produire le même site. Chaque style ci-dessous a sa recette. On s'en inspire, on ne copie jamais un site existant (ni son texte, ni ses images, ni son nom).

## Ce que ces sites ont en commun
- **La photo fait le site.** Grandes photos plein écran, de très bonne qualité, peu de texte. Sans bonnes images, aucun de ces styles ne marche : c'est la première chose à régler avec le client (voir « Photos » plus bas).
- **Une typographie énorme** pour le titre d'accueil (le nom ou une phrase de 2 à 4 mots), puis un texte courant petit et sobre.
- **Peu de couleurs** : une ambiance (sombre chaude, crème, béton), une seule couleur d'accent.
- **Beaucoup d'espace vide.** Une idée par écran.

## Les styles

### 1. « Prestige sombre » (architecte, constructeur haut de gamme, rénovation de standing)
Référence : site d'architecte vu sur Pinterest (pin.it/4JAqpIA1P).
- **Accueil** : photo plein écran d'une réalisation au crépuscule (lumières allumées). Le nom de l'entreprise en lettres géantes, blanches semi-transparentes, posées sur le haut de la photo (le bâtiment passe devant ou à travers : texte en `opacity: .55` ou `mix-blend-mode: overlay`, ou photo détourée placée au-dessus du texte). Une phrase courte en bas à gauche, un bouton « Voir les réalisations ».
- **Encadrés vitrés** sur la photo (fond noir à 40 %, `backdrop-filter: blur(12px)`) pour 2 ou 3 infos fortes : année de création, nombre de chantiers, ville. **Seulement des chiffres donnés par le client.**
- **Suite de la page** : fond presque noir (#111 à #1a1a1a), titres en serif élégante (ex. Cormorant, Playfair) et texte en sans-serif, sections « À propos » (texte + grande photo intérieure), services en rangée, galerie de 4 réalisations côte à côte, un projet mis en avant (photo large + fiche : lieu, type, surface), avis Google avec photo du client et note réelle, bandeau contact avec photo.
- Coins légèrement arrondis (12 à 16 px), boutons en pilule avec petite icône.
- **Attention** : ce style cumule des tics du skill `site-sans-ia` (petits surtitres, cartes, flèches). Il marche grâce aux photos ; avec des photos moyennes, il fait « modèle ». En garder l'esprit (photo + nom géant + fond sombre), alléger le reste.

### 2. « Produit éditorial » (commerce, café, boulangerie, artisan d'un produit)
Référence : site de café vu sur Pinterest (pin.it/4OtrAM9Sf).
- **Accueil** : fond uni clair, un seul produit photographié et détouré au centre (un grain de café), qui bouge : les grains tombent dans un verre. Titre géant en serif très grasse, en 3 lignes, à gauche (« WAKE / THE / BEANS »). À droite, un petit bloc : numéro, sous-titre, 2 lignes, un bouton sombre arrondi.
- **Animation** : le produit réagit au défilement ou tourne en boucle. Recettes possibles, de la plus simple à la plus riche :
  1. image détourée (PNG/WebP transparent) qui flotte doucement (`@keyframes` translate + rotate de quelques degrés) ;
  2. courte vidéo en boucle sans son (`<video autoplay muted loop playsinline>`), fond identique à la page ;
  3. animation liée au défilement : suite d'images dessinées dans un `<canvas>` selon la position de la page (technique « scrollytelling »), ou objet 3D (skills `threejs-*`).
- Typo : serif display très grasse et serrée (ex. DM Serif Display, Bodoni Moda en gras), texte en petite sans-serif.
- **Attention** : le fond crème est un tic du skill `site-sans-ia`. Le remplacer par la couleur du produit ou de la marque (blanc franc, papier kraft, couleur de l'emballage), sauf si le client le veut.

### 3. « Galerie plein écran » (architecte d'intérieur, cuisiniste, menuisier, agenceur, immobilier)
Référence : site d'architecture intérieure vu sur Pinterest (pin.it/30Cuv8zAQ).
- **Accueil** : la photo d'une pièce occupe tout l'écran, sans cadre. Titre en capitales géantes, sans-serif étroite et fine (ex. Inter Tight, Archivo Narrow), en blanc, à gauche (« THE LIVING / SPACE »), une petite phrase en police à chasse fixe dessous.
- Menu minuscule en capitales espacées en haut, logo en texte, presque rien d'autre.
- **Navigation par pièces ou par projets** : chaque écran = une photo + un titre ; on passe à la suivante en défilant (sections de 100vh avec `scroll-snap-type: y mandatory`) ou avec des flèches. Petit repère « 01 / Salon » en haut à gauche (ici la numérotation est utile : c'est une vraie suite).
- Transition entre photos : fondu ou léger zoom (`transform: scale(1.05)` → `1`), rien de plus.
- Texte toujours lisible sur la photo : dégradé sombre discret derrière le titre.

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
4. Construire, puis appliquer le skill `site-sans-ia` pour la relecture : on garde le style voulu par le client, mais aucun chiffre inventé et des textes naturels.

## Ajouter une inspiration au catalogue
Quand Paul envoie une image ou un lien (Pinterest, capture, site) :
1. Ouvrir le lien (pour `pin.it`, l'image est dans la balise `og:image` de la page), regarder l'image.
2. Si elle ressemble à un style existant, compléter ce style ; sinon, ajouter un style numéroté avec : nom, métiers adaptés, référence (lien), accueil, suite de page, typo, couleurs, animation, recette technique, points d'attention.
3. Ne pas enregistrer l'image elle-même dans ce dépôt (il est public et l'image appartient à son auteur) : seulement le lien et la description.

## Corrections
Si Paul corrige un résultat obtenu avec ce skill, appliquer aussi le skill `ameliorer-skills` pour mettre ce fichier à jour.
