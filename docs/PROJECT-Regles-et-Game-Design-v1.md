# PROJECT - Règles & Game Design - Version 1.0

**Date de référence : 17/08/2026**

Document officiel décrivant l'état implémenté du prototype web.

## A. Présentation du jeu
PROJECT est un jeu de société numérique compétitif sur la vie d'une société de production audiovisuelle. Une partie couvre 12 ou 24 mois. Les participants se disputent un projet visible en mode Découverte ou trois en mode Standard, utilisent leur réseau, saisissent des opportunités et perturbent la concurrence. Le jeu accepte 2 à 24 participants techniques, humains et bots confondus. Chacun peut réaliser jusqu'à deux actions par mois.

## B. Objectif
À la fin du dernier mois choisi (12 ou 24), le studio ayant généré le chiffre d'affaires (CA) le plus élevé gagne. Le nombre de contrats remportés est une statistique secondaire. En cas d'égalité de CA, le plus grand nombre de contrats départage les joueurs ; si l'égalité persiste, les joueurs concernés sont ex aequo.

## C. Structure d'une partie
Une partie comporte 12 ou 24 mois. Un mois est un tour complet de table. Chaque participant actif peut effectuer jusqu'à deux actions consécutives, puis termine son tour. Ces actions ne sont pas obligatoires : il peut passer immédiatement ou après une seule action. Le mois suivant commence uniquement lorsque tous les participants ont joué ou passé. La partie se termine après le tour du dernier participant du dernier mois choisi.

## D. Déroulé détaillé d'un tour
Chaque joueur peut effectuer jusqu'à 2 actions par mois. Il peut décider de terminer son tour avant d'avoir utilisé toutes ses actions afin de conserver ses cartes pour les mois suivants. Une carte jouée est résolue entièrement ; les cartes non jouées restent en main. Le bouton Passer mon tour termine immédiatement le tour mensuel du joueur après une confirmation légère. Un joueur peut consacrer ses deux Opportunités de progression au même projet, progresser sur deux projets différents, combiner progression, Imprévu et Atout, ou passer.

Un Imprévu ne peut cibler un joueur sur un projet que si ce joueur y possède déjà au moins 1 point de progression. Une cible à zéro n'est donc jamais proposée par l'interface ni choisie par une IA, et le moteur refuse également toute tentative invalide.

## Exemple à trois joueurs
JANVIER : Lucas joue une action puis passe ; Emma joue deux actions ; Hugo passe directement. Le mois ne change pas après Lucas ni Emma. Lorsque Hugo termine, tout le monde a achevé janvier et FÉVRIER commence.

## E. Familles de cartes
Mandats/Projets : objectifs communs visibles qui versent du CA. Opportunités : cartes positives jouées sur un projet, généralement +1 à +5. Imprévus : interaction négative ciblée, limitée et non bloquante, généralement -1 à -5. Atouts : outils rares de protection, pioche, copie, renouvellement ou optimisation. Toutes les cartes jouées consomment une action.

## F. Projets
Le mode Découverte présente un projet actif et une IA accessible. Le mode Standard présente trois projets actifs et davantage de choix stratégiques. Chaque joueur conserve sa progression propre sur chacun. Lorsqu'un joueur atteint ou dépasse l'objectif, il remporte immédiatement le CA, le projet est remplacé et les progressions liées à l'ancien projet sont retirées. Au dernier mois, les projets inachevés ne rapportent rien. Les objectifs sont répartis entre petits (4-5), moyens (7-8) et gros mandats (10-12).

## G. Score et victoire
Le classement est trié d'abord par CA décroissant, puis par nombre de projets remportés. Ce même ordre est utilisé à l'écran de résultat. Le classement saisonnier en ligne est distinct : il agrège les résultats classés enregistrés dans Supabase.

## H. Bots
Les bots occupent les mêmes sièges que les humains, disposent des mêmes mains et respectent la limite de zéro à deux actions par mois. Après chaque action, l'IA réévalue le plateau et peut jouer de nouveau sur le même projet, en choisir un autre ou passer. Si aucune action légale ou raisonnable n'est disponible, elle passe automatiquement. Chaque bot reçoit à la création de la partie un vrai prénom humain aléatoire, normalement unique dans la partie, qu'il conserve jusqu'aux résultats.

## I. Multijoueur
Les salons privés utilisent Supabase pour l'authentification, les membres, l'état de partie versionné, le temps réel et le classement. L'hôte peut ajouter des bots et retirer un participant inactif afin d'éviter un blocage de rotation. La capacité applicative est centralisée dans config/game.ts (24 actuellement) et la contrainte de base correspondante est documentée dans la migration SQL.

