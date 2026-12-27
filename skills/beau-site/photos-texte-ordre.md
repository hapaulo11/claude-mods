# Photos, texte sur image, ordre des blocs

## Placer et cadrer les photos

| À éviter | À faire |
|---|---|
| Laisser le navigateur couper au milieu : tête ou objet tranché | Choisir ce qui reste avec `object-position`, à vérifier sur les 4 tailles d'écran : le visage et le geste |
| Trois photos carrées de même taille, alignées | Une dominante, deux petites qui la chevauchent, dont une en arche, ronde ou penchée de 3 à 6° |
| Une vignette à côté d'un paragraphe sur du blanc | Une matière en gros plan en fond, assombrie à 40-60 %, et une grande photo posée dessus |
| Des photos de lumières différentes côte à côte | Une seule famille de couleurs ; rapprocher une photo un peu froide avec `filter: sepia(.2) saturate(1.2)` |
| La même photo large rétrécie sur téléphone | Un cadrage en hauteur, avec un autre `object-position` ou une autre photo |
| Une photo de 900 px étirée sur tout l'écran | La garder en petit, ou en fond derrière un voile foncé |
| Une grande photo découpée en rond, posée sur un aplat | La même photo en plein écran, le texte dans sa zone sombre |
| Un produit dessiné | Le vrai produit en photo, sinon sa matière en gros plan |

### Petites photos dans un rond ou une arche
Ne jamais laisser le navigateur couper une photo large dans un rond. Fabriquer un fichier carré par photo :
1. Repérer le centre et la largeur du sujet (la tasse avec son bord, le visage, l'outil).
2. Couper un carré centré dessus. Le sujet prend 85 à 90 % du rond : son bord ne touche pas le cadre, et le voisin n'entre pas dedans.
3. Dans une série, même angle de vue et même taille de sujet partout.
4. Deux fois la taille affichée si la photo le permet, puis regarder toute la série côte à côte, dans la forme finale.

Un trait ou un pointillé qui relie les photos passe derrière elles, jamais sur l'image ni sur le texte.

Le sujet regarde ou s'avance **vers** le texte, pas vers le bord. Si la photo n'a pas de place libre, la décaler : photo dans 75 à 85 % de la largeur, bord fondu dans la couleur de fond, texte dans la place gagnée.

```css
.accueil{background:#1d130d}
.accueil img{transform:translateX(16%);object-fit:cover}
.accueil::before{background:linear-gradient(90deg,#1d130d 16.2%,rgba(29,19,13,.72) 34%,transparent 60%)}
```

## Garder le texte lisible sur une image

| À éviter | À faire |
|---|---|
| Du texte sur une foule, un feuillage, des étagères | Une zone calme : mur, ciel, table, ombre. Sinon, photo d'un côté et texte sur un fond uni |
| Un voile noir sur toute la photo | Un dégradé qui part du coin du texte et s'efface avant le sujet |
| Un titre sur un visage | Le titre en bas à gauche, le visage dans le tiers opposé |
| Un titre géant en deux couleurs | 60 à 105 px, une seule couleur, sur une ou deux lignes décalées |
| Du blanc sur une photo claire | Un texte foncé, dans une couleur prise dans la photo, sans voile |
| Des petites lignes de 12 px | 17 px au moins, et un voile plus dense qu'à côté du titre |

```css
/* le dégradé suit le texte : plus dense en bas à gauche, rien sur le sujet */
background:linear-gradient(75deg,rgba(33,15,8,.93) 6%,rgba(33,15,8,.66) 38%,rgba(33,15,8,.05) 68%),
           linear-gradient(180deg,rgba(33,15,8,.72),transparent 24%); /* sous le menu */
```

Contrôle : plisser les yeux devant la capture. Si le titre disparaît, changer la photo ou la place du texte avant d'ajouter du voile. Viser un contraste de 4,5 pour le texte, 3 pour les grands titres, mesuré à l'endroit le plus clair sous les lettres.

## Ordre des blocs selon le métier
Le premier bloc répond à la première question du client. Règles de travail tirées des sites étudiés et du bon sens, pas de mesures : à adapter au client.

**Artisan du bâtiment ou de l'atelier** (« est-ce qu'il fait bien, est-ce qu'il vient chez moi ? »)
1. Un travail fini en grand, le métier, la ville, le téléphone
2. Les réalisations en photos, avec le lieu et ce qui a été fait
3. Ce qu'on fait, une photo par service
4. L'idée du site : comment c'est fait, ou le choix de la matière
5. Le déroulé, du premier appel à la fin
6. Zone, délais, questions des clients
7. Demande de devis où on peut joindre une photo

Pages : accueil, une page par service avec la ville, réalisations, contact.

**Café, restaurant, boulangerie** (« est-ce que c'est bon, est-ce ouvert ? »)
1. L'ambiance en grand, l'adresse, les horaires du jour
2. La carte ou les produits, avec les prix, écrits dans la page (pas de PDF)
3. Comment c'est fait, d'où ça vient
4. Le lieu et les gens
5. Réserver, venir, horaires complets

Pages : une seule suffit souvent.

**Hôtel, gîte, chambre d'hôtes** (« est-ce que j'y serai bien, à quel prix ? »)
1. La vue ou la plus belle pièce, et le bouton pour réserver
2. Les chambres, chacune avec sa photo et son prix
3. Le petit déjeuner et la table
4. Autour : ce qu'on fait à pied, en vélo, en voiture
5. Accès, heures d'arrivée, réserver

Pages : accueil, une page par chambre, alentours, réservation.

**Industrie ou service aux entreprises** (« ont-ils déjà fait ça pour quelqu'un comme moi ? »)
1. Une réalisation ou l'atelier en grand, ce qu'on fait et pour qui
2. Deux ou trois réalisations avec le problème et le résultat
3. Les savoir-faire, avec machines et gestes en photo
4. La méthode et les délais
5. Les personnes, avec nom et rôle
6. Contact direct avec la bonne personne

Pages : accueil, savoir-faire, réalisations, entreprise et recrutement, contact.

À éviter partout en ouverture : slogan seul, « Bienvenue », « Qui sommes-nous », nos valeurs en trois icônes.
