---
name: beau-site
description: Méthode pour fabriquer un site vraiment beau, étape par étape, avec des réglages précis (photos, titre, couleurs, espacements, téléphone) et une relecture à l'écran obligatoire. À utiliser à chaque création, refonte ou maquette de site (client, prospect ou PELION), et dès que Paul trouve un site moche, vide, banal, « trop IA » ou « trop SaaS ».
---

# Faire un beau site

Les autres skills disent quoi éviter (`site-sans-ia`) et quels styles Paul aime (`styles-vitrine`). Celui-ci dit comment fabriquer. L'ordre compte : un site raté l'est presque toujours parce qu'on a écrit le code avant d'avoir regardé les photos, ou parce qu'on a livré sans regarder le résultat.

Ordre de priorité en cas de désaccord entre skills : la demande de Paul ou du client, puis les retours datés de Paul, puis ce fichier, puis les autres.

## 1. Regarder les photos avant tout
Réunir toutes les images disponibles sur une planche, l'ouvrir, et noter pour chacune : sujet, lumière, taille réelle en pixels, place possible.
- **L'image forte** : celle qui occupe le premier écran. Il en faut au moins 1 600 px de large pour du plein écran. Un objet détouré peut venir d'une photo plus petite, si elle couvre la taille affichée.
- **La famille** : les photos qui ont la même lumière et les mêmes couleurs, 3 à 6 en général. Une belle photo qui jure avec les autres est écartée : trois bonnes valent mieux que cinq dépareillées.
- **Une photo moyenne** se montre plus petite, recadrée serré sur la matière ou le geste. Une photo floue ou sombre ne se met pas en grand.
- Si aucune photo n'est assez bonne, le dire à Paul tout de suite et choisir une mise en page qui n'en dépend pas : objet détouré sur un fond de couleur, gros plans de matière, titre immense. Ne pas remplir avec des icônes ou des dessins faits en code.

## 2. Écrire la direction en trois lignes
1. **Ce qu'on doit ressentir**, avec les mots du métier (« un atelier où on prend le temps », pas « moderne et épuré »).
2. **L'idée du site**, une seule, qui ne marcherait pas pour un autre métier. Exemples : le visiteur change le cuir du canapé et le mur change avec ; la page suit la journée du four ; les chantiers sont rangés par commune. Si on peut la recopier chez un plombier et chez un avocat, ce n'est pas une idée.
3. **Ce qu'on refuse** : les deux premières solutions qui viennent en tête pour ce métier, et la composition du dernier site qu'on a fait. Deux clients de PELION ne doivent pas reconnaître la même recette.

## 3. Choisir les réglages sur pièces
- **Police de titre** : écrire le vrai titre du client dans 6 à 9 polices, sur la vraie couleur de fond, faire une capture et choisir à l'œil. Ne pas prendre celle du site précédent. Une seule police de titre, une seule police de texte sans empattement.
- **Couleurs** : les prélever dans la photo forte. Une couleur dominante assumée, qui remplit de grandes surfaces jusqu'au bord, un clair, un foncé, un accent rare. La couleur opposée à celle du sujet le fait ressortir (cuir orangé sur vert profond). Pas de noir pur avec une couleur vive.
- **Tailles de texte**, sur un écran de 1440 px :

| Rôle | Ordinateur | Téléphone (390 px) | Interligne | Espacement des lettres |
|---|---|---|---|---|
| Titre d'accueil | 90 à 190 px | 52 à 84 px | 0,9 à 1 | -0,02 à -0,035em |
| Titre de section | 52 à 90 px | 34 à 46 px | 1 à 1,1 | -0,015em |
| Petit titre | 23 à 30 px | 22 à 24 px | 1,15 | -0,005em |
| Texte | 17 à 21 px | 17 à 18 px | 1,5 à 1,55 | 0 |

  Le titre d'accueil fait au moins 6 fois la taille du texte. C'est ce contraste qui donne l'allure d'un site de studio ; des titres de 48 px partout font modèle. Les tailles du tableau, plus une petite pour les légendes (15 px minimum) et au besoin une très grande pour un chiffre ou un numéro. Pas de tailles voisines comme 17, 18 et 19 px.
