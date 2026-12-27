# Avancement

Mod Claude Code qui affiche une barre d'avancement au-dessus de la zone de saisie : nombre d'étapes faites sur le total, et l'étape en cours. Quand tout est fini, la barre passe au vert avec un bouton « Effacer ». Le mod compacte aussi la conversation tout seul quand elle dépasse environ 400 000 tokens, en gardant les décisions, les fichiers modifiés et ce qui reste à faire.

## Installation

```
/plugin install avancement --marketplace hapaulo11/claude-mods
```

Répondre `y` pour ajouter la marketplace, puis choisir la portée « user » pour l'avoir dans toutes les sessions.

## Skills PELION

Le mod ajoute aussi ces skills, chargés automatiquement quand le sujet arrive :

- `gros-projet` : découpe d'un gros chantier en étapes, relecture par un second agent en lecture seule, deux feux verts avant de coder et avant la mise en ligne.
- `site-artisan` : méthode pour créer le site vitrine d'un artisan, des infos à demander au client jusqu'aux vérifications finales (avec idées de fond 3D dans `fond-3d.md`).
- `styles-vitrine` : catalogue des styles de sites vitrines que Paul aime, avec la recette pour refaire chacun, enrichi à chaque nouvelle inspiration.
- `beau-site` : la méthode pour fabriquer un site riche et vivant, tirée de 37 sites de fin 2026 (photos, texte sur image, ordre des blocs par métier, morceaux de code), avec `regarder.cjs`, un script qui fait des captures écran par écran et signale les défauts.
- `site-sans-ia` : les 20 tics qui trahissent un site « fait par l'IA » et quoi faire à la place, avec la vérification avant livraison.
- `site-ia` : rendre un site facile à recommander par Google et par les assistants IA (texte lisible sans JavaScript, données entreprise, fiches Google, PagesJaunes et Bing).
- `suivi-sites` : suivi mensuel du référencement, des IA et des demandes de chaque site, dans l'onglet « Sites » du QG.
- `avis-google` : agent qui lit les avis Google, repère les urgences et prépare des brouillons de réponse, sans jamais publier.
- `ameliorer-skills` : quand Paul corrige un résultat, le skill concerné est mis à jour tout seul (commit sur `main`) pour que la correction serve la prochaine fois.
- `contrat-ia` : ne jamais garantir un résultat d'IA à 100 % dans un devis ou un contrat, vendre l'installation, la formation et le suivi.

## Skills repris d'autres projets (vérifiés le 29/11/2026)

Copiés tels quels, uniquement des fichiers de texte, sans script ni connexion à un service :

- `threejs-fundamentals`, `threejs-materials`, `threejs-lighting`, `threejs-shaders`, `threejs-performance`, `threejs-react-three-fiber`, `threejs-interaction` : vraie 3D sur le web (fonds de site, visualisations). Source : CloudAI-X/threejs-skills, licence MIT (fichier LICENSE dans chaque dossier).
- `frontend-design` : direction visuelle des pages. Source : anthropics/claude-plugins-official, licence Apache 2.0 (LICENSE.txt dans le dossier).
