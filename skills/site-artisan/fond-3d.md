# Fond 3D pour un site vitrine (option)

À proposer seulement si ça raconte le métier du client (BTP, transport, industrie). Sinon une bonne photo vaut mieux. Utiliser les skills `threejs-*` pour le code.

## Idées qui marchent (repérées sur un site de BTP)
1. **Une lettre du logo devient un objet réel** : le I d'un nom devient une poutre que la grue soulève.
2. **Le crochet suit le défilement** : longueur du câble = mélange entre court et long selon l'avancée `p` (de 0 à 1) dans la page. Petit balancement : `rotation.z = sin(temps × 2) × 0.03`.
3. **Écran coupé en deux** : en haut l'objet 3D (le camion), en bas le contenu qui défile de côté (`translateX = -p × (largeur de la piste - 100vw)`). La page devient la route.
4. **Roues crédibles** : rotation = distance parcourue / rayon de la roue. Une mauvaise vitesse et ça fait faux.
5. **Passage d'une section à l'autre** : la caméra passe derrière le camion, les portes s'ouvrent (110°), on traverse le conteneur ; on change de section pendant qu'il fait noir dedans.
6. **Chantier en accéléré** : au moins 5 photos de la même rue, même angle, à des dates différentes, en fondu selon le défilement.
7. **Compteur de jours** : `jour = arrondi(1 + p × durée)`, avec les grandes phases du chantier marquées à des jours fixes.
8. **Choix d'étage** : des bandes invisibles sur la tour ; au survol l'étage s'éclaire (« Niveau 07 »), au clic on entre.

## Règles
- Le texte et les boutons restent lisibles et cliquables sans la 3D (si WebGL manque, une image fixe prend le relais).
- Pause quand l'onglet est caché ou la scène hors écran ; rien si le visiteur demande moins d'animations.
- Chargement après le reste de la page ; vérifier sur téléphone (390 px) que ça reste fluide.
- Ces animations au défilement comptent comme un tic du skill `site-sans-ia` : une seule idée forte par site, pas toutes.
