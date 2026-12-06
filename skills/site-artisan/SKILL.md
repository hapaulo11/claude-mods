---
name: site-artisan
description: Méthode PELION pour créer ou refaire le site vitrine d'un artisan, d'une petite entreprise ou d'une PME industrielle (BTP, industrie, commerce, services). À utiliser dès qu'on démarre un nouveau site client ou une maquette, même rapide.
---

# Nouveau site artisan

## 1. Avant de coder : les infos du client
Rassembler, et ne rien inventer : ce qui manque, on le laisse de côté et on le demande à Paul.
- Point de départ : le lien Google Maps de la fiche du client. On y relève nom, adresse, téléphone, horaires, catégorie, avis réels et photos, puis on fait confirmer chaque info par le client.
- Nom exact, métier, ville et zone d'intervention (communes réelles).
- Téléphone, e-mail, adresse si le client en a une (sinon aucune adresse).
- SIRET et forme juridique (pour les mentions légales).
- Services réellement proposés, photos de chantiers, logo, couleurs.
- Avis clients réels (Google) et certifications réelles (RGE, Qualibat...), jamais supposés.
- Accord écrit du client pour la mise en ligne.

## 2. Structure type
- Accueil : ce que fait l'entreprise en une phrase, la zone, un bouton d'appel et un bouton devis visibles tout de suite.
- Services : une section ou une page par service, avec la ville dans le titre (ex. « Rénovation de salle de bain à Rouen »).
- Réalisations : photos réelles avant/après.
- Contact : formulaire vers l'adresse du client, téléphone cliquable. FormSubmit était en panne en novembre 2026 (lien d'activation qui ne répond pas) : préférer Web3Forms (gratuit, clé à créer par Paul ou le client sur web3forms.com ; cette clé est publique par conception). Si l'envoi échoue, ouvrir la messagerie du visiteur avec la demande, comme sur pelion-vitrine.
- Mentions légales et page 404.
- En bas de page : « Site réalisé par PELION » avec un lien vers https://www.pelion-normandie.fr.

## 3. Technique (comme pelion-vitrine)
- Site statique simple, relié à un dépôt GitHub hapaulo11 : chaque push sur `main` met le site à jour.
- Hébergement : l'offre gratuite Hobby de Vercel est réservée à un usage personnel ou non commercial (conditions Vercel, section 4). Pour un site client, demander à Paul : Cloudflare Pages (gratuit, 100 sites par compte) ou Vercel Pro (payant). Pendant la maquette, un aperçu Vercel suffit.
- Commits signés hapaulo11 (`git config user.name hapaulo11`, e-mail `287089528+hapaulo11@users.noreply.github.com`).
- Version téléphone dans un bloc `@media (max-width: 700px)`, testée à 390 px de large.
- Aucune clé ni mot de passe dans le dépôt.
- Fond 3D seulement si ça raconte le métier : voir `fond-3d.md` dans ce dossier.

## 4. Référencement (Google et IA)
Appliquer le skill `site-ia` : balises titre et description, canonique, `sitemap.xml`, `robots.txt`, données entreprise (JSON-LD de type `LocalBusiness` ou plus précis, ex. `Plumber`, `Electrician`, `RoofingContractor`), fichier `llms.txt`, FAQ avec de vraies réponses du client.

## 5. Style et textes
Appliquer les skills `site-sans-ia` et `frontend-design` avant d'écrire la toute première version, même pour une maquette rapide, puis `site-sans-ia` pour la relecture finale (au plus 2 des 20 tics). Une maquette faite « de tête » (surtitres, 01-02-03, bandeau de gros chiffres, tout en cartes, flèches) a été jugée « trop IA » et refusée. Paul veut un site classique et haut de gamme, comme celui d'une belle entreprise du secteur : grandes photos, typographie sobre et moderne, beaucoup d'espace, coins légèrement arrondis. Pas de concept graphique original : une page d'accueil construite autour d'un schéma technique a été jugée très moche.
Naturels, comme si l'artisan parlait. Pas de tournures « IA », pas de tirets longs, pas de superlatifs creux (« leader », « excellence »).

## 6. Avant de dire que c'est fini
- Aperçu en ligne vérifié sur ordinateur et téléphone (capture à 390 px).
- Aucun lien ni image cassé, formulaire testé.
- Résumé à Paul : ce qui est fait, ce qui manque (infos à demander au client), puis attendre son accord avant de relier le domaine ou d'envoyer au client.
- Une fois le site fini, noter ce qui a été appris ici pour améliorer ce skill.

## Corrections
Si Paul corrige un résultat obtenu avec ce skill, appliquer aussi le skill `ameliorer-skills` pour mettre ce fichier à jour.