## J. Interface
L'accueil privilégie l'identité du jeu et place le classement global compact à droite. Le lobby gère humains et bots. Le plateau affiche un ou trois projets selon le mode, avec barres de progression par joueur. La main, le mois, le nombre d'actions disponibles, le bouton secondaire Passer mon tour, le joueur actif et le CA sont visibles. Lorsqu'un participant joue, la carte réelle apparaît dans une composition verticale ou latérale sans chevauchement : auteur, carte, conséquence en langage naturel, puis phrase éditoriale propre à la carte. La cible est simultanément surlignée. L'action suivante ne commence qu'après la disparition de cette présentation. Un réglage permet des animations normales ou rapides. L'historique conserve le titre, la conséquence et la phrase éditoriale.

Les effets qui survivent à la résolution immédiate sont affichés directement sous leur cible. Une protection de projet se trouve donc uniquement sous le projet choisi et ne s'applique pas aux autres projets. Chaque vignette est cliquable et ouvre la carte complète, son texte exact, son auteur et sa durée : nombre de mois restants, fin du mois, prochain tour ou prochaine utilisation. Une durée exprimée en mois ne diminue qu'après un tour complet de tous les participants. À expiration ou utilisation, la vignette disparaît et l'historique enregistre la fin de l'effet.

## K. Direction artistique
La direction artistique associe bleu nuit, menthe, corail et or, avec une illustration éditoriale chaleureuse et légèrement géométrique. Chaque carte possède une scène propre, sans texte intégré : personnages, matériel et situation doivent rendre le contexte compréhensible avant lecture. Les futures illustrations doivent conserver cadrage 3:2, lumière cinématographique, grain discret et lisibilité en petite taille.

## L. PROJECT - Règles en 2 minutes
Révélez un projet en Découverte ou trois en Standard. Chaque mois, chaque participant peut jouer jusqu'à deux cartes ou passer afin de conserver sa main. Une Opportunité fait avancer votre studio ; un Imprévu ralentit un rival ; un Atout protège ou optimise. Les deux Opportunités d’un même tour peuvent viser le même projet. Atteignez l'objectif d'un projet pour encaisser son CA et le remplacer. Le mois avance après le tour de tous les participants. À la fin des 12 ou 24 mois choisis, le plus grand CA gagne.

## M. Historique des décisions actées
La victoire à 10 contrats est abandonnée. Une partie dure 12 ou 24 mois. Un mois correspond au tour complet de tous les participants actifs. Chaque joueur dispose de zéro à deux actions par mois et peut passer pour conserver ses cartes. La victoire dépend du CA. Le mode Découverte utilise un projet ; le Standard en utilise trois. Les bots peuvent passer et portent des prénoms humains aléatoires. La capacité joueurs/bots est élevée et centralisée. Le catalogue officiel comprend 110 cartes uniques et chaque carte possède une illustration contextualisée.

## N. Points de playtest
À surveiller : durée réelle au-delà de 8 participants ; fréquence des Atouts de pioche ; avantage du premier joueur ; valeur relative des projets 10-12 ; impact des Imprévus dans les grandes tables ; efficacité des trois personnalités de bots. Ces points ne changent pas les règles officielles et nécessitent des sessions mesurées.

## Catalogue officiel des cartes
| Famille | Nombre |
|---|---:|
| Mandats / Projets | 30 |
| Opportunités | 30 |
| Imprévus | 30 |
| Atouts | 20 |
| **TOTAL** | **110** |

### Mandats / Projets
#### P1 - Capsule réseaux sociaux
- Objectif : 5 | CA : 12 000 €
- Description : Verticale, rapide, déjà attendue pour hier.
- Rôle stratégique : contrat rapide.
- Illustration : scène éditoriale représentant capsule réseaux sociaux.

#### P2 - Interview dirigeant
- Objectif : 5 | CA : 18 000 €
- Description : Trois questions, douze validations.
- Rôle stratégique : contrat rapide.
- Illustration : scène éditoriale représentant interview dirigeant.

#### P3 - Aftermovie interne
- Objectif : 5 | CA : 22 000 €
- Description : Faire ressentir l’énergie sans montrer le buffet.
- Rôle stratégique : contrat rapide.
- Illustration : scène éditoriale représentant aftermovie interne.

#### P4 - Tutoriel produit
- Objectif : 5 | CA : 24 000 €
- Description : Simple à comprendre, précis à tourner.
- Rôle stratégique : contrat rapide.
- Illustration : scène éditoriale représentant tutoriel produit.

#### P5 - Teaser événement
- Objectif : 5 | CA : 26 000 €
- Description : Trente secondes pour donner très envie.
- Rôle stratégique : contrat rapide.
- Illustration : scène éditoriale représentant teaser événement.

#### P6 - Film marque employeur
- Objectif : 7 | CA : 38 000 €
- Description : La culture d’entreprise en 120 secondes.
- Rôle stratégique : engagement intermédiaire.
- Illustration : scène éditoriale représentant film marque employeur.

