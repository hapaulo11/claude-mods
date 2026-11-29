---
name: gros-projet
description: Méthode pour un gros chantier de code (logiciel métier, migration, reprise d'un vieux projet, au moins 3 livrables ou plusieurs fichiers). Découpe en étapes, relecture par un second agent en lecture seule, deux feux verts de Paul. Ne pas utiliser pour une petite demande claire.
---

# Méthode gros projet

Pour un petit changement, travailler directement. Cette méthode sert quand il y a au moins 3 livrables, plusieurs fichiers touchés, ou quelque chose de difficile à défaire.

## 1. Plan et premier feu vert
- Écrire un plan de 5 lignes maximum : le but, les étapes, ce qui part en ligne.
- Découper en étapes courtes. Chaque étape livre un morceau qui marche et qu'on peut vérifier (build qui passe, page qui s'affiche, test qui réussit).
- Poser d'abord les fondations (base de données, comptes, design commun), puis le reste.
- Créer une tâche par étape dans la liste de tâches (titres de 3 ou 4 mots).
- **Attendre le « go » de Paul avant d'écrire du code.**

## 2. Exécution
- Une étape à la fois, petits commits signés hapaulo11 avec un message clair en français.
- Des étapes indépendantes (qui ne touchent pas les mêmes fichiers) peuvent partir en parallèle dans des sous-agents, chacun dans sa propre copie (worktree).
- Choix du modèle : modèle principal pour le plan, la sécurité, les paiements et ce qui est délicat ; Sonnet pour exécuter un plan clair, les tests et les textes ; Haiku pour chercher, lire et vérifier.
- Si une étape échoue deux fois de la même façon : s'arrêter et expliquer à Paul ce qui bloque.

## 3. Relecture
- Après chaque étape importante, lancer un sous-agent relecteur **en lecture seule** (type Explore ou Plan, aucun outil d'écriture).
- Il vérifie : ça fait ce qui est demandé, rien d'autre n'a été cassé, aucune clé ni mot de passe dans le code, le travail d'Émile ou de Lohan n'est pas écrasé.
- S'il trouve un problème : corriger, puis relire de nouveau.

## 4. Second feu vert et mise en ligne
- Assembler, lancer le build et les tests, vérifier le rendu (ordinateur et téléphone à 390 px).
- Résumer à Paul en quelques lignes : ce qui change, ce qui a été vérifié, ce qui reste.
- **Attendre le second « go » de Paul avant de pousser en production.**
- Après la mise en ligne, vérifier le site en ligne, pas seulement en local.

## Corrections
Si Paul corrige un résultat obtenu avec ce skill, appliquer aussi le skill `ameliorer-skills` pour mettre ce fichier à jour.
