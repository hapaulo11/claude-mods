---
name: avis-google
description: Agent qui lit les nouveaux avis Google d'une entreprise (PELION ou client), les classe et prépare des brouillons de réponse. À utiliser quand on parle d'avis Google, de réputation, de réponses aux avis, ou pour monter cette offre chez un client.
---

# Agent avis Google

## Ce qu'il fait
1. Récupère les avis récents de la fiche Google de l'entreprise.
2. Pour chaque nouvel avis : note, date, auteur, thème (accueil, délai, prix, qualité du travail, propreté du chantier...), urgence.
3. Urgent = note de 1 ou 2, ou mot grave (arnaque, danger, malfaçon, remboursement) : il prévient tout de suite.
4. Prépare un brouillon de réponse par avis. **Il ne publie jamais rien** : le client ou Paul valide et publie lui-même.
5. Range le tout dans un tableau (Google Sheets ou fichier) : identifiant de l'avis, date, note, thème, urgence, brouillon, statut.
6. Si un avis est illisible ou ambigu, il le signale au lieu d'inventer.

## Outils
- Récupération des avis : Apify (acteur Google Maps Reviews), avec la clé enregistrée dans les « Network secrets » de l'environnement, jamais dans un fichier. Prévenir Paul avant tout ce qui consomme des crédits payants.
- Alternative officielle : l'API Google Business Profile, si le client nous donne l'accès à sa fiche.

## Règles des brouillons
- Courts, polis, signés au nom de l'entreprise, en remerciant par le prénom si l'auteur en donne un.
- Avis négatif : reconnaître, ne jamais contredire sèchement, proposer d'en parler par téléphone, aucune donnée personnelle du client.
- Pas de tirets longs ni de formules toutes faites. Chaque réponse doit être différente.

## Déclenchement
Manuel au début (« regarde les avis de X »). Une fois fiable, une tâche planifiée chaque matin.

## Vendre l'offre
Appliquer le skill `contrat-ia` : on vend l'installation, le réglage et le suivi, pas une réponse parfaite à chaque avis.

## Test
1. D'abord sur 20 avis réels d'une fiche publique, sans rien publier.
2. Vérifier à la main 5 brouillons et le classement des urgences.
3. Ensuite seulement, proposer au client.

## Corrections
Si Paul corrige un résultat obtenu avec ce skill, appliquer aussi le skill `ameliorer-skills` pour mettre ce fichier à jour.
