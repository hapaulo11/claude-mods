# Avancement

Mod Claude Code qui affiche une barre d'avancement au-dessus de la zone de saisie : nombre d'étapes faites sur le total, et l'étape en cours. Quand tout est fini, la barre passe au vert avec un bouton « Effacer ». Le mod compacte aussi la conversation tout seul quand elle dépasse environ 400 000 tokens, en gardant les décisions, les fichiers modifiés et ce qui reste à faire.

## Installation

```
/plugin install avancement --marketplace hapaulo11/claude-mods
```

Répondre `y` pour ajouter la marketplace, puis choisir la portée « user » pour l'avoir dans toutes les sessions.

## Skills PELION

Le mod ajoute aussi six skills, chargés automatiquement quand le sujet arrive :

- `gros-projet` : découpe d'un gros chantier en étapes, relecture par un second agent en lecture seule, deux feux verts avant de coder et avant la mise en ligne.
- `site-artisan` : méthode pour créer le site vitrine d'un artisan, des infos à demander au client jusqu'aux vérifications finales.
- `site-ia` : rendre un site facile à recommander par Google et par les assistants IA (données entreprise, `llms.txt`, FAQ, fiche Google).
- `avis-google` : agent qui lit les avis Google, repère les urgences et prépare des brouillons de réponse, sans jamais publier.
- `ameliorer-skills` : quand Paul corrige un résultat, le skill concerné est mis à jour tout seul (commit sur `main`) pour que la correction serve la prochaine fois.
- `contrat-ia` : ne jamais garantir un résultat d'IA à 100 % dans un devis ou un contrat, vendre l'installation, la formation et le suivi.