#### P7 - Reportage usine
- Objectif : 7 | CA : 42 000 €
- Description : Casque, chaussures et plan de circulation.
- Rôle stratégique : engagement intermédiaire.
- Illustration : scène éditoriale représentant reportage usine.

#### P8 - Film produit
- Objectif : 7 | CA : 45 000 €
- Description : Chaque reflet compte.
- Rôle stratégique : engagement intermédiaire.
- Illustration : scène éditoriale représentant film produit.

#### P9 - Émission plateau
- Objectif : 7 | CA : 52 000 €
- Description : Trois caméras et aucun droit à l’ennui.
- Rôle stratégique : engagement intermédiaire.
- Illustration : scène éditoriale représentant émission plateau.

#### P10 - Film institutionnel
- Objectif : 7 | CA : 65 000 €
- Description : Une entreprise entière dans un seul récit.
- Rôle stratégique : engagement intermédiaire.
- Illustration : scène éditoriale représentant film institutionnel.

#### P11 - Publicité TV
- Objectif : 10 | CA : 80 000 €
- Description : Trente secondes, cinquante personnes, un détail.
- Rôle stratégique : pari majeur à forte valeur.
- Illustration : scène éditoriale représentant publicité tv.

#### P12 - Film manifeste
- Objectif : 10 | CA : 90 000 €
- Description : Des valeurs, une voix, une signature.
- Rôle stratégique : pari majeur à forte valeur.
- Illustration : scène éditoriale représentant film manifeste.

#### P13 - Série digitale
- Objectif : 10 | CA : 100 000 €
- Description : Un concept fort, puis neuf épisodes.
- Rôle stratégique : pari majeur à forte valeur.
- Illustration : scène éditoriale représentant série digitale.

#### P14 - Campagne internationale
- Objectif : 10 | CA : 120 000 €
- Description : Un film, huit pays, quatorze versions.
- Rôle stratégique : pari majeur à forte valeur.
- Illustration : scène éditoriale représentant campagne internationale.

#### P15 - Film TV
- Objectif : 10 | CA : 130 000 €
- Description : Le générique approche, le planning aussi.
- Rôle stratégique : pari majeur à forte valeur.
- Illustration : scène éditoriale représentant film tv.

#### P16 - Portrait collaborateur
- Objectif : 4 | CA : 14 000 €
- Description : Une personnalité, une journée, un récit sincère.
- Rôle stratégique : contrat rapide.
- Illustration : scène éditoriale représentant portrait collaborateur.

#### P17 - Vidéo FAQ
- Objectif : 4 | CA : 16 000 €
- Description : Les réponses que le support répète chaque semaine.
- Rôle stratégique : contrat rapide.
- Illustration : scène éditoriale représentant vidéo faq.

#### P18 - Reel lancement produit
- Objectif : 5 | CA : 20 000 €
- Description : Neuf secondes pour arrêter le pouce.
- Rôle stratégique : contrat rapide.
- Illustration : scène éditoriale représentant reel lancement produit.

#### P19 - Podcast filmé
- Objectif : 5 | CA : 23 000 €
- Description : Deux micros, trois caméras, aucune longueur.
- Rôle stratégique : contrat rapide.
- Illustration : scène éditoriale représentant podcast filmé.

#### P20 - Vidéo recrutement
- Objectif : 5 | CA : 27 000 €
- Description : Le futur collègue doit déjà se projeter.
- Rôle stratégique : contrat rapide.
- Illustration : scène éditoriale représentant vidéo recrutement.

#### P21 - Étude de cas client
- Objectif : 7 | CA : 40 000 €
- Description : Des preuves, des visages et aucun jargon.
- Rôle stratégique : engagement intermédiaire.
- Illustration : scène éditoriale représentant étude de cas client.

#### P22 - Captation conférence
- Objectif : 7 | CA : 46 000 €
- Description : Six intervenants et une seule chance pour le direct.
- Rôle stratégique : engagement intermédiaire.
- Illustration : scène éditoriale représentant captation conférence.

#### P23 - Visite virtuelle
- Objectif : 8 | CA : 50 000 €
- Description : Faire entrer le public sans ouvrir les portes.
- Rôle stratégique : engagement intermédiaire.
- Illustration : scène éditoriale représentant visite virtuelle.

#### P24 - Documentaire territorial
- Objectif : 8 | CA : 58 000 €
- Description : Un lieu, ses habitants et beaucoup de kilomètres.
- Rôle stratégique : engagement intermédiaire.
- Illustration : scène éditoriale représentant documentaire territorial.

#### P25 - Programme de formation
- Objectif : 8 | CA : 62 000 €
- Description : Douze modules, une pédagogie qui tient jusqu’au bout.
- Rôle stratégique : engagement intermédiaire.
- Illustration : scène éditoriale représentant programme de formation.

