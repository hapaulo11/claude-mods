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

## 3. Ce qui ne sert à rien
Ne pas le vendre ni passer du temps dessus :
- `llms.txt` : Google l'ignore ([guide Google](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), 02/12/2026) et 97 % de ces fichiers ne sont jamais demandés ([Ahrefs](https://ahrefs.com/blog/llmstxt-study/), 137 210 sites, 06/2026).
- Le bloc `FAQPage` en JSON-LD : Google ne l'affiche plus depuis mai 2026, et ajouter des données structurées n'augmente pas les citations ([Ahrefs](https://ahrefs.com/blog/schema-ai-citations/), 05/2026). De vraies questions visibles dans la page restent utiles.
- Textes découpés « pour l'IA », pages de villes copiées, abonnements de suivi IA.

## 4. Contenu qui répond aux questions
- Une page ou une section par service, avec la ville dans le titre.
- De vraies questions de clients (prix, délais, zone, garanties) et de vraies réponses du client, visibles dans la page.
- Deux pages solides valent mieux que cinq pages creuses : publier une page quand son contenu vrai existe (exemple, prix, délai).
- Des chiffres et des faits concrets plutôt que des slogans.

## 5. Présence hors du site
Ce que les IA croisent pour décider qui recommander :
- Fiche Google Business Profile complète, avec avis réels. Adresse cachée si l'entreprise ne reçoit personne.
- PagesJaunes (gratuit) et Bing Places (peut reprendre la fiche Google).
- Annuaires sérieux (annuaires métiers, CCI, Qualibat ou RGE si c'est le cas).
- Même nom, même téléphone, même adresse partout.

## 6. Technique
`robots.txt` qui laisse passer les robots de recherche (Googlebot, Bingbot, OAI-SearchBot, Claude-SearchBot, PerplexityBot). GPTBot, ClaudeBot et Google-Extended servent surtout à l'entraînement : choix du client, sans effet sur la recherche Google. Puis `sitemap.xml` à jour, balise canonique sur chaque page, site rapide sur mobile.

## 7. Vérifier
Publier d'abord sur un aperçu Vercel, lancer `node outils/controle.mjs <adresse>` (dépôt pelion-prospects) jusqu'à ne plus avoir de point bloquant, puis demander l'accord de Paul avant la mise en ligne. Une note SEO de 100 dans Lighthouse ne prouve pas que les IA lisent la page.

## 8. Après la mise en ligne
Search Console et Bing Webmaster Tools, indexation demandée, puis skill `suivi-sites` chaque mois. Ne jamais promettre une place ou une citation.

## Corrections
Si Paul corrige un résultat obtenu avec ce skill, appliquer aussi le skill `ameliorer-skills` pour mettre ce fichier à jour.