- **Espaces** : 110 à 180 px entre les sections sur ordinateur, 80 à 100 sur téléphone, mais 10 à 25 px entre un titre et son texte. Ce qui va ensemble est serré, ce qui est séparé l'est franchement.
- **Marges** : la même marge latérale partout (`clamp(20px, 4vw, 64px)`). Le texte s'y aligne toujours ; les photos, elles, peuvent aller jusqu'au bord de l'écran.

## 4. Composer
**Le premier écran** est une affiche. Le visiteur y voit un titre de 2 à 6 mots, l'image forte, une phrase, une action, un menu discret de 2 à 4 liens et le téléphone. Si l'idée du site est interactive, ses commandes prennent la place de l'action et restent collées à l'image. Avant de coder, imaginer trois compositions différentes (photo plein écran avec titre posé ; titre sur toute la largeur et objet détouré dessous ; photo coupée au bord et texte dans la marge) et garder la meilleure. Le titre tient exactement dans les marges, sans mot seul à la ligne. Sur un écran bas, le limiter aussi par la hauteur : `font-size: min(9.8vw, 20svh)`.

**La suite** change de forme à chaque section. En choisir quatre ou plus, selon le contenu, sans reprendre toujours les mêmes ni le même ordre :
- une phrase en très grand, dont le début est dans la couleur d'accent et la suite en foncé ;
- deux photos de tailles différentes, décalées en hauteur, l'une collée au bord de l'écran ;
- une photo sur toute la largeur avec une seule phrase ;
- une photo haute d'un côté, une liste avec de fins traits de l'autre ;
- un aplat de la couleur dominante, pour le contact ;
- une matière en gros plan sur toute la largeur (grains, bois, cuir) avec un panneau uni posé dessus pour une liste ou des tarifs ;
- un petit texte dans une seule moitié, à côté de quelque chose de très grand.

Garder 6 à 8 écrans sur ordinateur, dont au moins la moitié portés par une photo ou un aplat de couleur : Paul trouve vides les pages trop blanches. Aucune section sans photo, couleur ou très grand texte : une section blanche avec un titre et trois lignes est vide, pas élégante. Un espace vide se voit comme voulu quand quelque chose de grand se trouve à côté.

**Grille** : 12 colonnes, `column-gap: 24px`. Varier les départs (colonne 1, 4, 7, 8), jamais trois colonnes égales sauf pour comparer trois choses semblables.

**Texte sur photo** : dans la zone calme de l'image, avec un voile dégradé seulement sous le texte. Jamais sur un visage ni sur une zone chargée.

**Légendes** : ce qu'on voit, où, ce qui a été fait. Elles donnent du sérieux et remplacent les paragraphes de présentation.

**Le contenu utile** reste : horaires, zone, déroulé, 3 ou 4 questions que les clients posent. Un beau site qui ne répond à rien ne sert à rien.

## 5. Soigner les finitions
- `text-wrap: balance` sur les titres, `pretty` sur le texte. Apostrophes courbes. Espace insécable avant « : ; ? ! » ; trait d'union insécable (`&#8209;`) dans les mots des grands titres.
- Boutons d'au moins 48 px de haut, avec les mots de l'action (« Envoyer une photo du mien »). Un seul bouton plein par écran.
- **Détourer** : sur un fond uni, avec Python (Pillow, numpy, scipy), estimer la couleur du fond sur les bords, garder ce qui s'en écarte, boucher les trous, rentrer le bord de 2 px et l'adoucir de 1 px. Contrôler le contour en grand sur la vraie couleur de fond. Contour compliqué (cheveux, feuillage) : garder la photo entière.
- `height: auto` sur les images qui ont `width` et `height` dans le HTML, sinon elles se déforment.
- Une ombre sous un objet détouré, sinon il flotte. Pas d'ombre sous les blocs.
- Un seul arrondi pour tout le site, y compris zéro.
- **Mouvement** : une arrivée soignée du premier écran (moins de 1,2 s), l'idée du site, et au plus un zoom très lent ou un fondu discret sur les photos. Le contenu reste visible si l'animation ne part pas. Tout s'arrête avec `prefers-reduced-motion`. Une animation qui saccade est retirée.
- Champs de formulaire à 16 px au moins, avec le nom du champ au-dessus.