#### P26 - Campagne de sensibilisation
- Objectif : 10 | CA : 85 000 €
- Description : Faire comprendre sans faire la leçon.
- Rôle stratégique : pari majeur à forte valeur.
- Illustration : scène éditoriale représentant campagne de sensibilisation.

#### P27 - Lancement automobile
- Objectif : 11 | CA : 105 000 €
- Description : Chaque courbe doit mériter son reflet.
- Rôle stratégique : pari majeur à forte valeur.
- Illustration : scène éditoriale représentant lancement automobile.

#### P28 - Série documentaire
- Objectif : 11 | CA : 115 000 €
- Description : Quatre épisodes et autant de fils narratifs.
- Rôle stratégique : pari majeur à forte valeur.
- Illustration : scène éditoriale représentant série documentaire.

#### P29 - Dispositif événementiel hybride
- Objectif : 12 | CA : 135 000 €
- Description : Une scène, un direct et des milliers d’écrans.
- Rôle stratégique : pari majeur à forte valeur.
- Illustration : scène éditoriale représentant dispositif événementiel hybride.

#### P30 - Campagne mondiale 360°
- Objectif : 12 | CA : 155 000 €
- Description : Tous les formats, tous les fuseaux, une seule idée.
- Rôle stratégique : pari majeur à forte valeur.
- Illustration : scène éditoriale représentant campagne mondiale 360°.

### Opportunités
#### O-0 - Repérage efficace
- Effet exact : Ajoutez 2 à votre progression. | Valeur : +2
- Rôle stratégique : Accélération de projet et arbitrage entre les trois mandats..
- Illustration : Illustration éditoriale : repérage efficace.

#### O-1 - Storyboard validé
- Effet exact : Ajoutez 2 à votre progression. | Valeur : +2
- Rôle stratégique : Accélération de projet et arbitrage entre les trois mandats..
- Illustration : Illustration éditoriale : storyboard validé.

#### O-2 - Export du premier coup
- Effet exact : Ajoutez 3 à votre progression. | Valeur : +3
- Rôle stratégique : Accélération de projet et arbitrage entre les trois mandats..
- Illustration : Illustration éditoriale : export du premier coup.

#### O-3 - Bonne lumière
- Effet exact : Ajoutez 1 à votre progression. | Valeur : +1
- Rôle stratégique : Accélération de projet et arbitrage entre les trois mandats..
- Illustration : Illustration éditoriale : bonne lumière.

#### O-4 - Le client valide rapidement
- Effet exact : Ajoutez 2 à votre progression. | Valeur : +2
- Rôle stratégique : Accélération de projet et arbitrage entre les trois mandats..
- Illustration : Illustration éditoriale : le client valide rapidement.

#### O-5 - Tournage terminé en avance
- Effet exact : Ajoutez 3 à votre progression. | Valeur : +3
- Rôle stratégique : Accélération de projet et arbitrage entre les trois mandats..
- Illustration : Illustration éditoriale : tournage terminé en avance.

#### O-6 - Drone disponible
- Effet exact : Ajoutez 1 à votre progression. | Valeur : +1
- Rôle stratégique : Accélération de projet et arbitrage entre les trois mandats..
- Illustration : Illustration éditoriale : drone disponible.

#### O-7 - Le monteur est en feu
- Effet exact : Ajoutez 3 à votre progression. | Valeur : +3
- Rôle stratégique : Accélération de projet et arbitrage entre les trois mandats..
- Illustration : Illustration éditoriale : le monteur est en feu.

#### O-8 - Bonne prise du premier coup
- Effet exact : Ajoutez 2 à votre progression. | Valeur : +2
- Rôle stratégique : Accélération de projet et arbitrage entre les trois mandats..
- Illustration : Illustration éditoriale : bonne prise du premier coup.

#### O-9 - Équipe parfaitement coordonnée
- Effet exact : Ajoutez 2 à votre progression. | Valeur : +2
- Rôle stratégique : Accélération de projet et arbitrage entre les trois mandats..
- Illustration : Illustration éditoriale : équipe parfaitement coordonnée.

#### O-10 - Casting parfait
- Effet exact : Ajoutez 2 à votre progression. | Valeur : +2
- Rôle stratégique : Accélération de projet et arbitrage entre les trois mandats..
- Illustration : Illustration éditoriale : casting parfait.

#### O-11 - Brief limpide
- Effet exact : Ajoutez 2 à votre progression. | Valeur : +2
- Rôle stratégique : Accélération de projet et arbitrage entre les trois mandats..
- Illustration : Illustration éditoriale : brief limpide.

