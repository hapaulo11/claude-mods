---
name: site-ia
description: Rendre un site (PELION ou client) facile à comprendre et à recommander pour Google et pour les assistants IA (ChatGPT, Claude, Perplexity, Gemini). À utiliser quand on crée un site, quand on améliore le référencement, ou quand on parle de « GEO » ou de « référencement IA ».
---

# Site recommandé par les IA

But : quand quelqu'un demande à une IA « un électricien à Rouen » ou « une agence pour automatiser mes devis en Normandie », elle doit trouver, comprendre et citer le site.

## 1. Le texte doit être lisible sans JavaScript
Beaucoup de robots IA ne lancent pas le JavaScript. Les informations clés (métier, services, ville, contact) doivent être écrites dans le HTML, pas seulement affichées par un script.

## 2. Données entreprise (JSON-LD)
Dans le `<head>` de l'accueil, un bloc `application/ld+json` avec uniquement des faits vérifiés :
- type précis (`ProfessionalService`, `LocalBusiness`, `Plumber`, `Electrician`...), nom, url, logo, description ;
- téléphone et e-mail ; adresse seulement si l'entreprise en a une ;
- `areaServed` avec les vraies communes ; `hasOfferCatalog` avec les vrais services ;
- `founder` si les noms sont publics sur le site ;
- `sameAs` vers la fiche Google, Facebook, LinkedIn quand elles existent.
Vérifier que le JSON est valide avant de publier.

## 3. Fichier `llms.txt` à la racine
Un résumé en texte simple : qui, quoi, où, comment ça se passe, contact, liens des pages. Rien qui ne soit pas déjà sur le site.

## 4. Contenu qui répond aux questions
- Une page ou une section par service, avec la ville dans le titre.
- Une FAQ avec de vraies questions de clients (prix, délais, zone, garanties) et de vraies réponses du client, plus le bloc `FAQPage` en JSON-LD.
- Des chiffres et des faits concrets plutôt que des slogans.

## 5. Présence hors du site
Ce que les IA croisent pour décider qui recommander :
- Fiche Google Business Profile complète, avec avis réels.
- Annuaires sérieux (Pages Jaunes, annuaires métiers, CCI, Qualibat ou RGE si c'est le cas).
- Même nom, même téléphone, même adresse partout.

## 6. Technique
`robots.txt` qui n'interdit pas les robots (GPTBot, ClaudeBot, PerplexityBot, Google-Extended), `sitemap.xml` à jour, balise canonique sur chaque page, site rapide sur mobile.

## 7. Vérifier
Publier d'abord sur un aperçu Vercel, contrôler `/llms.txt` et le JSON-LD, puis demander l'accord de Paul avant la mise en ligne.

## Corrections
Si Paul corrige un résultat obtenu avec ce skill, appliquer aussi le skill `ameliorer-skills` pour mettre ce fichier à jour.