## 6. Composer le téléphone à part
Ce n'est pas l'ordinateur empilé. Le titre occupe toute la largeur sur 2 ou 3 lignes, l'image forte apparaît dès le premier écran quitte à sortir du cadre, les photos alternent bord gauche et bord droit au lieu d'être toutes de la même largeur, le numéro est accessible en haut.

## 7. Regarder, corriger, recommencer (trois tours au moins)
```bash
node regarder.cjs <fichier.html ou adresse> <dossier>
```
Le script se trouve dans le dossier de ce skill. Il fait une planche ordinateur, une planche téléphone, le premier écran sur tablette et sur petit portable, et signale les débordements, titres recouverts, textes trop petits, photos floues ou déformées. Il ne juge pas la beauté : **ouvrir les planches et le premier écran en grand**.

À chaque tour, écrire les **trois choses les plus laides** de la page, puis les corriger. « C'est bien » n'est pas une réponse au premier tour. Chercher dans cet ordre :
1. Le premier écran en miniature : est-ce qu'on comprend le métier et est-ce qu'on a envie d'ouvrir ?
2. Les trous : une section où l'œil ne trouve rien de grand.
3. Les répétitions : deux sections de suite avec la même forme.
4. Les alignements : bords qui se ratent de quelques pixels, titre qui dépasse la marge, mot seul à la ligne.
5. Les photos : sujet coupé, visage caché, zone sans intérêt au centre.
6. Le téléphone, avec la même sévérité.

## 8. Noter avant de montrer
Noter chaque ligne sur 5 en regardant les captures, à côté d'un site du catalogue `styles-vitrine` ou d'un site que le client aime :

| Critère | 5 sur 5 quand |
|---|---|
| Premier écran | on le garderait comme affiche |
| Photos | une seule famille, bien cadrées, nettes |
| Titres | la police a du caractère et va avec ce métier |
| Rythme | chaque écran a une forme différente |
| Personnalité | impossible d'y mettre le logo d'un autre |
| Téléphone | il a sa propre composition |

Une ligne sous 4 : refaire cette partie. Ensuite seulement, relire avec `site-sans-ia`. Donner à Paul le lien, la note la plus basse et pourquoi, et ce qui manque (souvent des photos).

## À quoi s'attendre
Essai du 24/12/2026 : même demande et mêmes photos, un site fait avec cette méthode, un autre avec les anciens skills seulement. Avec la méthode, le premier écran, les titres et le téléphone étaient plus forts ; l'autre remplissait mieux ses pages et donnait plus d'informations, d'où les règles sur les pages vides et le contenu utile. L'écart entre de bonnes et de mauvaises photos pèse plus que tout le reste.

## Repères tirés de sites regardés de près
- Fluid Glass (vitrages) : une photo plein écran, une phrase, un petit menu flottant en bas. 0,8 Mo seulement.
- Arc. (charpente, Sydney) : phrases en deux couleurs, équipe photographiée au travail, presque pas de texte.
- Streathers Daynes Smith (avocats) : vert profond et jaune pâle, deux photos de tailles très différentes. Un métier sérieux supporte une vraie couleur.
- Contre-exemple, Litag (construction) : belles photos mais titres en capitales génériques et aucune idée, on l'oublie.

Viser moins de 2 Mo au total : impressionner ne demande pas un site lourd.

## Corrections
Si Paul corrige un résultat obtenu avec ce skill, appliquer aussi le skill `ameliorer-skills` pour mettre ce fichier à jour.