#### O-12 - Batteries chargées
- Effet exact : Ajoutez 1 à votre progression. | Valeur : +1
- Rôle stratégique : Accélération de projet et arbitrage entre les trois mandats..
- Illustration : Illustration éditoriale : batteries chargées.

#### O-13 - Voix off parfaite
- Effet exact : Ajoutez 2 à votre progression. | Valeur : +2
- Rôle stratégique : Accélération de projet et arbitrage entre les trois mandats..
- Illustration : Illustration éditoriale : voix off parfaite.

#### O-14 - Autorisations obtenues
- Effet exact : Ajoutez 2 à votre progression. | Valeur : +2
- Rôle stratégique : Accélération de projet et arbitrage entre les trois mandats..
- Illustration : Illustration éditoriale : autorisations obtenues.

#### O-15 - Plan séquence parfait
- Effet exact : Ajoutez 5 à votre progression. | Valeur : +5
- Rôle stratégique : Accélération de projet et arbitrage entre les trois mandats..
- Illustration : Illustration éditoriale : plan séquence parfait.

#### O-16 - Rushes bien classés
- Effet exact : Ajoutez 1 à votre progression. | Valeur : +1
- Rôle stratégique : Accélération de projet et arbitrage entre les trois mandats..
- Illustration : Illustration éditoriale : rushes bien classés.

#### O-17 - Retour client constructif
- Effet exact : Ajoutez 2 à votre progression. | Valeur : +2
- Rôle stratégique : Accélération de projet et arbitrage entre les trois mandats..
- Illustration : Illustration éditoriale : retour client constructif.

#### O-18 - Étalonnage inspiré
- Effet exact : Ajoutez 3 à votre progression. | Valeur : +3
- Rôle stratégique : Accélération de projet et arbitrage entre les trois mandats..
- Illustration : Illustration éditoriale : étalonnage inspiré.

#### O-19 - Équipe en osmose
- Effet exact : Ajoutez 5 à votre progression. | Valeur : +5
- Rôle stratégique : Accélération de projet et arbitrage entre les trois mandats..
- Illustration : Illustration éditoriale : équipe en osmose.

#### O-20 - Recommandation inattendue
- Effet exact : Ajoutez 2 à votre progression. | Valeur : +2
- Rôle stratégique : Accélération de projet et arbitrage entre les trois mandats..
- Illustration : Illustration éditoriale : recommandation inattendue.

#### O-21 - Créneau libéré
- Effet exact : Ajoutez 3 à votre progression. | Valeur : +3
- Rôle stratégique : Accélération de projet et arbitrage entre les trois mandats..
- Illustration : Illustration éditoriale : créneau libéré.

#### O-22 - Expert disponible
- Effet exact : Ajoutez 2 à votre progression. | Valeur : +2
- Rôle stratégique : Accélération de projet et arbitrage entre les trois mandats..
- Illustration : Illustration éditoriale : expert disponible.

#### O-23 - Démo convaincante
- Effet exact : Ajoutez 3 à votre progression. | Valeur : +3
- Rôle stratégique : Accélération de projet et arbitrage entre les trois mandats..
- Illustration : Illustration éditoriale : démo convaincante.

#### O-24 - Budget complémentaire
- Effet exact : Ajoutez 2 à votre progression. | Valeur : +2
- Rôle stratégique : Accélération de projet et arbitrage entre les trois mandats..
- Illustration : Illustration éditoriale : budget complémentaire.

#### O-25 - Partenaire local
- Effet exact : Ajoutez 1 à votre progression. | Valeur : +1
- Rôle stratégique : Accélération de projet et arbitrage entre les trois mandats..
- Illustration : Illustration éditoriale : partenaire local.

#### O-26 - Tendance favorable
- Effet exact : Ajoutez 3 à votre progression. | Valeur : +3
- Rôle stratégique : Accélération de projet et arbitrage entre les trois mandats..
- Illustration : Illustration éditoriale : tendance favorable.

#### O-27 - Accès privilégié
- Effet exact : Ajoutez 2 à votre progression. | Valeur : +2
- Rôle stratégique : Accélération de projet et arbitrage entre les trois mandats..
- Illustration : Illustration éditoriale : accès privilégié.

#### O-28 - Validation juridique express
- Effet exact : Ajoutez 1 à votre progression. | Valeur : +1
- Rôle stratégique : Accélération de projet et arbitrage entre les trois mandats..
- Illustration : Illustration éditoriale : validation juridique express.

#### O-29 - Équipe renforcée
- Effet exact : Ajoutez 2 à votre progression. | Valeur : +2
- Rôle stratégique : Accélération de projet et arbitrage entre les trois mandats..
- Illustration : Illustration éditoriale : équipe renforcée.

### Imprévus
#### I-0 - Version 6
- Effet exact : Retirez 3 à un adversaire. | Valeur : -3
- Rôle stratégique : Interaction ciblée et ralentissement mesuré d’un concurrent..
- Illustration : Illustration éditoriale : version 6.

