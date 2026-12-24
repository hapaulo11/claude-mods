---
name: suivi-sites
description: Gérer dans la durée le référencement (Google et IA), les chiffres et les demandes des sites de PELION et de ses clients, avec l'onglet « Sites » du QG. À utiliser pour le suivi mensuel d'un site, avant et après une mise en ligne, pour un relevé Google ou IA, ou quand Paul demande « où en est le référencement ».
---

# Suivi des sites

Tout se note dans l'onglet **Sites** du QG (pelion-prospects.vercel.app). Créer ou corriger un site : skills `site-artisan` et `site-ia`. Ici, on gère ce qui vient ensuite.

## Les données
- Lire : `GET /api/data`, puis `config.sites.liste`. Garder `config.sites._etag`. Si `config.sites` n'existe pas encore, demander à Paul d'ouvrir l'onglet et de cocher une case : la liste de départ s'enregistre.
- Écrire : `PUT /api/config` avec `{"name":"sites","etag":<_etag lu>,"data":{"liste":[…liste complète…]}}`. Réponse 409 : relire, refaire la modification, renvoyer. **Jamais `force`.** Une seule écriture à la fin, pas une par ligne.
- Un site : `mesures` [{mois AAAA-MM, affichages, clics, pages_ok, pages_total, demandes, signees, note, date, par}], `recherches` [{id, texte, marque, releves [{date, place}]}], `ia` [{date, outil, presents, essais}], `taches` [{id, texte, qui, fait {date, par}}], `faits` {point : {date, par}}, `controles`.
- `place` : 1 à 10, ou 0 si absent de la première page. **Une valeur inconnue reste `null` ou n'est pas ajoutée.** Zéro veut dire « vérifié, il n'y en a pas ».

## Chaque mois, par site (environ 20 minutes)
1. **Contrôle** : bouton « Contrôler », ou `POST /api/controle-site` `{"id":…}`. Un point bloquant passe avant tout le reste.
2. **Search Console**, mois complet précédent : affichages, clics, pages indexées.
3. **Demandes** : reçues et signées. Les compter dans la boîte mail, demander au client ce qui a été signé. Ne pas deviner.
4. **Recherches Google** suivies : une fois chacune, fenêtre privée, sans les publicités. Vérification anti-robot : s'arrêter et le dire.
5. **IA**, tous les 90 jours seulement : 10 questions fixes sans le nom de l'entreprise, 5 essais chacune sur plusieurs jours, conversation neuve.
6. **Décider** : trois actions au plus, avec un nom en face, ajoutées dans `taches`.
7. **Rapport** : bouton « Rapport du mois », relu, montré à Paul. Aucun envoi au client sans son accord.

## Lire les chiffres
| On voit | On regarde |
|---|---|
| Aucune page nouvelle dans Google après 30 jours | liens lisibles, plan du site, contrôle |
| Des affichages, peu de clics | titre et description de la page |
| Des clics, pas de demandes | bouton, formulaire, preuve près du bouton, prix |
| Des demandes, rien de signé | délai de réponse, type de clients attirés |
| Une page jamais affichée après 90 jours | la réécrire ou la réunir avec une autre |

Avec peu de visites, on observe, on ne prouve pas. Une hausse de quelques clics n'est pas un résultat.

## Avant et après une mise en ligne
- Avant : `node outils/controle.mjs <adresse de test>` dans pelion-prospects, sans point bloquant. Anciennes adresses redirigées, fichier de validation Google conservé.
- Le jour même : plan du site envoyé, indexation demandée pour les pages importantes, relevé de départ noté.
- Ensuite : relevés à 30, 60 et 90 jours, puis chaque mois.

## Interdits
Promettre une place, un nombre de demandes ou une citation par une IA. Faux avis, avis achetés, tri des mécontents, fausse adresse, pages de villes copiées, achat de liens. Modifier un site, publier, créer un compte ou dépenser sans l'accord de Paul.

## Corrections
Si Paul corrige un résultat obtenu avec ce skill, appliquer aussi le skill `ameliorer-skills`.
