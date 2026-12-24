---
name: ameliorer-skills
description: À utiliser AUTOMATIQUEMENT dès que Paul corrige, recadre ou refuse un résultat produit avec un skill PELION (gros-projet, beau-site, site-artisan, site-ia, avis-google, contrat-ia ou un futur skill de ce mod), par exemple « non pas comme ça », « c'est moche », « il manque », « la prochaine fois fais... », « corrige ». Met à jour le skill concerné pour que la correction serve aussi la prochaine fois.
---

# Les skills PELION apprennent des corrections de Paul

Les skills vivent dans le dépôt public `hapaulo11/claude-mods`, dossier `skills/`. Chaque nouvelle session les réinstalle depuis la branche `main`.

## Quand
Paul demande une correction sur un travail fait en suivant un skill PELION, ou donne une règle valable pour la suite.

## Comment
1. D'abord, corriger le travail demandé.
2. Ensuite, se demander : cette correction vaut-elle pour les prochaines fois ? Si c'est un détail propre à ce client ou à cette fois-ci, ne rien changer au skill.
3. Si oui : ouvrir le `SKILL.md` concerné (dépôt `hapaulo11/claude-mods`, à ajouter à la session et cloner si besoin) et intégrer la règle à l'endroit logique, en une ou deux phrases claires. Remplacer une règle devenue fausse plutôt que d'empiler des contradictions. Garder le fichier court.
4. Augmenter le dernier chiffre de `version` dans `.claude-plugin/plugin.json` (ex. 0.3.0 → 0.3.1).
5. Commit signé hapaulo11 (`git config user.name hapaulo11`, e-mail `287089528+hapaulo11@users.noreply.github.com`), message en français qui dit la règle ajoutée, puis push sur `main`.
6. Dire à Paul en une ligne : « J'ai ajouté au skill X : [la règle]. » Il peut dire « annule » : on retire la règle de la même façon.

## Interdits
- Aucun nom de client, numéro, adresse, prix ou information privée dans un skill : le dépôt est public. Écrire la règle de façon générale.
- Aucune clé ni mot de passe.
- Ne jamais supprimer un skill ni réécrire tout un fichier sans l'accord de Paul.

## Nouveau skill
Si Paul refait plusieurs fois le même genre de tâche réussie sans skill, proposer d'en créer un dans `skills/<nom>/SKILL.md`, avec une `description` qui dit quand l'utiliser.