#### I-1 - Le plan est flou
- Effet exact : Retirez 1 à un adversaire. | Valeur : -1
- Rôle stratégique : Interaction ciblée et ralentissement mesuré d’un concurrent..
- Illustration : Illustration éditoriale : le plan est flou.

#### I-2 - Batterie vide
- Effet exact : Retirez 1 à un adversaire. | Valeur : -1
- Rôle stratégique : Interaction ciblée et ralentissement mesuré d’un concurrent..
- Illustration : Illustration éditoriale : batterie vide.

#### I-3 - Carte SD corrompue
- Effet exact : Retirez 3 à un adversaire. | Valeur : -3
- Rôle stratégique : Interaction ciblée et ralentissement mesuré d’un concurrent..
- Illustration : Illustration éditoriale : carte sd corrompue.

#### I-4 - Le micro n’enregistrait pas
- Effet exact : Retirez 3 à un adversaire. | Valeur : -3
- Rôle stratégique : Interaction ciblée et ralentissement mesuré d’un concurrent..
- Illustration : Illustration éditoriale : le micro n’enregistrait pas.

#### I-5 - Le client change tout
- Effet exact : Retirez 3 à un adversaire. | Valeur : -3
- Rôle stratégique : Interaction ciblée et ralentissement mesuré d’un concurrent..
- Illustration : Illustration éditoriale : le client change tout.

#### I-6 - Drone interdit
- Effet exact : Retirez 2 à un adversaire. | Valeur : -2
- Rôle stratégique : Interaction ciblée et ralentissement mesuré d’un concurrent..
- Illustration : Illustration éditoriale : drone interdit.

#### I-7 - Le client est en retard
- Effet exact : Retirez 1 à un adversaire. | Valeur : -1
- Rôle stratégique : Interaction ciblée et ralentissement mesuré d’un concurrent..
- Illustration : Illustration éditoriale : le client est en retard.

#### I-8 - Disque dur plein
- Effet exact : Retirez 1 à un adversaire. | Valeur : -1
- Rôle stratégique : Interaction ciblée et ralentissement mesuré d’un concurrent..
- Illustration : Illustration éditoriale : disque dur plein.

#### I-9 - Logo plus gros
- Effet exact : Retirez 1 à un adversaire. | Valeur : -1
- Rôle stratégique : Interaction ciblée et ralentissement mesuré d’un concurrent..
- Illustration : Illustration éditoriale : logo plus gros.

#### I-10 - Météo capricieuse
- Effet exact : Retirez 2 à un adversaire. | Valeur : -2
- Rôle stratégique : Interaction ciblée et ralentissement mesuré d’un concurrent..
- Illustration : Illustration éditoriale : météo capricieuse.

#### I-11 - Autorisation oubliée
- Effet exact : Retirez 3 à un adversaire. | Valeur : -3
- Rôle stratégique : Interaction ciblée et ralentissement mesuré d’un concurrent..
- Illustration : Illustration éditoriale : autorisation oubliée.

#### I-12 - Mauvais codec
- Effet exact : Retirez 2 à un adversaire. | Valeur : -2
- Rôle stratégique : Interaction ciblée et ralentissement mesuré d’un concurrent..
- Illustration : Illustration éditoriale : mauvais codec.

#### I-13 - Voisin bruyant
- Effet exact : Retirez 1 à un adversaire. | Valeur : -1
- Rôle stratégique : Interaction ciblée et ralentissement mesuré d’un concurrent..
- Illustration : Illustration éditoriale : voisin bruyant.

#### I-14 - Panne de fibre
- Effet exact : Retirez 2 à un adversaire. | Valeur : -2
- Rôle stratégique : Interaction ciblée et ralentissement mesuré d’un concurrent..
- Illustration : Illustration éditoriale : panne de fibre.

#### I-15 - Mauvaise adresse
- Effet exact : Retirez 3 à un adversaire. | Valeur : -3
- Rôle stratégique : Interaction ciblée et ralentissement mesuré d’un concurrent..
- Illustration : Illustration éditoriale : mauvaise adresse.

#### I-16 - Rush manquant
- Effet exact : Retirez 3 à un adversaire. | Valeur : -3
- Rôle stratégique : Interaction ciblée et ralentissement mesuré d’un concurrent..
- Illustration : Illustration éditoriale : rush manquant.

#### I-17 - Planning irréaliste
- Effet exact : Retirez 3 à un adversaire. | Valeur : -3
- Rôle stratégique : Interaction ciblée et ralentissement mesuré d’un concurrent..
- Illustration : Illustration éditoriale : planning irréaliste.

#### I-18 - Export avec faute
- Effet exact : Retirez 2 à un adversaire. | Valeur : -2
- Rôle stratégique : Interaction ciblée et ralentissement mesuré d’un concurrent..
- Illustration : Illustration éditoriale : export avec faute.

#### I-19 - Micro coupé
- Effet exact : Retirez 5 à un adversaire. | Valeur : -5
- Rôle stratégique : Interaction ciblée et ralentissement mesuré d’un concurrent..
- Illustration : Illustration éditoriale : micro coupé.

#### I-20 - Fournisseur indisponible
- Effet exact : Retirez 2 à un adversaire. | Valeur : -2
- Rôle stratégique : Interaction ciblée et ralentissement mesuré d’un concurrent..
- Illustration : Illustration éditoriale : fournisseur indisponible.

#### I-21 - Figurant absent
- Effet exact : Retirez 1 à un adversaire. | Valeur : -1
- Rôle stratégique : Interaction ciblée et ralentissement mesuré d’un concurrent..
- Illustration : Illustration éditoriale : figurant absent.

#### I-22 - Budget raboté
- Effet exact : Retirez 2 à un adversaire. | Valeur : -2
- Rôle stratégique : Interaction ciblée et ralentissement mesuré d’un concurrent..
- Illustration : Illustration éditoriale : budget raboté.

#### I-23 - Droit musical refusé
- Effet exact : Retirez 2 à un adversaire. | Valeur : -2
- Rôle stratégique : Interaction ciblée et ralentissement mesuré d’un concurrent..
- Illustration : Illustration éditoriale : droit musical refusé.

#### I-24 - Surcharge équipe
- Effet exact : Retirez 2 à un adversaire. | Valeur : -2
- Rôle stratégique : Interaction ciblée et ralentissement mesuré d’un concurrent..
- Illustration : Illustration éditoriale : surcharge équipe.

#### I-25 - Concurrence agressive
- Effet exact : Retirez 3 à un adversaire. | Valeur : -3
- Rôle stratégique : Interaction ciblée et ralentissement mesuré d’un concurrent..
- Illustration : Illustration éditoriale : concurrence agressive.

#### I-26 - Décor indisponible
- Effet exact : Retirez 2 à un adversaire. | Valeur : -2
- Rôle stratégique : Interaction ciblée et ralentissement mesuré d’un concurrent..
- Illustration : Illustration éditoriale : décor indisponible.

#### I-27 - Erreur de casting
- Effet exact : Retirez 1 à un adversaire. | Valeur : -1
- Rôle stratégique : Interaction ciblée et ralentissement mesuré d’un concurrent..
- Illustration : Illustration éditoriale : erreur de casting.

#### I-28 - Données perdues
- Effet exact : Retirez 3 à un adversaire. | Valeur : -3
- Rôle stratégique : Interaction ciblée et ralentissement mesuré d’un concurrent..
- Illustration : Illustration éditoriale : données perdues.

#### I-29 - Grève des transports
- Effet exact : Retirez 2 à un adversaire. | Valeur : -2
- Rôle stratégique : Interaction ciblée et ralentissement mesuré d’un concurrent..
- Illustration : Illustration éditoriale : grève des transports.

### Atouts
#### A-0 - Réseau
- Effet exact : Choisissez un projet : le prochain Imprévu que vous y recevez est renvoyé à son auteur.
- Rôle stratégique : Protection préventive.
- Illustration : Illustration éditoriale : réseau.

#### A-1 - Machine à café
- Effet exact : Piochez 2 cartes supplémentaires, puis défaussez-en 2.
- Rôle stratégique : Renouvellement et qualité de main.
- Illustration : Illustration éditoriale : machine à café.

#### A-2 - Client fidèle
- Effet exact : Après avoir joué cette carte, fixez vos actions restantes à 3, même si elle est jouée en deuxième action.
- Rôle stratégique : Flexibilité dans la séquence de deux actions.
- Illustration : Illustration éditoriale : client fidèle.

#### A-3 - Sous-traitance
- Effet exact : Copiez la dernière Opportunité jouée.
- Rôle stratégique : Exploitation du dernier succès.
- Illustration : Illustration éditoriale : sous-traitance.

#### A-4 - Miracle
- Effet exact : Annulez le dernier Imprévu reçu ce tour.
- Rôle stratégique : Contre défensif.
- Illustration : Illustration éditoriale : miracle.

#### A-5 - Réunion de crise
- Effet exact : Tous les joueurs défaussent une carte au hasard puis repiochent.
- Rôle stratégique : Renouvellement collectif.
- Illustration : Illustration éditoriale : réunion de crise.

#### A-6 - Backup
- Effet exact : Copiez la dernière Opportunité jouée.
- Rôle stratégique : Exploitation du dernier succès.
- Illustration : Illustration éditoriale : backup.

#### A-7 - Producteur zen
- Effet exact : Choisissez un projet : le prochain Imprévu que vous y recevez est renvoyé.
- Rôle stratégique : Protection préventive.
- Illustration : Illustration éditoriale : producteur zen.

#### A-8 - Double espresso
- Effet exact : Piochez 2 cartes supplémentaires, puis défaussez-en 2.
- Rôle stratégique : Renouvellement et qualité de main.
- Illustration : Illustration éditoriale : double espresso.

#### A-9 - Dernière prise
- Effet exact : Après avoir joué cette carte, fixez vos actions restantes à 3, même si elle est jouée en deuxième action.
- Rôle stratégique : Flexibilité dans la séquence de deux actions.
- Illustration : Illustration éditoriale : dernière prise.

#### A-10 - Chef de projet senior
- Effet exact : Copiez la dernière Opportunité jouée.
- Rôle stratégique : Exploitation du dernier succès.
- Illustration : Illustration éditoriale : chef de projet senior.

#### A-11 - Studio partenaire
- Effet exact : Piochez 2 cartes supplémentaires, puis défaussez-en 2.
- Rôle stratégique : Renouvellement et qualité de main.
- Illustration : Illustration éditoriale : studio partenaire.

#### A-12 - Assurance production
- Effet exact : Choisissez un projet : le prochain Imprévu que vous y recevez est renvoyé.
- Rôle stratégique : Protection préventive.
- Illustration : Illustration éditoriale : assurance production.

#### A-13 - Plan B
- Effet exact : Copiez la dernière Opportunité jouée.
- Rôle stratégique : Exploitation du dernier succès.
- Illustration : Illustration éditoriale : plan b.

#### A-14 - Régisseur hors pair
- Effet exact : Piochez 2 cartes supplémentaires, puis défaussez-en 2.
- Rôle stratégique : Renouvellement et qualité de main.
- Illustration : Illustration éditoriale : régisseur hors pair.

#### A-15 - Clause de sécurité
- Effet exact : Choisissez un projet : le prochain Imprévu que vous y recevez est renvoyé.
- Rôle stratégique : Protection préventive.
- Illustration : Illustration éditoriale : clause de sécurité.

#### A-16 - Cellule de crise
- Effet exact : Tous les joueurs renouvellent une carte.
- Rôle stratégique : Renouvellement collectif.
- Illustration : Illustration éditoriale : cellule de crise.

#### A-17 - Double sauvegarde
- Effet exact : Copiez la dernière Opportunité jouée.
- Rôle stratégique : Exploitation du dernier succès.
- Illustration : Illustration éditoriale : double sauvegarde.

#### A-18 - Carnet d’adresses
- Effet exact : Piochez 2 cartes supplémentaires, puis défaussez-en 2.
- Rôle stratégique : Renouvellement et qualité de main.
- Illustration : Illustration éditoriale : carnet d’adresses.

#### A-19 - Droit de réponse
- Effet exact : Choisissez un projet : le prochain Imprévu que vous y recevez est renvoyé.
- Rôle stratégique : Protection préventive.
- Illustration : Illustration éditoriale : droit de réponse.

## Interface de la table de jeu

- La table regroupe le statut du tour, la main et les commandes Jouer / Passer dans une barre de commande unique.
- Chaque joueur commence son tour avec 2 actions. Une carte coûte exactement 1 action ; une carte autorisant une action supplémentaire rembourse ce coût avant la suite du tour.
- Le compteur d’actions restant est piloté par le moteur de jeu et reste identique en partie locale et en ligne.
- Lorsqu’une IA joue, la carte réelle apparaît au centre avec son effet, sa cible et son résultat avant l’action suivante.
- Les projets, effets persistants, historique et classement restent visibles autour de cette révélation.
- L’interface de jeu est conçue en priorité pour 1920 × 1080, 1600 × 900, 1440 × 900 et 1366 × 768, avec repli mobile sous 900 px.

### Fiabilité des cartes et rythme

- Les 80 cartes actuelles sont auditées automatiquement : 30 Opportunités, 30 Imprévus et 20 Atouts.
- Les durées d’animation sont centralisées. Le mode Normal maintient une carte 2,5 secondes ; le mode Accéléré la maintient 650 ms.
- Les animations n’appliquent jamais une seconde fois un effet : le moteur produit l’état réel et l’interface ne fait que le présenter.
- « Piochez 2 » ajoute exactement deux cartes. Si la main dépasse la limite de 5, une résolution obligatoire demande de choisir le surplus à défausser.
- Une défausse obligatoire ne consomme aucune action et bloque Jouer / Passer jusqu’à sa résolution.
- Chaque carte jouée crée un événement de journal structuré conservant son `cardId`, son auteur et le résultat de l’effet.
- Survoler une entrée de carte dans le journal affiche la carte complète sans rejouer son effet.
