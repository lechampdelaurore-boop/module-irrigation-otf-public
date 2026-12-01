# Journal des changements

Les changements significatifs sont regroupés ici. L'historique Git reste la
source détaillée commit par commit.

## Non publié

### Retiré (l'ancien calcul de la jauge)

- **L'ancien calcul de la jauge de la réserve du sol est retiré** (fusion
  des moteurs, étape 3, PR 3 ; D-363, D-270) : depuis le 24 novembre 2026,
  la jauge est calculée par le moteur hydrique commun, et une semaine de
  matins sans écart l'a confirmé (25 novembre au 1er décembre 2026, lue au
  journal). Partent l'interrupteur, l'ancien bilan à un compartiment, la
  comparaison de chaque matin et le second passage des tests. Aucun chiffre
  ne change : la jauge rend les mêmes jours, au bit près, sur
  20 000 planches tirées au hasard. Le sol nu reste calculé par le module.
- En ligne le 30 novembre 2026 : #268 à 12 h 29 (run 46403372531) et #266
  à 13 h 28 (run 46411157454), cinq jobs verts chacune.

### Corrigé (parcours navigateur dépendant du jour)

- **P67 et la hauteur de « Semaine » de P40 ne dépendent plus du jour où
  la suite tourne** (D-362, F1116 à F1118). Une horloge fixée, réservée aux
  parcours navigateur et jamais déployée, les joue le jeudi 26 novembre
  2026 à 10 h, le jour des mesures du contrat ; P40 mesure « Semaine » sur
  une ferme neuve, sans les créneaux laissés par les parcours d'avant. Le
  lundi 30 novembre 2026, ils mesuraient 1 841 et 4 605 px pour des
  budgets de 1 750 et 4 500 ; à l'horloge fixée, 1 687 et 2 244 px. Les
  budgets ne changent pas. Le test de l'encart des alertes cultures fige
  aussi son horloge, comme le propose #267. Rien ne change à l'écran ni
  dans les calculs.

### Modifié (registres : banc commun, PR 2, et mises en ligne d'A2 et d'A3)

- **Le banc commun avec Tlaloc, PR 2 (passe 1), est consigné** (D-361) : la
  PR n° 18 du dépôt commun est fusionnée le 28 novembre 2026 ; les saisons
  2009, 2013 et 2019 sont rejouées et jugées par le moteur commun. Les mises
  en ligne d'A2 (#264, 18 h 57) et d'A3 (#265, 20 h 01) et la recette de HR3
  sont consignées. Registres seuls : aucun écran, aucun calcul, aucun
  contrôle rejoué. Les PR n° 20 à 23 du dépôt commun (heures réelles des
  arrosages, eau sans créneau par planche, passe 2 omise et dite) sont
  fusionnées le 29 novembre ; reste la lecture agronomique et la réponse de
  Nicolas sur les compléments d'été de Tlaloc. Le 30 novembre, le porteur
  valide la relecture agronomique du banc et abandonne la mesure du
  démarrage à froid.

### Modifié (accélérer le site, A3 : « Aujourd'hui » s'ouvre plus vite)

- **« Aujourd'hui » s'ouvre plus vite** (D-360, F1111 à F1115) : la page lit
  chaque donnée une seule fois, et d'un bloc, au lieu de la relire pour
  chaque partie de l'écran (49 envois à la base au lieu de 101 pour la
  « Ferme des Trois Noues »). Les autres pages qui lisent l'eau, le matériel
  ou les arrosages y gagnent aussi. Rien ne change à l'écran ni dans les
  calculs : les chiffres affichés sont exactement les mêmes.

### Modifié (accélérer le site, A2 : la démonstration s'ouvre plus vite)

- **La première ouverture d'une démonstration est plus rapide** (D-359,
  F1107 à F1110) : la ferme fictive d'un invité s'écrit en quelques envois à
  la base au lieu d'un par ligne (206 à 235 appels au lieu de 512 à 1 275
  pour la « Ferme des Trois Noues »). L'espace préparé est exactement le même
  qu'avant, ligne pour ligne ; rien ne change à l'écran ni dans les calculs.

### Ajouté (accélérer le site, A1 : le serveur dit son temps)

- **Chaque page dit le temps de son serveur** (D-358, F1101 à F1106) :
  chaque réponse du module, sur le site comme sur la démonstration, porte
  l'en-tête `Server-Timing`, lisible dans les outils de développement du
  navigateur : le temps passé par le serveur, le nombre d'appels à la base,
  à Ouvre ta ferme, à la météo et aux autres services, avec leur temps, et
  si l'instance du serveur venait de démarrer. Le journal du Worker reçoit
  la même mesure, une ligne par requête, sans adresse ni identifiant de
  personne. Rien ne change à l'écran ni dans les calculs ; c'est la mesure
  qui guidera les deux accélérations suivantes.

### Corrigé (parcours navigateur à cheval sur minuit)

- **P63, P12 et P37 ne dépendent plus d'une suite qui passe minuit**
  (D-355, F1093 à F1096). P63 admet le jour que la page propose entre
  son début et sa lecture, et dit hors jeu la mesure relue quand minuit
  passe entre deux gestes ; P12 cherche un jour sans mesure à
  l'avant-veille du jour qu'il vient de noter, que nul parcours n'a pu
  noter ; P37 joue la fenêtre de l'objectif sur une ferme propre. La
  cause de P37 était les objectifs vidés la veille par d'autres
  parcours, pas l'eau. Les trois échecs du 26 novembre 2026 au soir
  reproduits sur `main`, puis verts avec la correction. Aucun écran ni
  calcul changé.

### Modifié (simplifier l'usage du module, S5 : les millimètres d'abord)

- **Démarrer un arrosage en millimètres** (D-354, F1087 à F1092) : dans
  « Arroser maintenant » et « Planifier », on indique d'abord combien de
  millimètres apporter (« Combien de mm ? ») ; la durée se calcule dessous
  (« soit 1 h 20 »). Avec une dose conseillée du jour, le champ est déjà
  rempli et la pastille « Conseillé : 8 mm » le dit. Le réglage en minutes
  (« − », « + », « 30 min », « 1 h ») reste possible par « Saisir une
  durée », dans « Plus d'options » ; modifier une irrigation planifiée
  relit sa durée. « Déjà fait » ne change pas. Aucun calcul ne change.

### Ajouté (ET0 horaire, HR3 : la soif du jour heure par heure)

- **« Soif du jour, heure par heure »** (D-350, F1043 à F1050) : en tête
  du pli « Le détail » d'« Aujourd'hui », une phrase dit ce qu'il reste à
  consommer d'ici ce soir sur la soif du jour, une petite courbe montre
  chaque heure (l'heure en cours marquée) et les heures de plus forte
  évaporation, et le « ? » dit d'où vient la courbe. Une information
  seulement : le besoin des planches et l'objectif ne changent pas. Sans
  heure du fournisseur, la courbe suit le soleil, et la phrase le dit ;
  sans ET0 du jour, pas de courbe.

### Ajouté (ET0 horaire, HR2 : lire les heures et garder la forme de la journée)

- **La forme de la journée se lit et se garde** (D-349, F1036 à F1042) :
  la lecture du matin et celles de la journée rapportent l'ET0 heure par
  heure (Open-Meteo la donne ; pour Visual Crossing, le module la calcule
  à partir des heures prévues, selon la méthode FAO-56), sans appel ni
  coût de plus, et gardent la forme d'aujourd'hui, demain et
  après-demain pour chaque lieu, huit jours au plus. Rien ne s'affiche
  encore et aucun chiffre existant ne change : l'écran vient avec HR3.

### Ajouté (ET0 horaire, HR1 : la forme de la journée, sans écran)

- **La forme de la journée, en calcul seul** (D-348, F1031 à F1035) : à
  partir de l'ET0 heure par heure, ou à défaut de la course du soleil, le
  module sait dire quelle part de la consommation du jour tombe dans chaque
  heure, combien est déjà passé et combien reste à venir, et à quelles
  heures l'évaporation est la plus forte (75 % du maximum). Les jours de
  changement d'heure comptent 23 ou 25 heures. Rien ne s'affiche encore et
  aucun chiffre existant ne change : la lecture vient avec HR2, l'écran
  avec HR3.

### Corrigé (la météo du lundi dans « Aujourd'hui », le week-end)

- **La lecture météo de la semaine en cours va jusqu'au troisième jour
  d'« Aujourd'hui »** (D-357, F1100) : un samedi ou un dimanche, la
  prévision du lundi (et du mardi le dimanche) est lue avec la semaine,
  sans attendre la tâche du matin ; « Gel ou chaleur » ne dit plus
  « Prévision indisponible » pour ce jour. Le parcours P29, rouge chaque
  week-end sur toute branche, repasse au vert.

### Ajouté (météo multi-modèles, PR 3 : l'écran)

- **Choisir le modèle de prévision de la ferme** (D-347, F1023 à F1030) :
  dans « Réglages », la carte « Lieu de la météo » propose « Automatique »
  (le défaut, inchangé) ou un des modèles qui couvrent la commune
  (Météo-France, DWD, centre européen, NOAA, « Automatique d’Open-Meteo »),
  avec qui le fait, sa maille et sa portée, sans dire qu'un modèle est
  meilleur. « Enregistrer le modèle » le vérifie d'abord par une lecture ;
  la réponse dit jusqu'à quel jour le modèle prévoit, et la carte le redit
  ensuite. Si le module ramène la ferme à « Automatique » (modèle retiré,
  commune hors de sa zone), la carte le dit pendant une semaine. Pas de
  réglage dans la démonstration.

### Ajouté (météo multi-modèles, PR 2 : le réglage de la ferme)

- **Le modèle de prévision se garde par ferme et se lit par lieu et par
  modèle** (D-346, F1016 à F1022) : une colonne neuve des préférences météo
  (migration additive) ; la mise à jour du matin, celle de la journée et
  « Actualiser la météo » lisent une fois chaque modèle d'un même lieu, et
  chaque ferme écrit ses propres lignes. Choisir un modèle le vérifie d'abord
  par une lecture : un échec n'enregistre rien ; une réussite remplace les
  prévisions des jours à venir, jamais les jours passés ni l'archive. Un
  modèle qui n'est plus proposé ramène la ferme à « Automatique », noté au
  journal des modifications par « Le module ». Un jour ne mélange jamais
  deux sources. Aucune ferme ne choisit encore : l'écran vient ensuite, et
  « Automatique » ne change rien.

### Ajouté (météo multi-modèles, PR 1 : la liste et la lecture d'un modèle)

- **La liste des modèles de prévision et leur lecture chez Open-Meteo**
  (D-345, F1009 à F1015) : cinq modèles, vérifiés par l'essai A ; la lecture
  d'un modèle complète les jours au-delà de sa portée par l'automatique
  d'Open-Meteo et dit, jour par jour, quel modèle a donné la prévision. Une
  offre payante d'Open-Meteo se réglera sans toucher au code. Aucune ferme
  ne choisit encore : rien ne change à l'écran.

### Ajouté (météo multi-modèles, PR 0 : l'essai A)

- **Un essai des modèles de prévision, joué sur un lanceur GitHub**
  (`docs/weather-models-contract.md` v0.2, § 14) : le flux « Essai des
  modèles météo » interroge Open-Meteo sans clé ni secret et relève le nom
  des séries, les valeurs rendues et la portée de chaque modèle. Joué le
  26 novembre 2026 : Météo-France prévoit 4 jours, ICON 7, le Centre
  européen, GFS et l'automatique d'Open-Meteo 15 jours. Rien ne change dans
  le module.

### Ajouté (météo multi-modèles, contrat)

- **Contrat du choix du modèle de prévision par ferme** (D-339,
  `docs/weather-models-contract.md` v0.1, roadmap 6 sexdecies) : écrit
  sans code ; « Automatique » reste le défaut, un seul modèle Open-Meteo par
  ferme, liste tenue dans le code, essai de format sur un lanceur GitHub
  avant le code. Rien ne change pour l'instant.

### Ajouté (la météo prévue contre la météo réalisée, PR 2 : le pli)

- **« La météo s'est-elle vérifiée ? »** (D-344, F1005 à F1008) : sur
  la page « Semaine », dans « Le détail », avec les blocs d'« Objectifs et
  besoins », un pli fermé, lu seulement quand on l'ouvre,
  dit de combien la pluie et la soif du jour annoncées se sont écartées de
  ce qui s'est passé, à un ou deux jours, à 3 ou 4 jours, à 5 à 7 jours et
  sur la semaine, en deux petits tableaux, le sens toujours en mots. Tant
  qu'il n'y a pas assez de jours, il le dit et ne montre aucun chiffre. La
  démonstration a des chiffres d'exemple, étiquetés comme tels. Parcours
  P71 et V12.

### Corrigé (ligne 34 : trois écarts de la recette)

- **L'objectif automatique d'un jardin dit sur combien de planches porte
  sa moyenne** (D-356) : « Clos des saules · 1 planche sur 2 · 18 mm »
  quand une planche n'a pas encore de valeur.
- **Un jardin tout hors saison n'est plus dit « non calculable »** : le
  tableau des besoins dit « Hors saison : ni besoin ni volume » ; « Eau de
  la semaine » et « Jardin par jardin » disent « hors saison », sans
  « Lui en donner une », et ses planches ne sont plus comptées parmi
  celles « sans eau visée ».

### Ajouté (la météo prévue contre la météo réalisée, PR 1 : le calcul et la lecture)

- **Le calcul de la comparaison** (D-343, F998 à F1004,
  `lib/domain/weather/forecast-reliability.ts`) : pour chaque ferme, ce que
  la météo annonçait d'un à sept jours à l'avance face à ce qui s'est passé,
  pour la pluie (estimée, et à part la pluie notée au pluviomètre) et la
  soif du jour ; trois lignes d'horizon, le cumul de la semaine annoncé le
  dimanche, 90 jours, aucun chiffre sans 14 jours (4 semaines pour la
  semaine), des phrases sans verdict. La lecture
  (`db/forecast-reliability-repository.ts`) et le service
  (`lib/services/forecast-reliability.ts`) ne lisent que la ferme et son
  lieu actuel. Aucun écran encore (PR 2) ; aucun calcul, aucune migration,
  aucune écriture ne change.

### Ajouté (contrat : la météo prévue contre la météo réalisée, sans code)

- **Contrat écrit** (D-338, `docs/forecast-reliability-contract.md`, roadmap
  section 6 quindecies) : comparer, ferme par ferme, la prévision archivée
  (D-297) au réalisé, pour la pluie et l'ET0, à un jour, à quelques jours et
  sur la semaine ; un pli fermé sur « Objectifs et besoins », aucun chiffre
  sans assez de jours. Aucun code, aucun calcul changé, aucune migration.

### Ajouté (ignorer l'irrigation hors saison, B3 : les écrans)

- **Le bloc « Hors saison »** (D-353, F1075 à F1086), dans le pli
  « Objectifs de la semaine » : « Mettre hors saison » une planche, un
  jardin ou un abri, une parcelle, tout le plein champ ou tout le
  sous-abri, à partir d'aujourd'hui ; chaque endroit hors saison en puce,
  avec son jour et ses planches, et « Reprendre ». Quand des arrosages
  planifiés ou validés arrosent ces planches, une fenêtre propose « Les
  annuler » ou « Les garder » ; un arrosage déjà démarré se termine. Le
  tableau des besoins garde ces planches, grisées et dites « hors saison »,
  la pluie toujours suivie ; « Aujourd'hui » dit « 3 planches hors saison »
  sur la tuile de l'objectif, avec un lien vers le bloc ; une proposition
  du planning dit la planche hors saison qu'un matériel partagé arrose
  encore. Un « ? » explique ce qui est ignoré et ce qui continue.

### Ajouté (ignorer l'irrigation hors saison, B2 : le stockage et les lecteurs)

- **Les gestes « hors saison » enregistrés** (D-352) : mettre hors saison
  une planche, un jardin, une parcelle, tout le plein champ ou tout le
  sous-abri, puis le reprendre, s'enregistre au jour du geste et se lit au
  journal des modifications (« Mise hors saison », « Reprise de
  l'irrigation ») ; un geste qui ne change rien n'écrit rien. Le tableau
  des besoins, le planning, la faisabilité, « Aujourd'hui », l'historique,
  les séries, l'aide du formulaire et l'étape « Combien je vise par
  semaine » de la mise en route en tiennent compte : plus d'objectif
  ni de proposition d'arrosage pour ces planches ; un arrosage déjà
  planifié reste, la liste à proposer à l'annulation est prête. La pluie,
  la réserve du sol, l'ET0, l'archive des prévisions et les alertes ne
  changent jamais. Rien ne change encore pour aucune ferme : aucun écran
  ne permet le geste (B3).

### Ajouté (ignorer l'irrigation hors saison, B1 : la règle)

- **La règle « hors saison »** (D-341) : quand une ferme mettra hors saison
  une planche, un jardin, une parcelle, tout le plein champ ou tout le
  sous-abri, ses planches n'auront plus d'objectif ni de besoin à partir
  du jour du geste, et l'objectif de la ferme les dira à part (« 7 planches
  sur 7 ont un objectif, 3 hors saison ») ; la pluie, la réserve du sol,
  l'ET0, les alertes et les irrigations réelles ne changent pas. Rien ne
  change encore pour aucune ferme : aucun écran ne l'allume, aucun service
  ne la lit (B2, B3).

### Modifié (l'objectif automatique se voit et se modifie, A1)

- **Le volet « Objectifs de la semaine » montre l'objectif automatique**
  (D-351, F1051 à F1060) : réglage allumé, une ligne « automatique » par
  jardin, et par planche qui s'en écarte, avec ses millimètres de la
  semaine et leur origine (« d’après l’ET0 », « prévu » pour une semaine
  à venir), et « Corriger » ; le champ « mm / semaine » montre la valeur
  en vigueur de l'endroit choisi, « saisie » ou « automatique » ; laissé
  tel quel, « Enregistrer » n'écrit rien. Un objectif saisi est dit
  « saisi » et propose « Revenir à l’automatique », pour cet endroit seul.
  Allumer quand des planches gardent un objectif saisi ouvre une fenêtre :
  « Allumer, garder mes objectifs », « Allumer et vider les objectifs » (en
  rouge) ou « Annuler ». Sous l'interrupteur, une phrase dit le résultat de
  la semaine. Rien n'est écrit chaque matin ; réglage éteint, rien ne
  change.

### Ajouté (contrat : l'objectif automatique se voit ; ignorer l'irrigation hors saison)

- **Contrat écrit, sans code** (D-337, `docs/objectif-automatique-saison-contract.md`) :
  pourquoi cocher « Objectif automatique » ne remplit rien à l'écran (calculé
  à la lecture, jamais écrit ; un objectif saisi passe avant), ce que l'écran
  montrera (liste, champ prérempli, fenêtre d'allumage), et un filtre « hors
  saison » qui n'ignore que l'irrigation : la pluie, la réserve du sol et
  l'historique ne changent pas. Quatre PR de code à venir.

### Modifié (simplifier l'usage du module, S6, PR 4 : les visites, la ferme vierge, les contrats)

- **La visite guidée parle des trois façons de commencer** (D-336, F976
  à F978) : sur l'écran de la première ouverture, les deux étapes de « Le
  module à la carte » disent « Trois façons de commencer » et « Rien
  n’est choisi d’avance » ; dans Réglages, elles gardent leurs mots.
  Aucune étape ajoutée ni retirée ; la bulle et l'annonce du lecteur
  d'écran disent les mots de la page ouverte.
- **La ferme vierge de la démonstration** (F979) se présente comme « les
  trois façons de commencer, et rien de réglé » ; « Remettre à zéro » la
  rend vierge, sans façon choisie ni état de la carte « Mise en route ».
- **Le « ? » de « Ma ferme »** (F980) dit que chaque fiche dit où elle en
  est, et que la mise en route est en tête pour une ferme qui commence.
- **Sept contrats validés** (F981) disent, à l'endroit de chaque passage,
  ce que S6 y change. **Le code de S6 est fini.**
- **Parcours P67 (S4) le soir** : lancé après 23 h, il trouvait une
  journée trop courte pour deux arrosages de 50 min ; le plan en propose
  quatre plus courts et « Jour par jour » s'allonge (2 060 px au lieu de
  1 750 au plus). La hauteur du premier niveau et les choses à toucher
  ne sont bornées que dans le cas mesuré (deux arrosages) ; sinon le
  parcours le dit (« hors jeu ») et joue tout le reste. La vérification
  de cette PR et le déploiement de la PR 3 avaient échoué ainsi à 23 h 28.

### Ajouté (simplifier l'usage du module, S6, PR 3 : les lignes d'état des fiches de « Ma ferme »)

- **Chaque fiche de « Ma ferme » dit son état en une ligne** (D-336, F969
  à F975) quand la donnée est connue : « 2 goutte-à-goutte et 1
  aspersion, 1 pas posé », « Puits : débit de 2 m³/h », « Bassin des
  noues : 30 m³ sur 40 m³, observé aujourd’hui », « 4 cultures cette
  saison », « À renseigner pour 3 parcelles », « 2 alertes réglées, 1
  inactive », « Météo de Nantes · 11 fonctionnalités cochées ». Chaque
  nombre est celui que la page de la fiche montre, sous son mot ; la
  ligne fixe revient quand la donnée est inconnue ou vide, jamais un
  « 0 » pour un inconnu. « Alertes cultures » garde sa ligne fixe. La
  marque « À faire » reste à côté.
- **Une seule lecture** pour la carte « Mise en route » et les fiches :
  l'étape 1 et la fiche du matériel comptent les mêmes matériels (tout le
  matériel actif, comme l'inventaire), l'étape 3 et la fiche de l'eau les
  mêmes ressources et réserves, l'étape 5 et la fiche du sol les mêmes
  parcelles. Deux lectures nouvelles et légères : le nombre des alertes
  météo réglées, les clés des cultures que la ferme connaît. Aucune
  requête par planche ; « Ma ferme » reste sous le temps de Réglages.

### Ajouté (simplifier l'usage du module, S6, PR 2 : la carte « Mise en route »)

- **La carte « Mise en route » en tête de « Ma ferme »** (D-336, F958 à
  F968) : pour une ferme qui a commencé par une des trois façons, les
  étapes qui décrivent la ferme (le matériel, où il est posé, d'où vient
  l'eau, combien vous visez par semaine, le sol), selon les cases
  cochées, « 3 étapes sur 5 » et sa barre, l'étape en cours avec ce qui
  lui manque et « Continuer l'étape n ». Une étape est faite quand ce
  qu'elle décrit existe : rien ne se coche à la main. « Plus tard » la
  range en une ligne « Reprendre la mise en route » ; toutes les étapes
  faites, « Terminer la mise en route » la retire pour de bon. Le bandeau
  « À finir » n'est plus répété sur « Ma ferme » quand la carte est là.
- **« Aujourd'hui » d'une ferme pas encore prête** : quand aucun arrosage
  n'est à montrer, la ligne vide devient un bloc qui dit l'étape en cours
  et mène à elle. Les fermes qui utilisaient déjà le module ne voient
  rien changer.

### Modifié (simplifier l'usage du module, S6, PR 1 : les trois façons de commencer)

- **Trois façons de commencer à la première ouverture** (D-336, F947 à
  F957) : « Je note mes arrosages », « Le module me propose quoi arroser »
  (conseillé) ou « Tout : sol, cultures et alertes », à la place de la
  liste des onze cases. Rien n'est choisi d'avance ; une phrase dit combien
  d'étapes suivent pour décrire la ferme ; le serveur coche lui-même les
  cases de la façon choisie. « Choisir moi-même les fonctionnalités »
  montre toujours les onze cases. Après « Continuer », la première arrivée
  est « Ma ferme » ; les ouvertures suivantes ne changent pas. Réglages dit
  comment la ferme a commencé. « Commencer par l'essentiel » disparaît. Une
  migration additive (0051) garde la façon choisie ; les fermes qui
  utilisent déjà le module ne voient rien changer.
- **Contrôles du dépôt** : les parcours navigateur ont 75 minutes au lieu
  de 50. Ils en prennent trente-deux à quarante-sept selon la machine de
  GitHub, et la vérification de cette PR a été coupée à 50 minutes pendant
  les parcours de la démonstration (run 45880035932). Aucun parcours ne
  change.

### Ajouté (simplifier l'usage du module, S6 : contrat de la mise en route guidée)

- **Contrat du lot S6** (`docs/simplification-s6-contract.md`, D-327) : à la
  première ouverture, trois façons de commencer à la place des onze cases ; une
  carte « Mise en route » dans « Ma ferme » (jusqu'à cinq étapes, lues sur les
  données de la ferme) ; les chiffres d'état des fiches de « Ma ferme ». Aucun
  code, aucun calcul ni aucune fonction retirée ; une seule migration, additive,
  prévue pour le code ; l'écran de bienvenue du contrat 3.8 est modifié, la 3.8
  reste close.

### Modifié (simplifier l'usage du module, S4, PR 4 : les liens, la visite, les contrats)

- **Tout mène à « Semaine »** (D-335, F940 à F946) : les liens
  d'« Aujourd'hui » (« Eau de la semaine », la ligne du plan, les
  propositions, « Fiabilité du calcul »), de « Matériel », « Ressources »,
  « Arrosages », « Réglages à relire » et du « + », et la notification de
  l'aspersion à reconsidérer, ouvrent « Semaine » à la bonne section, sans
  passer par les anciennes adresses, qui restent servies. « Noter la pluie »
  d'une autre page ouvre la fenêtre à l'arrivée. Les mots qui nommaient une
  page disparue changent : « Voir la semaine », « Ouvrir la semaine ». La
  visite guidée « Le planning » ouvre les plis du détail pour montrer ce
  qu'elle présente, au lieu d'un élément caché. Le « ? » de « Semaine » dit
  où est chaque chose. Aucun calcul, aucune règle d'enregistrement ne change.

### Modifié (simplifier l'usage du module, S4, PR 3 : les gestes de la semaine)

- **Agir depuis la semaine, sans changer de page** (D-335, F933 à F939) :
  « Comprendre ces chiffres » déplie sous le bilan les tuiles
  d'« Aujourd'hui » (l'eau visée, l'irrigation, la pluie réelle ou estimée,
  la pluie encore prévue, la soif de la semaine) ; « Changer l'eau visée »
  ouvre le pli des objectifs, le champ des millimètres prêt à la saisie ;
  « Noter la pluie » ouvre la fenêtre d'« Aujourd'hui » depuis le bilan, la
  ligne « Calcul approximatif » ou la ligne d'un jour dont la pluie manque
  (ce jour choisi), puis la semaine et le plan se relisent. Les flèches
  changent de semaine sans recharger la page (276 ms contre 307 à 414 ms
  pour les flèches d'avant, en local) ; « Exporter » télécharge la semaine
  affichée au format de l'historique. Une prévision absente se dit
  « Prévision indisponible : à vérifier », jamais zéro. Aucun calcul, aucune
  règle d'enregistrement ne change.

### Modifié (simplifier l'usage du module, S4, PR 2 : le premier niveau de la semaine)

- **La semaine se lit d'un coup d'œil** (D-335, F923 à F932) : la page
  « Semaine » commence par « ‹ Cette semaine › » (la semaine est dans
  l'adresse), la ligne du plan et « Recalculer », une phrase de faits
  (« 12 mm reçus sur 23 mm visés. Il manque encore 11 mm d'ici
  dimanche. »), ce qui demande l'attention, le bilan (une barre et trois
  chiffres : reçus, visés, arrosés), « Jour par jour » (sept lignes ; au
  téléphone, un créneau tient en une ligne avec « Valider » ;
  « Valider toute la semaine ») et « Jardin par jardin ». Les chiffres
  sont ceux d'« Aujourd'hui ». Tout ce que montraient le planning et
  « Objectifs et besoins » est derrière « Le détail », un pli fermé où
  chaque partie a son pli et sa ligne ; un lien vers un de ces blocs ouvre
  ses plis. L'écart du prévu se lit à l'ouverture de son pli. Aucun calcul,
  aucune règle d'enregistrement ne change.

### Modifié (simplifier l'usage du module, S4, PR 1 : une page, deux vues)

- **La semaine sur une page** (D-335, F916 à F922) : « Semaine » est une
  page, `/irrigation/semaine`. Sa vue « La semaine » montre, dans l'ordre
  d'avant et sans rien changer, le planning puis les objectifs et besoins ;
  sa vue « Les cumuls » est l'historique. Sous le titre, deux liens passent
  d'une vue à l'autre sans recharger ; ils remplacent la bande « La
  semaine ». La barre du bas et le menu de l'ordinateur ouvrent la page ;
  le menu nomme ses deux vues. Les adresses du planning, des besoins et de
  l'historique mènent à la page, avec leurs réglages d'adresse et leur
  ancre ; le lien du suivi par série ouvre « Par série ». Une ferme qui n'a
  coché que l'historique arrive sur « Les cumuls ». Aucun calcul, aucune
  règle d'enregistrement ne change.

### Modifié (simplifier l'usage du module, S5 : le budget de hauteur tenu)

- **« Arroser ou noter » plus court au téléphone pendant un arrosage**
  (D-342, F996, F997) : la carte de l'arrosage en cours se range plus
  serré (le nom à côté du minuteur, « En cours » à côté du réglage, des
  marges plus courtes, sans cadre bleu autour) et « 1. Où ? » commence à
  653 px au lieu de 800 px, sous le budget de 700 px. Rien n'est retiré :
  les trois valeurs, le détail des apports, la pompe et les deux boutons
  restent. « Fin estimée » dit l'heure seule le jour même (« 12 h 15 »),
  comme sur « Aujourd'hui ».

### Ajouté (contrat de l'ET0 horaire, sans code)

- **`docs/et0-horaire-contract.md`** (D-340) : l'ET0 du jour reste la
  référence, l'heure en donne la forme ; information seulement, aucun calcul
  changé ; trois PR de code HR1 à HR3 à venir.

### Modifié (simplifier l'usage du module, S5, PR 3 : l'entrée de la page et les mots)

- **« Arrosages » commence par le geste** (D-334, F908 à F915) : la page
  s'appelle « Arroser ou noter » ; viennent les arrosages en cours, le
  formulaire, puis les alertes du téléphone, les arrosages à venir et les
  compteurs. Au téléphone, « 1. Où ? » commence à 298 px au lieu de
  603 px. Arrivé par le « + », un retour « ‹ Aujourd'hui » ouvre le
  formulaire ; après « Démarrer », la page reste et un lien mène à
  « Aujourd'hui ». Au téléphone, la carte d'un arrosage en cours est plus
  courte (les mêmes boutons, côte à côte). « Fait comme prévu » s'appelle
  « C'est fait », comme sur « Aujourd'hui » ; la visite guidée suit les
  trois blocs. Aucun calcul, aucune règle d'enregistrement ne change.

### Modifié (simplifier l'usage du module, S5, PR 2 : « Planifier » et « Déjà fait »)

- **« Planifier » et « Déjà fait » comme « Arroser maintenant »** (D-333,
  F902 à F907) : les trois onglets d'« Arrosages » ont le même formulaire.
  « Planifier » demande « Où ? », « Quand ? », « Combien de temps ? » et
  son bouton dit « Planifier · demain à 6 h ». « Déjà fait » (à la place
  de « Déjà réalisée ») demande d'abord « De quand à quand ? », puis
  « Où ? » parmi le matériel posé à cette heure ; la durée se lit des
  dates, une phrase dit ce qui s'enregistrera, le bouton dit « Enregistrer
  cet arrosage ». Un seul matériel prêt est choisi d'office partout. Au
  téléphone, les trois onglets tiennent sur une ligne. L'Historique dit
  « Arroser maintenant » et « Déjà fait ». Aucun calcul, aucune règle
  d'enregistrement ne change.

### Modifié (simplifier l'usage du module, S5, PR 1 : « Arroser maintenant » en trois champs)

- **Arroser en trois champs** (D-332, F894 à F901) : sur « Arrosages »,
  l'onglet « Arroser maintenant » (le mot du « + ») demande « 1. Où ? »
  (une case ronde par matériel, son type et ses planches dessous ; un seul
  matériel prêt est choisi d'office), « 2. Combien de temps ? » (« − » et
  « + » de cinq en cinq, les pastilles « 30 min », « 1 h », et
  « Conseillé » quand le planning propose une dose du jour), puis
  « Démarrer · fin vers 10 h 50 ». Une phrase dit ce que l'arrosage
  apportera (« Soit 5 mm sur la planche, et 113 L. ») et la pompe qui
  s'applique ; une pompe dépassée et un créneau protégé restent visibles.
  La pompe, la note, la saisie en mm et la durée à la minute sont dans
  « Plus d'options ». Trois touches, sans clavier, pour lancer un
  arrosage. Aucun calcul, aucune règle d'enregistrement ne change ;
  « Planifier » et « Déjà réalisée » gardent leur formulaire pour l'instant.

### Modifié (simplifier l'usage du module, S3, PR 4 : les liens et les visites)

- **La visite guidée de la démonstration présente les trois endroits**
  (D-331, F890 à F893) : l'étape « Trois endroits » de « Bienvenue » dit à
  quoi sert « Aujourd'hui », « Semaine » et « Ma ferme », et ce que fait le
  « + » ; « Le module à la carte » dit que les endroits suivent les cases.
  Plus aucune bulle ne parle de « Plus » ni d'un menu « qui ne montre
  que… ».
- **Le « ? » d'« Aujourd'hui »** situe sa pastille « dans la barre du bas ou
  le menu ». Aucun écran, aucune adresse ne change.

### Modifié (simplifier l'usage du module, S3, PR 3 : le menu de l'ordinateur)

- **À l'ordinateur, le menu de gauche se range en trois endroits**
  (D-331, F885 à F889), tous dépliés, à la place de « Arroser, Équiper,
  Surveiller » : « Aujourd'hui » dans son encart et Arrosages ; « Semaine »
  et ses trois pages, qui gardent le jour ouvert ; « Ma ferme » et ses
  fiches, Réglages comprise, qui n'est plus à part. Les titres « Semaine »
  et « Ma ferme » sont des liens.
- **« + Arroser ou noter » en tête du menu** : la même feuille « Que
  voulez-vous faire ? » que le « + » du téléphone, en boîte de dialogue au
  milieu de la page. Toute page reste à un clic ; aucune adresse ne change,
  rien n'est retiré.

### Modifié (simplifier l'usage du module, S3, PR 2 : la barre du bas, le « + » et le chemin de retour)

- **Au téléphone, la barre du bas porte les trois endroits et le « + »**
  (D-331, F876 à F884) : Aujourd'hui, Semaine, le « + » rond au centre et
  Ma ferme, l'endroit de la page ouverte marqué. « Plus » et sa liste des
  pages disparaissent : chaque page est à deux touches au plus, par son
  endroit puis une fiche de « Ma ferme », la bande « La semaine » ou « Tous
  les arrosages ».
- **Le « + », « Que voulez-vous faire ? »** : « Arroser maintenant » et
  « Noter un arrosage déjà fait » ouvrent « Arrosages » sur leur
  formulaire ; « Noter la pluie » se fait dans la feuille même, sans
  changer de page, et la page se relit à la fermeture pour montrer la
  pluie. Rien ne s'enregistre sans un appui.
- **La bande « La semaine »** (Planning, Besoins, Historique) sous le titre
  des trois pages de la semaine, **le retour « ‹ Ma ferme »** sur les pages
  de « Ma ferme », **« Tous les arrosages »** en pied de « Votre journée ».
  À l'ordinateur, le menu de gauche ne change pas encore. Aucune adresse ne
  change, rien n'est retiré.

### Ajouté (simplifier l'usage du module, S3, PR 1 : le rangement et « Ma ferme »)

- **La page « Ma ferme »** (D-331, F868 à F875), à `/irrigation/ma-ferme` :
  une fiche par page qui dit ce que le module sait de la ferme (Matériel et
  placement, Ressources et pompes, Besoin par culture, Réserve du sol,
  Alertes météo, Alertes cultures, Réglages), seulement les cases cochées,
  Réglages toujours. Chaque fiche porte l'icône de la page, son nom, une
  ligne qui dit à quoi elle sert, et « À faire » en orange quand une étape
  de la mise en route attend sur cette page (« À faire : commune de la
  ferme »). Elle ouvre sa page sans recharger, la saison gardée. « Ma
  ferme » s'ajoute au menu, au-dessus de Réglages ; chaque page du module
  est désormais rangée dans un des trois endroits, « Aujourd'hui »,
  « Semaine » et « Ma ferme », que la barre du bas et le menu suivront.
  Aucune adresse ne change, rien n'est retiré.

### Modifié (simplifier l'usage du module, S2, PR 5 : la page à l'essentiel)

- **« Aujourd'hui » tient à l'essentiel, le reste dans « Le détail »**
  (D-330, F860 à F867) : en haut, la journée et ses cartes, puis le gel ou la
  chaleur seulement quand une alerte est annoncée, « La semaine » en une
  barre et une phrase (« 23,4 mm visés, ferme entière : 12 mm reçus. Il manque
  encore 11,4 mm d’ici dimanche. »), avec « Voir la semaine » et « Noter la
  pluie », une seule ligne « Calcul approximatif » quand une donnée manque,
  et une ligne d'eau quand une réserve ou une limite le demande. Les tuiles,
  l'eau et la réserve par jardin, l'eau disponible, la fiabilité, les trois
  jours de météo et la frise sont dans un pli fermé, « Le détail », qui dit
  ce qu'il contient : rien n'est retiré. Les liens qui visaient un bloc
  ouvrent le pli dessus. Au téléphone, les pastilles de l'en-tête laissent la
  place, la phrase les redit ; le même ordre à toutes les largeurs.

### Ajouté (simplifier l'usage du module, S2, PR 4 : noter la pluie d'un geste)

- **La pluie du pluviomètre se note depuis « Aujourd'hui »** (D-330, F854 à
  F859) : la tuile « Eau reçue » et la ligne « Pluie réelle incomplète »
  ouvrent la fenêtre « Noter la pluie ». Le jour (hier par défaut, jusqu'à
  sept jours en arrière, jamais un jour futur), le chiffre (virgule ou point,
  0 accepté, un champ vide jamais lu 0), un bouton qui dit le chiffre
  (« Enregistrer 8 mm ») ou « Remplacer par 5 mm » quand une mesure existe
  déjà ce jour-là, qu'elle dit. La réponse s'écrit sous le bouton qui l'a
  ouverte. Écriture par l'action d'« Objectifs et besoins », dont aucune règle
  ne change ; retirer une mesure reste là-bas. Pas de fenêtre pour une ferme
  toute sous abri.

### Modifié (simplifier l'usage du module, S2, PR 3 : l'arrosage à rattraper)

- **« Aujourd'hui » demande si un arrosage en retard a été fait, au lieu de
  deviner** (D-330, F850 à F853) : la carte dit « Prévu hier à 7 h.
  L’avez-vous fait ? » et porte deux boutons de même taille, « Je le fais
  maintenant » (le démarrage) et « C’est fait » (l'enregistrement tel que
  prévu, confirmé, avec un lien pour noter un arrosage fait autrement) ; « Ne
  pas le faire », confirmé, est dans « Autres choix ». « C’est fait »
  n'apparaît qu'une fois le créneau fini, et reste accepté sous restriction
  d'eau. Les règles de « Fait comme prévu » et de l'annulation ne changent
  pas.

### Modifié (simplifier l'usage du module, S2, PR 2 : terminer et reprendre depuis la carte)

- **« Aujourd'hui » termine, met en pause et reprend un arrosage sans changer
  de page** (D-330, F844 à F849) : une irrigation en cours porte « Terminer »,
  avec son compte à rebours (« Reste 52 min ») et « Mettre en pause » dans
  « Autres choix » ; en pause, « Reprendre », « Terminer » dessous ; à durée
  atteinte, « Fermez la vanne, puis appuyez sur « Terminer ». ». « Terminer »
  ouvre la même fenêtre que sur « Arrosages », l'heure réelle à confirmer ;
  arrêtée en route, l'irrigation devient ce qui reste, avec « Reprendre ce qui
  reste ». Ce sont les gestes d'« Arrosages », sans règle nouvelle.

### Modifié (simplifier l'usage du module, S2, PR 1 : valider et démarrer depuis la carte)

- **« Aujourd'hui » valide et démarre un arrosage sans changer de page**
  (D-330) : la carte d'une proposition du plan porte un seul bouton,
  « Valider », avec « Démarrer tout de suite » dessous ; « Autres choix »
  range « Changer l'heure ou la dose » (le formulaire du planning) et « Pas
  à cette heure » (le refus du planning, confirmé d'une ligne). Validée, la
  carte devient « Planifiée » avec « Démarrer », la réponse et le focus sur
  elle. La carte d'une irrigation planifiée porte « Démarrer » ; « Modifier
  ou annuler » est dans « Autres choix ». Ce sont les mêmes gestes que sur le
  planning et « Arrosages », avec les mêmes gardes ; le planning ne change
  pas. « Valider au planning » disparaît.

### Ajouté (simplifier l'usage du module, S5 : contrat de l'arrosage en trois champs)

- **Contrat du lot S5** (`docs/simplification-s5-contract.md`, D-327) : le
  formulaire d'arrosage tient en trois champs (où, combien de temps, démarrer)
  et « Plus d'options » (pompe, note, saisir en mm). Aucun code, aucun calcul
  ni aucune règle d'écriture changés ; les précautions restent au premier
  niveau. Ne touche pas l'écran de bienvenue du contrat 3.8 (lot S6).

### Ajouté (simplifier l'usage du module, S4 : contrat de la semaine sur une page)

- **Contrat du lot S4** (`docs/simplification-s4-contract.md`, D-327) : une
  page « Semaine » réunit le planning, « Objectifs et besoins » et « Historique
  et cumuls » en deux vues (la semaine, les cumuls) ; une phrase, trois chiffres,
  les jours et les jardins au premier niveau, le reste derrière « Le détail ».
  Aucun code, aucun calcul ni aucune fonction retirée ; les trois anciennes
  adresses sont gardées.
### Modifié (simplifier l'usage du module, S1, PR 3 bis : l'Historique comme « Aujourd'hui »)

- **« Historique et cumuls » dit l'objectif d'« Aujourd'hui »** (D-329,
  décision du porteur du 25 novembre 2026) : l'objectif d'une période, par
  lieu comme par série, est la moyenne sur les seules planches qui ont un
  objectif, et la carte « Objectif » dit combien en ont un (« 7 planches sur
  10 ont un objectif ») ; les planches sans objectif n'y comptent plus pour
  zéro. La semaine en cours dit le même chiffre qu'« Aujourd'hui » : sur la
  démonstration, la Ferme des Trois Noues passe de 16,5 à 23,4 mm au début
  de l'été. L'écart compare cet objectif à l'eau reçue par ces mêmes
  planches, et la carte le dit (« Eau reçue par ces 7 planches : 12,4 mm »).
  Quand chaque planche a un objectif, rien ne change. L'export CSV garde ses
  colonnes.

### Modifié (simplifier l'usage du module, S1, PR 3 : un seul objectif)

- **« Objectifs et besoins » dit le même objectif qu'« Aujourd'hui »**
  (D-328) : la ligne de résumé et la tuile « Eau visée cette semaine »
  montraient l'objectif saisi pour toute la ferme, quand « Aujourd'hui »
  montrait la moyenne des objectifs de chaque planche, ceux des jardins et
  des planches compris. Les deux pages lisent maintenant le même calcul et
  la même phrase, « 5,2 mm visés, ferme entière » ou « 23,4 mm visés, 7
  planches sur 10 ont un objectif ». Le besoin, l'écart et l'objectif
  automatique ne changent pas. L'Historique suivra (D-329).

### Modifié (simplifier l'usage du module, S1, PR 2 : les mots)

- **Les titres et les boutons parlent comme le champ** (D-328) :
  « Objectifs hydriques » devient « Eau visée cette semaine », « Reste à
  apporter » « Il manque encore », « Besoins d'irrigation » « Ce qu'il reste
  à arroser », « Faisabilité et répartition de l'eau » « Y a-t-il assez
  d'eau ? », « Volume mobilisable » « Eau utilisable », l'ET0 « Soif de la
  semaine », « Culture de référence » « À quelle culture ressemble cette
  espèce ? », « Coefficients culturaux » « Réglages fins des cultures (pour
  les experts) », « Apport horaire » « Ce que ce matériel apporte en une
  heure », « Créneaux protégés » « Heures où l'on n'arrose pas » et
  « Reliquat » « Ce qui reste d'un arrosage arrêté », avec « Reprendre ce
  qui reste ». RFU et ET0 restent dans le « ? » et le détail, pour qui lit
  un document d'Ouvre ta ferme ou de Tlaloc. Les noms du menu, l'export CSV
  et les notifications ne changent pas.

### Modifié (simplifier l'usage du module, S1, PR 1 : le chapeau d'une ligne)

- **Le haut de chaque page tient en une ligne** (D-328) : le titre, son
  « ? » et, là où elle sert, la saison. La ligne « Dernière lecture
  réussie… Actualiser » ne se montre plus que si la lecture d'Ouvre ta
  ferme a échoué ou date de plus de 24 heures ; « Actualiser » et la date
  sont toujours dans le menu du compte (l'initiale, en haut à droite).
  « Arrosages » ne propose plus de choisir la saison : on y travaille dans
  la saison en cours, et une autre saison s'ouvre depuis « Historique et
  cumuls ». Les phrases d'explication qui disaient chaque jour la même chose
  en tête de dix pages sont passées dans le « ? » ; les mises en garde sur
  le gel restent. Au téléphone, le premier bloc utile de chaque page monte
  de 44 à 147 px.

### Décidé (simplifier l'usage du module)

- **Contrat du lot S3 écrit** (trois endroits) : « Aujourd'hui », « Semaine »,
  « Ma ferme » et un « + » pour arroser, noter la pluie ou noter un arrosage
  fait, à la place de la barre du bas à quatre entrées et de « Plus ». Rien
  n'est codé : aucune page ne change encore, aucune adresse non plus.
  Contrat : `docs/simplification-s3-contract.md`.

- **Contrat du lot S2 écrit** (« Aujourd'hui » où l'on fait tout) : un seul
  bouton qui change de nom sur la carte (Valider, Démarrer, Terminer),
  l'arrosage à rattraper (« Je le fais maintenant » ou « C'est fait »), la
  pluie notée d'un geste, la page à l'essentiel. Rien n'est codé : aucune page
  ne change encore. Contrat : `docs/simplification-s2-contract.md`.

- **Six lots de simplification retenus, contrat du lot S1 écrit** (D-327) :
  trois endroits, valider-démarrer-terminer depuis la carte d'« Aujourd'hui »,
  trois façons de commencer, les mots du champ. Rien n'est codé : aucune
  page ne change encore. Contrat : `docs/simplification-s1-contract.md`.

### Ajouté (heures de silence des notifications, H3)

- **Les heures de silence se règlent dans « Réglages »** (D-326) : dans
  « Notifications du téléphone », le pli « Messages de la ferme » porte la
  case « Heures de silence » ; allumée, le début (20 h à 23 h 45), la fin
  (4 h à 9 h) et la case « Laisser passer les alertes de gel », 22 h à 6 h
  proposées. Une phrase dit ce qui passe toujours et ce qui attend ; trois
  avertissements, qui n'empêchent rien : le rappel du soir qui ne partira
  pas, la plage qui vaut pour tous les téléphones de la ferme, et la
  dernière alerte qui n'a trouvé aucun appareil. La ligne du pli dit
  « Silence de 22 h à 6 h. ». Enregistrer le réglage déplace aussi les
  alertes de retard déjà programmées des irrigations à venir. C'est le
  premier moyen d'allumer la plage : une ferme qui ne l'allume pas ne voit
  rien changer.

### Ajouté (heures de silence des notifications, H2)

- **Les notifications suivent les heures de silence de leur ferme**
  (D-324) : une alerte météo ou par culture, le message du matin et le
  retard d'une irrigation planifiée qui tomberaient dans la plage
  attendent sa fin, puis partent avec le même texte ; la fin d'un arrosage
  démarré et le gel, case cochée, passent toujours ; le rappel du soir qui
  tomberait dans la plage ne part pas. Une alerte retenue est enregistrée à
  son heure, et son historique dit « Retenue jusqu'à 6 h (heures de
  silence) », puis « Envoyée à 6 h, à la fin des heures de silence ». Si
  la retenue échoue, la notification part tout de suite plutôt que perdue.
  Rien ne change encore pour aucune ferme : aucun écran n'allume la plage
  (H3).

### Ajouté (heures de silence des notifications, H1)

- **La règle et le réglage des heures de silence** (D-321) : chaque ferme
  aura une plage de nuit, éteinte tant qu'elle ne l'allume pas, de 22 h à
  6 h proposée. La règle dit, pour chaque notification, si elle part tout
  de suite (la fin d'un arrosage, le gel si sa case est cochée), si elle
  attend la fin de la plage, ou si elle ne part pas (le rappel du soir) ;
  la fin se prend sur l'horloge de Paris, même la nuit du changement
  d'heure. Le réglage est gardé par ferme et écrit au journal des
  modifications. Rien ne change encore pour aucune ferme : aucune
  notification ne lit la règle (H2) et aucun écran ne l'allume (H3).
### Corrigé (lenteur du module, N2)

- **Le module s'ouvre plus vite** (D-323) : l'application installée, le logo
  et les favoris mènent directement à « Aujourd'hui » (ou à la première page
  cochée), sans attendre la page « Ouverture du module… » qui rechargeait
  tout. Les liens des anciennes notifications mènent toujours au bon bloc.

### Corrigé (lenteur du module, N3)

- **Le serveur relit beaucoup moins la base** (D-325) : pendant une
  requête, l'espace de la ferme, le choix des fonctionnalités, l'accueil et
  la préférence météo ne sont lus qu'une fois, au lieu d'une fois par
  service qui les demande ; ouvrir « Aujourd'hui » demande 98 lectures au
  lieu de 176. Rien n'est gardé d'une requête à l'autre ni d'une ferme à
  l'autre ; toute écriture vide cette mémoire.

### Corrigé (lenteur du module, N1)

- **Un clic du menu ne recharge plus tout le module** (D-322) : le menu de
  gauche, la barre du bas et la feuille « Plus » du téléphone ne demandent
  plus que la page voulue, sans relancer toute l'application ; le
  changement de page est plus court, surtout au téléphone. La page suivie
  garde son titre, sa marque dans le menu et le retour du navigateur ; le
  clavier repart de son contenu.

### Ajouté (objectif automatique sur l'ET0, O4)

- **Le réglage « Objectif automatique » se voit et s'allume** (D-319) : dans
  « Objectifs et besoins », volet « Objectifs hebdomadaires », un
  interrupteur, éteint au départ. Allumé, une planche sans objectif saisi
  suit chaque matin le besoin de sa culture, ou l'ET0 ; un objectif saisi
  passe toujours avant, et le volet propose « Vider les objectifs » quand
  des planches en gardent un. L'origine de l'objectif se lit partout
  (tableau des besoins et sa bulle, fiche de la culture, « Aujourd'hui »,
  planning, historique) ; « Adopter la proposition » disparaît quand
  l'objectif suit déjà la culture ; « Fiabilité du calcul » dit les jours
  sans ET0. Réglage éteint, rien ne change.

### Ajouté (objectif automatique sur l'ET0, O3)

- **Les semaines closes de l'objectif automatique ne bougent plus**
  (D-318) : quand une ferme l'allumera, chaque matin enregistrera
  l'objectif automatique de chaque semaine finie, planche par planche ;
  relire la météo ou corriger un Kc après coup ne la changera plus. Une
  semaine finie pas encore enregistrée sera dite provisoire dans
  l'historique, et le matin suivant la rattrapera. Le compte rendu du
  calcul du matin gagne une étape « objectif automatique ». Rien ne change
  encore pour aucune ferme : aucun écran ne l'allume (O4).

### Documenté (heures de silence des notifications)

- **Le contrat des heures de silence** (D-320, `docs/heures-de-silence-contract.md`) :
  une plage de nuit par ferme, éteinte tant que la ferme ne l'allume pas ;
  la fin d'un arrosage et le gel passent, le reste attend la fin de la plage.
  Aucun code, aucune ferme ne change.

### Ajouté (objectif automatique sur l'ET0, O2)

- **Le réglage « Objectif automatique » de chaque ferme et ses lecteurs**
  (D-317) : le réglage est gardé par ferme, geste par geste, et chaque
  geste s'écrit au journal des modifications. Quand une ferme l'allumera,
  le besoin, le planning, la faisabilité, « Aujourd'hui », l'aide du
  formulaire d'irrigation, les fiches, l'écart, l'historique et les séries
  liront tous la même règle ; un jour sans valeur y sera compté à part,
  jamais pour zéro. Rien ne change encore pour aucune ferme : aucun écran
  ne l'allume (O4).

### Ajouté (objectif automatique sur l'ET0, O1)

- **La règle de l'objectif automatique** (D-316) : quand une ferme
  l'allumera, l'objectif de la semaine d'une planche suivra, les jours sans
  objectif saisi, le besoin de sa culture, sinon l'ET0 du jour, corrigée
  par l'abri ; un objectif saisi passera toujours avant, et un jour sans
  ET0 sera nommé, jamais compté pour zéro. Le porteur a maintenu ce choix
  le 24 novembre 2026 (D-309). Rien ne change encore pour aucune ferme :
  aucun écran ne l'allume, aucun calcul ne la lit (O2 à O4).

### Modifié (« Aujourd'hui » mène aux menus, L6)

- **Au téléphone, « Aujourd'hui » commence par la journée** (D-315) :
  « Votre journée » et « Gel ou chaleur » passent juste sous l'en-tête,
  avant les chiffres de la semaine ; la première irrigation à faire n'est
  plus à plus d'un écran du haut. L'ordinateur ne change pas.

### Corrigé (« Aujourd'hui » mène aux menus, L5)

- **La mise en page de « Aujourd'hui »** (D-314) : sur ordinateur, un bloc
  plus court que son voisin garde son contenu en haut, sans grand vide au
  milieu ; au téléphone, l'heure d'une irrigation ne chevauche plus son
  texte, et le nom de chaque jardin des jauges se lit en entier.

### Modifié (« Aujourd'hui » mène aux menus, L4)

- **Sur « Aujourd'hui », la réponse s'écrit sous le bouton** (D-313) :
  « L’irrigation a démarré. », « Plan calculé. » ou un refus se lisent
  sous le bouton pressé, dans l'écran, et non plus en haut de la page ; une
  irrigation démarrée garde sa réponse en passant « En cours ».

### Ajouté (« Aujourd'hui » mène aux menus, L3)

- **Les autres liens de « Aujourd'hui »** (D-312) : un jour de gel ou
  d'alerte mène à sa page d'alertes ; une donnée à jour de « Fiabilité du
  calcul » mène à la page où elle se saisit ; « Plan calculé … » mène au
  planning ; une journée sans rien à faire propose « Voir le planning de la
  semaine » ou « Planifier un arrosage » ; une proposition à valider dit
  « Valider au planning » au lieu d'« Ouvrir ».

### Ajouté (« Aujourd'hui » mène aux menus, L2)

- **Les jauges de « Aujourd'hui » mènent à leur page** (D-311) : une ligne
  de « Eau de la semaine » ouvre les besoins de son jardin, une ligne de
  « Réserve du sol » le sol de son jardin, une cuve sa carte où son volume
  se corrige ; « Eau disponible » gagne le lien « Ressources et pompes » ;
  au téléphone, le lien de chaque bloc passe en bas, bien visible.

### Ajouté (« Aujourd'hui » mène aux menus, L1)

- **Les quatre tuiles de la semaine mènent à leur menu** (D-310) : un
  appui sur « Objectif de la semaine » ouvre les objectifs de la semaine,
  sur « Eau reçue » la saisie d'une pluie mesurée, sur « Reste à apporter »
  les besoins par planche, sur « Eau utilisée » les jours de la semaine ; le
  mot d'action est écrit sur chaque tuile. « rien aujourd'hui » remplace
  « dont 0 m³ aujourd'hui » ; « 7 planches sur 10 ont un objectif ».

### Documenté (« Aujourd'hui » mène aux menus, et l'objectif automatique sur l'ET0)

- **Deux contrats écrits sans code** (D-308, D-309), sur les demandes du
  porteur du 24 novembre 2026. `docs/aujourdhui-liens-contract.md` : les
  tuiles et les jauges du tableau de bord « Aujourd'hui » mènent à leur
  menu, la réponse d'un geste s'écrit sous le bouton, la mise en page du
  téléphone est corrigée ; six PR de code, affichage seul.
  `docs/objectif-automatique-contract.md` : l'objectif de la semaine peut
  suivre chaque matin le besoin de la culture, sinon l'ET0, quand la ferme
  l'allume ; un objectif saisi passe toujours avant ; quatre PR de code.
  Cette seconde décision change D-010 et D-045 et revient sur D-054 :
  aucun code avant la confirmation du porteur.
### Corrigé (alertes sur le téléphone, C5)

- **Les pages d'alertes disent la dernière lecture de la météo** (D-307) :
  son heure, en orange au-delà de 3 heures avec ce que cela veut dire pour
  les alertes, et, dans un pli, pourquoi une alerte peut arriver en retard.
  Aucune migration.
- En ligne le 24 novembre 2026 : #185 à 11 h 25 (run 45369110943, cinq jobs
  verts) ; #186 à 11 h 55 (run 45375391314, cinq jobs verts, planificateur
  redéployé avec le déclencheur de la relecture) ; #187 à 12 h 29 (run
  45380954584) ; #188 à 13 h 00 (run 45385740978) ; #189 à 13 h 36 (run
  45390228188), cinq jobs verts chacun.

### Corrigé (alertes sur le téléphone, C4)

- **L'écran des alertes dit quand l'appareil n'est plus inscrit** (D-306) :
  quand l'autorisation des notifications est donnée mais que l'inscription
  de l'appareil s'est perdue, l'écran « Alertes météo » le dit, en orange,
  avec le bouton « Réactiver les notifications » ; le même bouton quand le
  service n'a pas pu inscrire l'appareil. Avant, l'appareil se disait
  « pas encore » inscrit. Aucune migration.

### Corrigé (alertes sur le téléphone, C3)

- **La veille de 9 h prévient l'exploitant des alertes non délivrées**
  (D-305, F756) : une seule alerte d'une ferme partie sans atteindre un
  appareil dans les 24 dernières heures fait partir sa notification
  « alertes non délivrées », au lieu du silence ; le nombre d'alertes, de
  fermes et les causes, jamais le nom d'une ferme. Sans alerte non
  délivrée, rien ne change. Aucune migration.

### Corrigé (alertes sur le téléphone, C2)

- **Les alertes non délivrées se voient sur la page d'état** (D-304,
  F755) : la carte de chaque ferme compte, sur 7 jours et sur 24 heures,
  ses alertes météo et par culture parties sans atteindre un appareil
  (aucun appareil inscrit, échec de l'envoi, envoi interrompu), en rouge
  dans les 24 heures, en orange au-delà ; des nombres seulement. Aucune
  migration.

### Corrigé (installation sur le téléphone, logo du module)

- **Le module s'installe sur le téléphone comme une application** (D-302) :
  le navigateur demandait le manifeste sans la session Cloudflare Access,
  qui le renvoyait vers la connexion, et le manifeste ne nommait qu'une
  icône SVG, refusée par Chrome pour Android. La page déclare désormais le
  manifeste avec `crossorigin="use-credentials"` ; le manifeste nomme des
  icônes PNG de 192 et 512 pixels et une icône à masque.
- **Un logo pour le module, choisi par le porteur** (D-302) : une goutte
  d'eau dont le bas montre des planches et leurs goutteurs. Il remplace les
  quatre carrés bleus dans l'onglet et les favoris, devient l'icône de
  l'application installée et de l'écran d'accueil de l'iPhone, s'affiche
  sur la notification de fin d'irrigation et sur le site public.
- En ligne le 24 novembre 2026 à 11 h 25 (#185, run 45369110943, cinq jobs
  verts) ; le porteur l'a installé sur son téléphone (Android, Chrome) :
  « Tout fonctionne. » (12 h 51).

### Corrigé (alertes sur le téléphone, C1)

- **Les prévisions sont relues dans la journée pour les alertes** (D-303,
  section 6 octies de la roadmap) : à 9 h 30, 12 h 30, 15 h 30, 18 h 30 et
  21 h 30, heure de Paris, le planificateur relit 7 jours de prévisions des
  seules fermes qui ont une alerte active, puis évalue leurs alertes météo,
  de gel et d'aspersion, sans que personne ouvre le module. Avant, un gel
  apparu dans les prévisions après 6 h 15 n'alertait qu'à l'ouverture du
  module (constat du porteur, 24 novembre 2026). Une même alerte ne part
  jamais deux fois. Coût : 5 lectures de prévisions de plus par jour et par
  lieu, dans les offres gratuites de Visual Crossing (5 enregistrements sur
  1 000) et d'Open-Meteo (5 appels sur 10 000). Nouvelle tâche du registre
  `weather-intraday`, surveillée par la veille. Aucune migration.
- En ligne le 24 novembre 2026 : #184 à 10 h 17 (run 45359207603, cinq jobs
  verts).

### Changé (la jauge sur le moteur commun)

- **La jauge de la réserve du sol est calculée par le moteur hydrique
  commun** (fusion des moteurs, étape 3, PR 2 ; D-301, D-270) :
  l'interrupteur passe sur `commun` après trois matins de suite sans écart,
  sans échec et sans planche laissée de côté (22, 23 et 24 novembre 2026 :
  164 planches, 5 084, 6 068 puis 5 904 jours comparés). Sur la ferme du
  porteur, aucun chiffre ne change ; ailleurs, deux données impossibles
  rendent la jauge inconnue au lieu d'un chiffre faux : une RFU de 0 mm/m
  (« aucune RFU saisie ») et une ET0 négative ou illisible sous un couvert
  (« ET0 manquante »). L'ancien calcul reste derrière l'interrupteur jusqu'à
  la PR 3 : tous les tests le rejouent (`pnpm test:jauge-ancien-calcul`) et
  la comparaison du matin compare dans l'autre sens.
- En ligne le 22 novembre 2026 : #183 à 20 h 04 (run 45055688184, cinq jobs
  verts).

### Corrigé (page de confidentialité)

- **La page publique de confidentialité ne promet plus de relecture
  juridique** (D-300, suite de D-299) : sa note dit désormais « Il n'a pas
  été relu par un juriste. », sans « il le sera avant qu'une autre ferme
  […] soit reliée » ; texte daté du 22 novembre 2026. Le test du site fige
  la phrase et vérifie qu'aucune relecture n'est promise.
- En ligne le 22 novembre 2026 : #182 à 19 h 02 (run 45049763436, cinq jobs
  verts).

### Décidé (relecture juridique)

- **Relecture juridique abandonnée par le porteur** le 22 novembre 2026 à
  17 h 50 (D-299) : condition d'entrée E6 du pilote levée, textes toujours
  non relus par un juriste, responsabilité prise par le porteur. Registres
  seuls, aucun code.
- En ligne le 22 novembre 2026 : #181 à 17 h 34 (run 45041483079, cinq jobs
  verts).

### Corrigé (icône de l'onglet)

- **L'onglet du navigateur porte l'icône du module** (D-298) : la page ne
  déclarait aucune icône, et un navigateur ordinaire demandait
  `/favicon.ico`, absent du site, avec une erreur 404 dans sa console. La
  page déclare désormais `/favicon.svg`, l'icône du manifeste, dans
  l'application et la démonstration ; le parcours P0 le vérifie.
- En ligne le 22 novembre 2026 : #180 à 16 h 25 (run 45035287223, cinq jobs
  verts, migration 0046 appliquée sur les deux bases).
- Recette des améliorations n° 2 à 7 : les écarts E1 (journal sans
  rechargement) et E2 (cas d'écart de la démonstration) constatés corrigés
  sur la démonstration en ligne le 22 novembre 2026.

### Sécurité (outillage : `next` 16.4.6)

- **`next` 16.4.3 → 16.4.6, les sept alertes modérées fermées** (D-296) :
  `next` et `eslint-config-next` passent en 16.4.6 ; `pnpm audit` ne
  signale plus rien. Le site est servi par vinext, qui remplace lui-même
  les imports `next/*` : rien ne change à l'écran ni dans le code.

### Ajouté (Démonstration : le cas d'écart de l'amélioration n° 5)

- **La démonstration montre le bloc « L'eau apportée s'écarte du prévu »**
  (D-295, F747) : au début de l'été de la « Ferme des Trois Noues », le
  goutte-à-goutte du clos a été prévu, les trois semaines d'avant, pour les
  deux tiers de la durée qu'il a faite. « Planning de la semaine » porte le
  bloc pour S01 et S02 : 50 % d'eau en plus chaque semaine, la cause du
  débit, 6 mm/h réglés, 4 mm/h proposés, et « Adopter ». Rien d'autre ne
  change dans le jeu ; « Adopter » ne touche que l'espace du visiteur, et la
  remise à zéro, du bouton comme de la nuit, rend le cas. Nouveau parcours
  V11 de la démonstration.

### Ajouté (archive des prévisions J+1 à J+7)

- **La prévision de la veille n'est plus perdue** (D-297,
  `docs/forecast-archive-contract.md`, migration 0046) : chaque jour, la
  première lecture réussie des prévisions est gardée pour les sept jours
  suivants, par exploitation, sans jamais être écrasée, pendant 24 mois.
  Elle servira plus tard à comparer prévu et réalisé. Aucun appel météo de
  plus, aucun écran, aucun calcul changé ; un échec de l'archive ne bloque
  jamais la météo. Inscrite aux plans d'effacement et de conservation,
  purgée par la tâche du matin.
- En ligne le 22 novembre 2026 : #177 à 13 h 56 (run 45022773652), #178
  à 14 h 38 (run 45026416442), #179 à 15 h 21 (run 45030394463), cinq jobs
  verts chacun.

### Documentation (revue de l'isolation de la 4.3 à la 4.5, registres)

- **La revue de l'isolation de la 4.3 à la 4.5** (condition E8 de la fiche
  d'entrée du pilote), faite le 22 novembre 2026 par un fil à part, sur
  `main` à `ba8cbde`, sans code : aucune fuite de données entre fermes ; un
  défaut à corriger avant l'essai E2 et le pilote (le message du matin et le
  rappel du soir partagent leur identifiant d'alarme d'une ferme à l'autre :
  un message se perd et il est noté parti), correctif retenu, codé le même
  jour dans un fil à part (#176) ; l'état des points D2 à D5 du 18 novembre
  2026 (D2 et D5 fermés, D3 ouvert, D4 venu avec le correctif). Rapport dans le dossier du projet, résumé dans
  l'état du projet et la roadmap. Aucun code, aucun contrôle rejoué pour la
  PR.
- **Les constats du 22 novembre 2026 pour la fiche d'entrée** (E5, E7, E9)
  consignés dans l'état du projet ; la fiche elle-même reste vide, comme le
  veut sa règle (moins de trois lignes ouvertes).
- **Heures de mise en ligne** des améliorations n° 4 (#172) et n° 5
  (#173) : la fin de leur run, le 22 novembre 2026 à 4 h 34 et 5 h 00,
  comme les autres entrées.
- En ligne le 22 novembre 2026 : #174, eslint 10, fusionnée à 11 h 40 et
  déployée à 12 h 13 (run 45013604410, cinq jobs verts).

### Corrigé (Améliorations, n° 2 et 3 : une alarme par espace)

- **Le message du matin et le rappel du soir ne se perdent plus quand
  plusieurs fermes envoient le même jour** (D-293, F744, F745) : leur
  identifiant d'alarme et leur étiquette portent l'espace de la ferme
  (`morning:<espace>:<jour>`, `evening:<espace>:<jour>`), et un refus du
  service de notification n'est plus compté comme un envoi : le message se
  réessaie. Le test promis par F366 (point D4 de la revue de l'isolation)
  est ajouté : la date de la ferme gardée s'écrit partout au même format
  UTC.

### Modifié (outillage : eslint 10)

- **eslint 10, l'alerte minimatch fermée** (D-292) : `eslint` 9.39.4 →
  10.15.0, typescript-eslint 8.68.0 → 8.73.0 ; `minimatch` 10.2.6,
  vulnérable (GHSA-g3hv-75wg-m249), quitte l'outil de lint. Trois greffons
  d'`eslint-config-next` acceptés sous eslint 10 (`pnpm-workspace.yaml`),
  les épinglages `brace-expansion@5` et `js-yaml@4` levés. Rien ne change
  dans le site servi ni dans les règles de lint.

### Corrigé (Améliorations, n° 7 : le journal sans recharger la page)

- **Un changement fait dans « Réglages » paraît aussitôt dans « Journal
  des modifications »** (D-294, F746, écart E1 de la recette du
  22 novembre 2026) : la ligne du pli et ses cartes se relisent dès que le
  changement est enregistré, pli fermé comme ouvert, sans recharger la
  page ; le journal se relit aussi quand on rouvre son pli, ce qui montre
  un changement fait dans un autre onglet. Avant, il fallait recharger la
  page ; rien n'était perdu.
- En ligne le 22 novembre 2026 : #176, une alarme par espace pour le
  message du matin et le rappel du soir, fusionnée à 12 h 22 et déployée à
  12 h 57 (run 45016969088, cinq jobs verts).

### Ajouté (Améliorations, n° 7, PR 8 : les réglages restants)

- **Les réglages restants écrivent eux aussi au journal des
  modifications** (D-289, F725 à F729) : les Kc corrigés, les cultures de
  référence propres à la ferme, la correspondance des espèces, l'effet des
  abris (K_abri), le paillage plastique d'une planche, les filets
  d'ombrage, les options du besoin par culture, le classement d'un jardin
  sous abri ou de plein champ, les groupes de jardins et le lieu de la
  météo. Chacun a sa carte dans « Journal des modifications », famille
  « Réglages », avec l'avant et l'après de chaque champ changé. Restent
  hors du journal, avec leur raison : l'état des synchronisations météo, le
  report des groupes de jardins d'une saison sur l'autre, la proposition
  du module pour un jardin.

### Ajouté (Améliorations, n° 7, PR 7 sur 7)

- **« Journal des modifications » dans « Réglages »** (D-288, F722 à F724) :
  en bas de la page, un pli fermé dont la ligne dit combien de
  modifications et la dernière ; ouvert, les 50 dernières, une carte par
  modification : quand, « Vous » ou « Une autre personne connectée », ce
  qui a changé et sur quoi (un matériel, une semaine et sa planche…), puis
  chaque champ changé, de l'ancienne à la nouvelle valeur, avec son unité.
  Un filtre par famille (objectifs, réglages, matériel et ressources),
  « Voir plus » par 50. Lecture seule, toujours là, sans case à cocher. Le
  journal commence à sa mise en service : une phrase le dit, et une liste
  vide dit « Aucune modification enregistrée depuis le … ».

### Ajouté (Améliorations, n° 7, PR 6 sur 7)

- **Le matériel et les ressources écrivent au journal des modifications**
  (D-287, F721) : un matériel créé, modifié, rangé, ressorti, copié ou
  effacé, ses réglages (débit, profil d'une aspersion), les pompes et leurs
  origines, la pompe par défaut d'un matériel, les ressources en eau et leur
  débit mesuré, les réserves, leurs liaisons, l'alimentation par défaut et
  les poses (posée, réglage ou planches changés, retirée). Une valeur
  désignée par un identifiant (une ressource, une réserve, un réglage, une
  pompe) se lit par son nom, avant comme après. Sans migration.

### Ajouté (Améliorations, n° 7, PR 5 sur 7)

- **Les objectifs et les réglages écrivent au journal des modifications**
  (D-286, F719, F720) : un objectif hydrique posé, adopté d'une proposition
  ou retiré, le seuil minimal de besoin, la décision sur le besoin d'une
  planche, les réglages du planning, les créneaux protégés, la limite d'eau
  de la journée et celle d'une ressource, le sol d'une parcelle, les
  réglages du sol, la profondeur des racines, les alertes météo, les
  alertes par culture (réglages, seuil de gel, dessèchement), les
  fonctionnalités, le message du matin et le rappel du soir. Chaque geste
  écrit sa ligne dans son lot, avec les seuls champs changés ; un réglage
  jamais enregistré part de ses valeurs de départ. Sans migration.

### Ajouté (Améliorations, n° 7, PR 4 sur 7)

- **Le journal des modifications, sa table et sa règle** (D-285, F716 à
  F718) : une table par ferme garde, pour chaque changement d'un objectif,
  d'un réglage ou du matériel, qui l'a fait, quand, et la valeur d'avant et
  d'après des seuls champs changés ; la ligne s'écrit dans le même lot que
  le changement, jamais l'un sans l'autre. Elle ne se modifie ni ne
  s'efface, sauf avec la ferme ; elle est à l'export et à l'effacement de
  la ferme ; la page de confidentialité le dit. L'inventaire range chaque
  table et chaque écrivain : un écrivain oublié fait échouer la CI. Les
  écrivains sont branchés par les PR 5 et 6, la lecture par la PR 7.
  Migration 0044, additive.

### Modifié (Tranche 4, borne de l'ET0)

- **L'ET0 du jour admise jusqu'à 15 mm** (D-232) : un jour de forte
  évaporation, de 12 à 15 mm, se calcule au lieu de bloquer le besoin du
  jour ; au-delà, le jour reste bloqué, comme avant. Décision partagée avec
  le moteur commun (MC-37).

### Documentation (les documents du pilote, 4.6, PR 1)

- **Quatre documents pour le pilote multi-fermes** (D-260) : le modèle
  d'accord avec une ferme (à relire par un juriste avant tout envoi), la
  grille de recette avec le protocole « une ferme ne voit jamais l'autre »,
  la fiche de retour et la fiche d'entrée aux douze conditions. Sans code,
  sans aucun nom ni donnée de ferme ; rien n'est envoyé.

### Ajouté (registres : sept améliorations validées)

- **Section 6 septies de la roadmap et D-280** : les sept idées d'amélioration
  proposées le 6 novembre 2026 sont inscrites après vérification dans le code
  (n° 1 et 3 existent, n° 6 en partie ; n° 2, 4, 5 et 7 à faire), après la
  Tranche 4 ; les n° 4 et 5 sont réservées à l'avis agronomique du porteur.
  Aucun code, aucun contrôle rejoué.
- **Contrat court des n° 6, 2, 3 et 7 et D-281** :
  `docs/ameliorations-6-2-3-7-contract.md` (panneau « données manquantes »
  par planche, message unique du matin, rappel du soir, journal des
  modifications, sept PR de code) ; le porteur avance leur démarrage sans
  attendre la Tranche 4, fusion après la file en cours. Aucun code, aucun
  contrôle rejoué.

### Corrigé (parcours navigateur)

- **P12, au téléphone, ne dépend plus de l'heure où il tourne** : à la fin
  de la soirée, sa première proposition tombe le lendemain, un jour replié
  quand aujourd'hui porte encore des propositions ou des arrosages validés
  d'autres parcours (F11). Il la montre désormais en dépliant son jour,
  comme ses autres cartes. Il avait échoué en CI le 20 novembre 2026 à
  23 h 45 (#147), et P26, P32, P37 et P38 derrière lui, devant l'objectif
  qu'il avait laissé.

### Ajouté (Améliorations, n° 5, PR 2 sur 2 des n° 4 et 5)

- **L'eau apportée qui s'écarte du prévu, expliquée** (D-291, F733 à F735,
  F740 à F743) : quand, trois semaines complètes de suite, l'eau apportée à
  une planche s'écarte de plus de 20 % de l'eau prévue, toujours dans le
  même sens, avec au moins trois irrigations faites, « Planning de la
  semaine » porte le bloc « L'eau apportée s'écarte du prévu » : les trois
  semaines (prévu, apporté, écart), la cause que les données soutiennent ou
  « Cause non déterminée » — un débit réel plus faible que celui réglé, un
  objectif plus haut que le besoin de la culture, une pluie mesurée
  différente de la réanalyse — et la proposition. « Adopter » enregistre le
  débit proposé dans le réglage, ou l'objectif proposé de la planche, après
  que le serveur a vérifié qu'il tient encore, puis le plan se recalcule.
  Rien ne change sans ce geste ; les irrigations passées gardent leur
  débit. Le geste entre au journal des modifications comme un réglage
  changé, ou un objectif proposé adopté. Sans migration. Parcours P57.

### Ajouté (Améliorations, n° 4, PR 1 sur 2 des n° 4 et 5)

- **Le conseil de servir d'abord les stades sensibles, en pénurie** (D-290,
  F730 à F732, F736 à F739) : sur « Besoin par culture », chaque culture de
  référence porte ses stades sensibles au manque d'eau, préremplis d'après
  les références (la liste validée par le porteur le 21 novembre 2026,
  41 stades de 28 cultures, avec leurs sources et les analogies dites comme
  telles) et réglables pour la ferme seule. Quand l'eau manque, « Ressources
  et pompes » conseille de servir d'abord les planches dont une culture est
  à un stade sensible, regroupées par culture et par déficit, le stade
  deviné d'après le calendrier dit tel ; « Adopter » met la planche en
  priorité haute pour la semaine en cours seulement et recalcule. Rien ne
  change sans ce geste ; aucun calcul du besoin, de la répartition ni du
  planning ne change. Le choix d'un stade sensible entre au journal des
  modifications, une ligne par stade qui change. Migration 0045, additive.
  Parcours P56.

### Ajouté (Améliorations, n° 2, PR 3 sur 7)

- **Le rappel du soir** (D-284, F704, F705, F714) : à l'heure que la ferme
  choisit dans « Réglages » (de 17 h à 22 h au quart d'heure, 19 h par
  défaut), une notification « Arrosages à confirmer » nomme les arrosages
  prévus du jour dont la fin est passée et que personne n'a confirmés ; un
  clic ouvre « Aujourd'hui ». Rien quand tout est confirmé, un seul rappel
  par jour, jamais rien confirmé à la place du maraîcher. Un nouveau
  déclencheur horaire du planificateur et une tâche de plus au registre
  (orange à 3 heures, rouge à 6). Le réglage rejoint le pli « Messages de
  la ferme », dont la ligne le dit. Parcours P54 ; P50 compte dix tâches.

### Ajouté (Améliorations, n° 3, PR 2 sur 7)

- **Le message unique du matin** (D-283, F702, F703, F712, F713) : après le
  calcul du matin, une seule notification par jour et par ferme, « Votre
  journée », dit les arrosages planifiés d'aujourd'hui avec leur heure, la
  pluie prévue, les alertes en cours et les suggestions du planning ; elle
  remplace la notification des seules suggestions. Rien quand il n'y a rien
  à dire ; jamais deux messages le même jour ; un clic ouvre
  « Aujourd'hui ». Dans « Réglages », la case « Message du matin », cochée
  par défaut, la coupe pour toute la ferme ; elle vit dans le pli fermé
  « Messages de la ferme », dont la ligne dit le réglage (F715). Migration
  0043, additive.
  Parcours P53.

### Ajouté (Améliorations, n° 6, PR 1 sur 7)

- **Le panneau « données manquantes », planche par planche** (D-282, F700,
  F701, F710, F711) : sous la zone « Fiabilité du calcul » de « Aujourd'hui », un
  dépliant « Par planche » qui dit, fermé, combien de planches ont une
  donnée manquante, ou « Tout est à jour » ; ouvert, les planches par
  culture, chacune avec ce qui lui manque — la réserve du sol non saisie,
  le stade deviné d'après le calendrier, le pluviomètre absent depuis plus
  de 30 jours — et le geste qui le corrige. « Déclarer le stade » ouvre
  « Matériel » sur la planche, le formulaire du stade ouvert. Le « ? » de la
  zone écrit le seuil de 30 jours. Rien ne change le calcul ni la pastille.
  Sans migration. Parcours P52.

### Ajouté (Tranche 4, 4.5, PR 3 sur 5, troisième partie)

- **Supprimer sa ferme et ses données, depuis Réglages** (D-251, F665 à
  F669) : en bas de Réglages, replié, ce qui disparaît, ce qui reste, le
  délai de sept jours et l'autorisation à retirer dans Ouvre ta ferme ; la
  demande ne part qu'avec le nom de la ferme tapé, relu par le serveur.
  Absent de la démonstration.
- **L'espace figé** : dès la demande, chaque page du module montre le jour
  de l'effacement, sans rien lire d'Ouvre ta ferme ni rien laisser saisir,
  et « Annuler la demande » tant que l'effacement n'a pas commencé.
- **L'effacement sans attendre**, sur la page d'état, sur demande écrite :
  l'exploitant choisit la demande, retape le numéro de sa ferme, et
  l'effacement passe aussitôt ; `docs/exploitation.md` dit comment.
- La page de confidentialité dit la demande dans Réglages. Parcours P51.

### Ajouté (Tranche 4, 4.5, PR 5 sur 5, troisième partie)

- **Le journal d'accès du support** (D-250, F660 à F664) : sur la page
  d'état, l'exploitant note chaque consultation des données d'une ferme (le
  jour, la ferme, la raison en une ligne, jamais ce qu'il a vu) ; gardée
  12 mois, effacée avec la ferme. La page de confidentialité le dit.
- **Les coûts sur la page d'état** : le relevé du mois, recopié du tableau
  de bord de Cloudflare, comparé à ce que l'offre inclut (à surveiller dès
  80 %, prix d'un dépassement) ; la page n'appelle jamais Cloudflare.
  Migration 0041.

### Ajouté (Tranche 4, 4.5, PR 5 sur 5, deuxième partie)

- **La page de confidentialité dit chaque durée** (D-249, F657 à F659),
  texte du 20 novembre 2026 : la phrase des 30 jours telle qu'approuvée
  (« Une donnée effacée reste récupérable dans l'historique jusqu'à
  30 jours. »), l'export de la semaine gardé cinq semaines au plus, le
  compte des lectures dans Ouvre ta ferme (30 jours au plus), la preuve
  d'un effacement sans nom ni contenu, l'abonnement aux notifications
  effacé avec la ferme ou après 90 jours sans notification remise.
- **Les exports gardés cinq semaines au plus** : après un export vérifié,
  `pnpm backup:export` efface du même dossier ceux de 25 jours ou plus, et
  seulement les fichiers qu'il a nommés, puis rappelle d'effacer les mêmes
  copies ailleurs.
- **« Que faire quand… »** dans `docs/exploitation.md` : une notification de
  la veille, une ferme qui écrit (gabarit de réponse), une demande
  d'effacement, une base perdue, la clé du coffre perdue, Ouvre ta ferme
  qui change, un compte perdu. La page d'accueil du site dit le délai de
  réponse, sans engagement.

### Ajouté (Tranche 4, 4.5, PR 3 sur 5, deuxième partie)

- **Les appareils d'une ferme effacée sont oubliés** (D-248, F654 à F656) :
  le Worker de notification retire chaque appareil de l'espace effacé, et
  oublie la fiche d'un appareil qui ne sert plus aucun espace ;
  l'effacement n'est noté fait qu'après. Un abonnement dont les envois
  manquent depuis 90 jours est oublié comme un abonnement expiré ; un
  abonnement à qui rien n'est envoyé ne l'est jamais.

### Ajouté (Tranche 4, 4.5, PR 5 sur 5, première partie)

- **La conservation, table par table** (D-247, F649 à F653) : chaque table
  de la base a sa durée et qui l'efface, écrites en code et au contrat ; une
  table ajoutée sans durée casse la CI. La tâche du matin « Purges de
  conservation » efface, par lots bornés et pour toutes les fermes, ce qui a
  dépassé sa durée : le journal des appels à Ouvre ta ferme (2, 8 ou 30
  jours selon la ligne), même quand rien ne lit la ferme, et la notification
  du jour de la veille (35 jours). Sans migration. La politique de
  confidentialité, le support et les coûts viennent avec la seconde partie.

### Changé (Tranche 4, 4.5, PR 5 sur 5, première partie)

- Le registre compte 9 tâches ; le matin en a six.

### Ajouté (Tranche 4, 4.5, PR 3 sur 5, première partie)

- **L'effacement d'une ferme, le moteur** (D-246, F640 à F648) : une
  demande d'effacement s'exécute sept jours après, annulable jusque-là ;
  l'espace est figé pendant ce temps (les traitements du matin le sautent).
  Le premier matin après le délai, la tâche « Effacement des fermes qui
  l'ont demandé » efface, par lots bornés et repris au passage suivant, tout
  ce que l'espace garde, puis l'espace lui-même avec la note « faite », d'un
  bloc. Il ne reste qu'une note de la demande, sans nom ni contenu
  (`irrigation_farm_erasures`, migration 0040). La page
  d'état dit les demandes en attente, à effacer et faites, et la dernière.
  La demande dans « Réglages » vient avec la seconde partie.
- Les preuves de F563 : chaque table de la base est rangée dans le plan
  d'effacement, et une table sans règle casse la CI ; à deux fermes, avec
  des lignes dans chaque table d'espace, l'autre ferme reste inchangée dans
  les quatre passages de l'isolation ; reprise après une coupure ou une
  panne ; annulation.

### Changé (Tranche 4, 4.5, PR 3 sur 5, première partie)

- Les douze tables que le module garde immuables acceptent l'effacement des
  seules lignes d'un espace dont l'effacement est en cours : leurs
  déclencheurs sont recréés à l'identique avec cette exception (procédure
  exceptionnelle des migrations, D-246).
- Le registre compte 8 tâches ; le matin en a cinq.


### Ajouté (Tranche 4, 4.5, PR 4 sur 5, troisième partie)

- **L'essai de restauration au registre des tâches** (D-245, F636 et F637) :
  une fois par trimestre, orange à 100 jours sans essai noté, rouge à 120 ;
  la veille de 9 h le rappelle, comme l'export de la semaine. Sur la page
  d'état, sa carte porte le geste « J'ai fait l'essai du … », aux mêmes
  règles que celui de l'export.

### Changé (Tranche 4, 4.5, PR 4 sur 5, troisième partie)

- Les gestes de la page d'état (l'export, l'essai) sont un seul code : un
  test lie chaque tâche faite par l'exploitant à son geste, et la tâche
  venue du navigateur est relue côté serveur. Le jugement d'ensemble compte
  désormais 7 tâches ; le parcours P50 note aussi l'essai, aux deux
  largeurs.

### Ajouté (Tranche 4, 4.5, PR 4 sur 5, seconde partie)

- **L'essai de restauration** (D-244, F627 à F635) : `pnpm backup:rehearse`
  joue les trois scénarios du contrat sur deux fermes fictives et compare
  chaque état table par table : revenir en arrière avec Time Travel (et
  revenir à l'état d'avant), rattraper une seule ferme sans toucher l'autre,
  reconstruire la base depuis un export puis prouver l'isolation des deux
  fermes contre elle, perdre la clé du coffre des jetons. Sans option, une
  simulation sur l'ordinateur ; avec `--cloudflare`, l'essai sur une base
  d'essai chez Cloudflare (flux « Essai de restauration », jamais sur une
  PR, seulement sur le « vas-y » du porteur), qui ne peut toucher aucune
  autre base et la détruit à la fin. Le compte rendu ne dit que des noms
  de tables, des nombres et des empreintes.
- **La restauration d'une base perdue depuis un export** : `pnpm
  backup:restore <fichier> --base <nom>` déchiffre l'export en mémoire, le
  contrôle, l'importe dans une base neuve ou vide (jamais dans une base qui
  a des tables), puis compare la base reconstruite à l'export. Procédures
  dans `docs/exploitation.md` (« Restaurer la base »).
- **Le premier essai chez Cloudflare, le 20 novembre 2026** : réussi (S1,
  S2 et S3 sur trois bases d'essai, détruites à la fin) ; compte rendu dans
  la PR.

### Changé (Tranche 4, 4.5, PR 4 sur 5, seconde partie)

- Un export se réimporte **rangé** (les tables d'abord, puis les lignes,
  chaque table après celles qu'elle désigne) : la simulation a montré que
  l'export brut de D1, qui range les tables dans l'ordre de leur création,
  ne se réimporte pas tel quel là où les clés étrangères sont actives.
- `pnpm knip` lit aussi les modules de `scripts/backup/` ; les exports
  qu'aucun autre fichier n'utilisait n'en sont plus.
- Le signet d'un instant que Cloudflare ne rend pas (erreur interne, code
  7500, au premier passage de l'essai) se dit en une note, sans arrêter
  l'essai ; les lignes de Wrangler masquent aussi la référence d'une
  requête donnée avec une erreur.

### Ajouté (Tranche 4, 4.5, PR 4 sur 5, première partie)

- **L'export hebdomadaire chiffré de la base, hors de Cloudflare** (D-243,
  F620 à F626) : `pnpm backup:export`, lancé par l'exploitant sur son
  ordinateur, reçoit l'export de la base par Wrangler en mémoire (jamais en
  clair sur le disque, l'adresse de téléchargement masquée), le contrôle en
  le rejouant dans une base vide (schéma des migrations, contraintes, clés
  étrangères, empreinte de chaque table), le chiffre avec un mot de passe
  tapé deux fois sans écho (AES-256-GCM, scrypt), l'écrit hors du dépôt
  sans écraser le précédent, puis le relit et le déchiffre pour vérifier
  qu'il rend l'export à l'octet près. `pnpm backup:verify` contrôle un
  export déjà fait. Les sorties ne disent que des nombres, des noms de
  migrations et des empreintes. Procédure dans `docs/exploitation.md`.
- **L'export au registre des tâches, et le geste « J'ai fait l'export du
  … »** de la page d'état : une fois par semaine, orange à 8 jours, rouge à
  10 ; la veille de 9 h le rappelle ; la dernière réussite ne recule
  jamais. Parcours P50 étendu.

### Changé (Tranche 4, 4.5, PR 4 sur 5, première partie)

- Le jugement d'ensemble de la page d'état et le « tout va bien » de la
  veille disent « les 6 tâches » au lieu des « 5 tâches automatiques » :
  l'export, fait à la main, en est une.

### Ajouté (Tranche 4, 4.5, PR 2 sur 5, seconde partie)

- **Chaque ferme sur la page d'état de l'exploitant** (D-242, F614 à
  F618) : une carte par ferme, la plus en difficulté d'abord, avec son
  raccordement à Ouvre ta ferme, ses appels du jour, ses erreurs d'OTF sur
  24 heures et 7 jours, sa dernière lecture complète, sa dernière météo et
  son dernier calcul du matin ; le jugement d'ensemble compte les fermes.
  Chaque appel envoyé à OTF est compté par ferme et par heure, et chaque
  échec se journalise sous un nom stable, sans adresse, ferme ni jeton.
  Migration 0039, additive ; parcours P50 étendu.
- **Un garde des journaux dans les essais** : chaque ligne écrite pendant
  `pnpm test` est lue, et le fichier échoue si l'une ressemble à un jeton,
  un code d'autorisation, une adresse de retour, une adresse électronique
  ou un nom de ferme.

### Corrigé (Tranche 4, 4.5, PR 2 sur 5, seconde partie)

- Quatre lignes de journal du raccordement à OTF recopiaient le message
  d'une erreur de la base ; elles disent désormais sa seule classe.

### Ajouté (Tranche 4, 4.5, PR 2 sur 5, première partie)

- **La veille de l'exploitant et sa page d'état** (D-241, F608 à F613) :
  chaque jour à 9 h, un second déclencheur du planificateur lit le registre
  des tâches et, si l'une est en retard, en panne ou jamais réussie, envoie
  une notification à l'exploitant qui dit laquelle et depuis quand ; le
  dimanche, quand tout va bien, « tout va bien », dont l'absence dit que la
  veille elle-même ne tourne plus. Une notification par jour au plus. La
  page « État du module » (`/irrigation/exploitation`), réservée à
  l'exploitant, dit en une ligne si tout va bien, puis l'état de chaque
  tâche, sa dernière réussite et son dernier échec. La veille est elle-même
  une tâche du registre. Migration 0038, additive ; parcours P50.

### Ajouté (Fusion des moteurs, étape 3, PR 1)

- **Le moteur hydrique commun, en essai à côté de la jauge** (D-270) :
  chaque matin, la jauge de la réserve du sol de chaque planche est aussi
  calculée par le moteur commun d'OTF et de Tlaloc, et les deux calculs sont
  comparés au journal, sans aucune donnée de la ferme. Rien ne change à
  l'écran : la jauge affichée reste celle d'avant, jusqu'à ce que l'égalité
  soit prouvée sur la ferme.

### Corrigé (un essai du lot I, qui échouait chaque soir)

- **L'essai de la démonstration « Pic d'été, l'eau manque » ne dépend plus de
  l'heure** : la démonstration se prépare au jour du moment, à l'heure réelle
  de la ferme, et chaque soir vers 21 h 30 à Paris un arrosage du jour passé
  changeait l'eau versée sur les planches vides (0,33 m³ au lieu de 0,49) ;
  l'essai fige l'heure réelle. Rien ne change dans le module.
### Ajouté (Tranche 4, 4.5, PR 1 sur 5)

- **Le registre des tâches attendues** (D-240, F600 à F607) : les quatre
  tâches du matin (prévisions, pluie estimée après coup, calcul du matin,
  rotation du coffre) sont déclarées en code avec leur rythme et leurs
  seuils ; chacune garde sa dernière réussite, la réanalyse à part des
  prévisions. Une tâche passe « en retard » à 26 heures sans réussite, « en
  panne » à 36 heures ou après trois échecs de suite, et n'est jamais verte
  faute de réussite. Un test échoue pour tout déclencheur planifié absent du
  registre. Rien ne change à l'écran : la page d'état et la veille de
  l'exploitant viennent avec la PR 2. Migration 0037, additive.

### Ajouté (Tranche 4, sous-tranche 4.4, PR 4d)

- **Le modèle des rattachements** (D-231) : une nouvelle ferme reçoit, pour
  ses espèces, les rattachements d'une ferme maraîchère (40 espèces, dont
  la mâche « par analogie » avec la salade d'été) ; elle décoche ce qu'elle
  ne garde pas.

### Ajouté (Tranche 4, sous-tranche 4.4, PR 5b)

- **La vérification de l'accueil** (D-230) : le pli « Accueil de la
  ferme » dit, pour chaque groupe de réglages, s'il est confirmé ou passé,
  et ce qui reste inconnu dans la ferme (espèces non rattachées, jardins à
  classer, parcelles sans sol), avec le lien pour le renseigner.

### Ajouté (Tranche 4, sous-tranche 4.4, PR 5a)

- **« Réglages à relire »** (D-229) : une nouvelle ferme lit, dans
  Réglages, chaque groupe de valeurs de départ avec sa source, et le valide
  ou le passe. Aucun planning n'est calculé avant qu'elle ait validé les
  réglages du planning ; le bandeau « À finir » le lui rappelle.

### Ajouté (Tranche 4, sous-tranche 4.4, PR 4c)

- **« Rattachez vos espèces »** (D-228) : une nouvelle ferme voit, en tête
  de la correspondance des espèces, une proposition pour chaque espèce que
  son nom désigne ; elle décoche ce qu'elle ne garde pas et rattache le
  reste d'un geste, puis confirme l'étape « Cultures ». Le bandeau « À
  finir » rappelle les espèces à rattacher jusque-là.
### Ajouté (Tranche 4, sous-tranche 4.4, PR 4b)

- **D'où viennent les dates de chaque culture** (D-227) : la fiche d'une
  culture de référence dit d'où viennent ses dates de stade (région Sud /
  Occitanie pour celles du CRIIAM, générales pour celles de la FAO-56, ou
  celles de la ferme). Une nouvelle ferme d'une autre région est avertie sur
  les cultures du CRIIAM : « Ces dates viennent d'une autre région que la
  vôtre : vérifiez-les. » Les fermes qui utilisaient déjà le module ne le
  sont pas.

### Ajouté (Tranche 4, sous-tranche 4.4, PR 4a)

- **Les racines d'une nouvelle ferme** (D-226) : l'asperge et le melon ne
  sont plus limités, pour une nouvelle ferme, au plafond de 0,60 m choisi
  pour la ferme du porteur ; ils partent de la profondeur de la FAO-56
  (1,20 m et 0,80 m), dite « estimation, à vérifier à la tarière », que la
  ferme ajuste. Les fermes qui utilisaient déjà le module gardent leurs
  profils.

### Ajouté (Tranche 4, sous-tranche 4.4, PR 3)

- **Le sol, d'après sa texture** (D-225) : une nouvelle ferme n'a plus,
  en silence, l'eau évaporable d'un limon sableux dans le formulaire du
  sol. Elle choisit la texture de chaque parcelle parmi les neuf du
  tableau 19 de la FAO-56 ; le module propose l'eau évaporable (TEW) et
  l'eau facilement évaporable (REW) au milieu de leur fourchette, qu'il
  dit à côté, et la personne les ajuste. La texture est gardée avec le
  sol. Tant qu'une parcelle n'a pas de sol, chaque page le rappelle
  (« À finir : sol de 3 parcelles. »). Les fermes qui utilisaient déjà
  le module gardent leurs valeurs ; la liste des textures s'ajoute à leur
  formulaire.

### Ajouté (Tranche 4, sous-tranche 4.4, PR 2b)

- **Parcelles et abris, classés par la personne** (D-224) : une nouvelle
  ferme dit, jardin par jardin, s'il est sous abri ou en plein champ ; le
  module propose (le type du jardin dans Ouvre ta ferme, sinon son nom, et
  « serre » ou « châssis » comptent désormais), la personne confirme ou
  corrige. Tant qu'un jardin est « à classer », son besoin en eau n'est pas
  calculé et la page dit pourquoi. Les fermes qui utilisaient déjà le
  module gardent leur classement.

### Ajouté (Tranche 4, sous-tranche 4.4, PR 2a)

- **La commune de la ferme, choisie par la personne** (D-223) : une
  nouvelle ferme n'a plus pour commune, en silence, le siège de sa
  structure dans Ouvre ta ferme. Tant qu'elle n'a pas choisi sa commune,
  le module n'affiche ni météo, ni gel, ni ET0, et chaque page le rappelle
  par un bandeau « À finir : commune de la ferme. », avec un lien vers
  Réglages. Le siège reste possible, d'un geste, « en dernier recours ».
  Une commune hors de France métropolitaine est refusée. Les fermes qui
  utilisaient déjà le module gardent leur commune telle quelle, et peuvent
  toujours en changer sans repasser par l'accueil.

### Ajouté (Tranche 4, sous-tranche 4.4, PR 1 sur 5)

- **L'accueil d'une ferme : son état, et l'espace existant marqué** (D-222) :
  le module garde, pour chaque ferme, l'état des cinq étapes de l'accueil
  qu'elle confirme (commune, parcelles et abris, sol, cultures, réglages à
  relire). Chaque ferme qui utilisait déjà le module est marquée « accueil
  fait avant la 4.4 », ses réglages gardés tels quels, sans qu'aucun
  chiffre change. Réglages montre l'accueil, replié en bas de la page,
  étape par étape. Les écrans des étapes viendront avec les PR suivantes.
### Modifié (audit du 19 novembre 2026, lot K, PR 7 sur 7)

- **Grand écran, tablette et 320 px** (D-196) : au grand écran, la page se
  centre au lieu de rester collée au menu, le fond du menu descend jusqu'en
  bas, les deux blocs d'une rangée d'« Aujourd'hui » prennent la même
  hauteur et les choix de la démonstration restent sur une ligne ; sur
  tablette (601 à 980 px), la barre du bas du téléphone remplace le menu
  latéral et chaque bouton, champ ou lien d'action garde 44 px ; à 320 px,
  les noms de la barre du bas ne se coupent plus au milieu d'un mot.

### Modifié (audit du 19 novembre 2026, lot K, PR 6 sur 7)

- **Rayons et couleurs de la charte** (D-195) : les angles arrondis
  reviennent aux trois rayons de la charte (les blocs, les boutons et les
  champs, les entrées de menu et les petites pièces) ; les cercles et les
  pastilles restent ronds ; les deux couleurs de texte hors palette du menu
  et de la frise de pénurie reprennent le texte et le gris de la charte.

### Modifié (audit du 19 novembre 2026, lot K, PR 5 sur 7)

- **Une échelle de tailles de texte, rien sous 12 px** (D-194) : six
  tailles de texte en jetons (12, 13, 14, 16, 20 et 28 px) au lieu de
  trente-six ; plus aucun texte sous 12 px, y compris le plan de
  « Matériel » ; quatre graisses (300, 400, 500, 700) ; la pastille chiffrée
  du plan dit ce qu'elle compte, « en mm par heure d'arrosage ». Les grands
  chiffres et les titres d'affichage gardent leur taille.

### Modifié (audit du 19 novembre 2026, lot K, PR 4 sur 7)

- **Mots et formats** (D-193) : les heures s'écrivent « 8 h 50 » et les
  durées « 1 h 21 » sur tous les écrans, les dates « 16/06/2026 à 8 h 50 » ;
  les plages et les créneaux « de 21 h à 8 h » ; plus de pluriel entre
  parenthèses (« 1 jour », « 7 jours ») ; sur « Ressources », « L'eau des
  jours à venir », « Apport perdu, la réserve étant pleine » et
  « Utilisable, avant / après les irrigations prévues » ; « Faisabilité
  recalculée. » prend le style d'un message ; sur « Réglages », « Espèces
  sans culture de référence ». L'export CSV garde ses formats de tableur.

### Modifié (audit du 19 novembre 2026, lot K, PR 3 sur 7)

- **Un bouton plein par écran, un seul dessin de pli, plus de geste muet**
  (D-192) : tous les plis du module portent le même chevron à droite, qui
  tourne à l'ouverture ; « Cette semaine », les horizons « 24 h / 48 h /
  7 jours » et « Créer un groupe » sur une ferme sans asperseur passent en
  secondaire, le choix fait se lit à son fond ; « Cette semaine » est
  indisponible quand on y est déjà, « Retirer la mesure » quand le jour n'a
  pas de mesure ; l'heure réelle de fin se saisit à la minute ; un seul mot
  pour finir un arrosage, « Terminer l'irrigation ».

### Modifié (audit du 19 novembre 2026, lot K, PR 2 sur 7)

- **Vue satellite : des numéros quand les noms se chevauchent** (D-191) :
  là où les jardins sont serrés, un nom qui en recouvrirait un autre devient
  le numéro du jardin ; la liste à côté de la carte porte ces numéros et
  sert de légende. Le calcul se refait à chaque zoom : un numéro redevient
  nom quand la place revient. Le nom entier reste dans la bulle.

### Modifié (audit du 19 novembre 2026, lot K, PR 1 sur 7)

- **Planning : le rouge pour le manque d'eau seul** (D-190) : une planche
  dont le besoin est encore sous la dose minimale d'un arrosage attend qu'il
  grandisse ; elle n'est plus comptée en rouge dans « Planches non
  servies », elle est dite « en attente », pour information. « Ajuster »
  montre la dose de la carte (« 8,1 », plus « 8,06 ») ; laissée telle
  quelle, la dose exacte est gardée. La ligne d'état de la semaine se lit
  en deux lignes, la source météo et la réserve dessous ; un jour à une
  seule proposition n'a plus qu'un bouton « Valider » ; « Réglages du
  planning » porte le signe des autres plis.

### Modifié (audit du 19 novembre 2026, lot J, PR 7 sur 7)

- **« Arrosages » et « Historique » : le premier geste plus haut** (D-189) :
  « Résultat calculé » ne montre ses chiffres qu'une fois un matériel et une
  quantité choisis, une phrase dit quoi choisir avant ; le bouton et la
  réponse du module restent à leur place. Dans « Historique », les filtres
  (parcelle, jardin, planche) sont dans un pli « Filtrer » qui dit le
  périmètre choisi, et « Exporter CSV… » devient un bouton secondaire, après
  les chiffres.

### Modifié (audit du 19 novembre 2026, lot J, PR 6 sur 7)

- **« Matériel » en trois onglets** (D-188) : Plan, Matériel et Groupes en
  tête de page, l'onglet gardé dans l'adresse ; l'inventaire ne commence
  plus à 11 000 px au téléphone. Au téléphone, chaque jardin du plan tient
  sur une ligne et s'ouvre à l'appui. Un nom de matériel trop long se coupe
  au milieu, sa fin reste lisible ; le fil d'Ariane passe à la ligne.

### Modifié (audit du 19 novembre 2026, lot J, PR 5 sur 7)

- **« Objectifs et besoins » court au téléphone** (D-187) : les objectifs,
  la météo et la pluie mesurée se replient, une ligne de résumé chacun (la
  météo s'ouvre d'elle-même si elle a un souci) ; au téléphone, les tuiles
  tiennent en une ligne et chaque jardin en une ligne : son nom, ce qu'il
  reste à apporter et son état. Dans une planche, « À planifier » et le
  besoin réel d'abord, le reste sous « Pour les experts ». La page passe
  de 4 700 à 2 750 px au téléphone.

### Modifié (audit du 19 novembre 2026, lot J, PR 4 sur 7)

- **« Réglages » : les espèces pliées, une seule liste** (D-186) :
  « Correspondance des espèces », qui faisait 8 700 px au téléphone sur une
  ferme de 77 espèces, est un pli fermé dont le titre dit ce qui attend
  (« 36 espèces à rattacher sur 77 ») ; un lien vers la liste l'ouvre. La
  liste « Espèces sans référence Kc » ne répète plus les espèces à
  rattacher, déjà en tête : il n'y reste que les séries qu'une exception
  met « sans référence ».

### Modifié (audit du 19 novembre 2026, lot J, PR 3 sur 7)

- **« Réserve du sol » : les jardins pareils en une barre** (D-185) : onze
  jardins de plein champ à 100 % ne font plus onze barres identiques, mais
  une seule, « 11 jardins de plein champ », avec leurs noms ; un jardin
  dont une planche est sous son seuil, un abri ou un jardin inconnu garde
  la sienne. « 100 % » et « sec 25 % » ne se coupent plus sur deux lignes ;
  le pli des jardins pareils dit « 100 % du plein estimé aujourd'hui ·
  dernière observation le … », qui ne se lit plus comme une observation à
  100 %.

### Corrigé (Tranche 4, 4.3 : l'espacement des lectures d'OTF)

- **Quatre appels à OTF par seconde au plus, même sur une machine chargée**
  (F385) : le départ d'un appel était noté juste avant l'appel réseau ;
  quand le processus était interrompu entre les deux, l'appel suivant
  pouvait partir un peu trop tôt (la CI a mesuré une fois 249 ms entre deux
  envois, sur la PR #120). L'envoi part désormais dans le tour de sa ferme,
  et son départ est noté aussitôt après l'appel réseau : dans une instance,
  deux envois sont toujours espacés de 250 ms au moins.

### Modifié (audit du 19 novembre 2026, lot J, PR 2 sur 7)

- **« Besoin par culture » plus courte au téléphone** (D-184) : « Réglages
  du calcul » (abris, paillage, filets, options), ouvert d'office sous les
  cultures, est rangé dans le pli « Réglages de cette page », fermé, en
  bas, comme sur « Arrosages », « Objectifs et besoins », « Ressources et
  pompes » et « Matériel » ; un lien vers ces réglages ouvre le pli.

### Modifié (audit du 19 novembre 2026, lot J, PR 1 sur 7)

- **Un seul titre** (D-183) : « Planning de la semaine », « Réserve du
  sol », « Besoin par culture », « Alertes météo », « Alertes cultures » et
  « Historique et cumuls » ne redisent plus leur titre en tête de leur
  premier bloc ; ce titre reste pour les lecteurs d'écran, et les niveaux
  de titre se suivent sans saut.

### Corrigé (audit du 19 novembre 2026, lot I, PR 5 sur 5)

- **Petits défauts de la démonstration** (D-182) : la première ouverture
  propose « Commencer par l'essentiel » (Arrosages, Objectifs et besoins,
  Matériel et placement) sans rien cocher d'office, et « Cochera aussi »
  se lit en texte ordinaire ; un jour qu'une alerte de froid annonce porte
  le flocon, même au-dessus de 0 °C ; en démonstration, une alerte non
  envoyée se lit « Non envoyée : notifications coupées dans la
  démonstration », en couleur neutre, au lieu d'un échec en rouge ; dans
  « Réglages », la ligne des notifications coupées se lit sous le titre de
  sa section.

### Corrigé (audit du 19 novembre 2026, lot I, PR 4 sur 5)

- **Le bandeau de la démonstration sur tablette** (D-181) : entre 601 et
  1 000 px, la phrase s'écrivait à une lettre par ligne et repoussait la
  page sous le premier écran ; la version compacte du téléphone (une
  ligne, « Changer ») vaut désormais jusqu'à 1 000 px, et au-dessus la
  phrase passe à la ligne au lieu de rétrécir.

### Corrigé (audit du 19 novembre 2026, lot I, PR 3 sur 5)

- **La démonstration se prépare jusqu'au bout** (D-180) : une préparation
  interrompue (onglet fermé, deux ouvertures coup sur coup) laissait la
  démonstration à moitié prête, chaque page attendant cinq secondes ; elle
  est désormais reprise et finie à l'ouverture suivante. Une page ouverte
  pendant la préparation dit « Préparation de votre démonstration… » et
  s'ouvre d'elle-même quand c'est prêt. Hors démonstration, rien ne change.

### Corrigé (audit du 19 novembre 2026, lot I, PR 2 sur 5)

- **La démonstration à son jour** (D-179) : un objectif posé dans la
  démonstration est daté du jour simulé, et compte dès ce jour ; il était
  daté du jour réel et repoussé à fin novembre, sans effet. La limite
  journalière de même. Sur une vraie ferme, rien ne change.

### Modifié (audit du 19 novembre 2026, lot I, PR 1 sur 5)

- **Le manque dit d'où il vient** (D-178) : quand le matériel arrose aussi
  des planches qui n'ont pas besoin d'eau, la phrase du manque le dit, au
  planning et sur « Aujourd'hui » (« Le matériel verse aussi 486 L sur des
  planches qui n'en ont pas besoin cette semaine… ») ; l'écran où mène
  « Répartir l'eau » dit d'où vient un manque du planning qu'il ne voit
  pas, et quoi faire, au lieu de tuiles vides ; ses deux avertissements en
  jargon deviennent des notes ; « Recalculer la faisabilité » en bouton
  secondaire. Démonstration « Pic d'été » : le bassin à 5 m³, une vraie
  répartition à faire. Aucun calcul ne change.

### Modifié (audit du 19 novembre 2026, lot H, PR 5 sur 5)

- **« Aujourd'hui » se lit mieux** (D-177) : la page se relit seule toutes
  les cinq minutes et au retour sur l'onglet ; « Reste à apporter » dit
  pour quels jardins, en couleur neutre ; l'heure d'une carte tient sur une
  ligne ; une proposition porte l'icône de son matériel ; « irrigation »
  partout, « 3 irrigations sont à valider aujourd'hui » sans « dont 3 »,
  un seul « sur » ; « Historique » dit que son objectif est une moyenne
  sur toute la surface.

### Modifié (audit du 19 novembre 2026, lot H, PR 4 sur 5)

- **L'ordre naturel partout** (D-176) : chaque nom affiché (planche,
  jardin, matériel, culture, série) se range comme on compte, « bloc 2 »
  avant « bloc 10 », « gag2 » avant « gag10 » ; la liste « Matériel »
  d'« Arrosages » est regroupée par jardin ; les planches d'une carte du
  planning suivent le même ordre.

### Modifié (audit du 19 novembre 2026, lot H, PR 3 sur 5)

- **« Aujourd'hui » voit l'arrosage en cours et le reliquat** (D-175) :
  en tête de « Votre journée », une irrigation en cours, en pause ou à
  confirmer, avec « Arrêter / Terminer » vers sa carte, et le reliquat
  d'une irrigation partielle, avec « Reprendre le reliquat » ; la phrase
  du jour et les pastilles les comptent, jamais « Rien à arroser » vanne
  ouverte. Le contrat de la page change en conséquence.
- **Une bulle longue reste refermable** : la bulle « D'où vient ce
  chiffre ? » ne dépasse plus la hauteur de l'écran et défile en elle-même,
  « Fermer » toujours visible.

### Modifié (audit du 19 novembre 2026, lot H, PR 2 sur 5)

- **Les jardins qui comptent d'abord** (D-174) : sur « Aujourd'hui »,
  « Eau de la semaine » et « Réserve du sol » montrent d'emblée les jardins
  qui ont une irrigation aujourd'hui, puis les plus loin de leur objectif
  (pour le sol, les plus secs, puis les inconnus) ; les autres, repliés,
  dans l'ordre naturel (« bloc 2 » avant « bloc 10 »).

### Modifié (audit du 19 novembre 2026, lot H « Aujourd'hui dit vrai », PR 1 sur 5)

- **La pluie dit d'où elle vient** (D-173) : sur « Aujourd'hui », la tuile
  « Eau reçue » et la légende d'« Eau de la semaine » disent « pluie
  prévue, non mesurée », « mesurée » ou « estimée après coup », ou les
  parts de chacune ; « mesurée » n'est plus écrit pour une pluie prévue.
  Le calcul ne change pas.

### Modifié (audit du 19 novembre 2026, lot G, PR 5 sur 5)

- **L'initiale ouvre le menu du compte** (D-172) : le nom, puis « Se
  déconnecter » ; un appui par mégarde ne déconnecte plus. La ligne de la
  charte change avec elle.

### Modifié (audit du 19 novembre 2026, lot G, PR 4 sur 5)

- **Une seule fenêtre de confirmation** (D-171) : les sept gestes qui
  passaient par la boîte grise du navigateur se confirment dans la fenêtre
  du module, le bouton qui efface ou annule en rouge.
- **« Tout vider » devient « Vider les objectifs »**, le même mot sur le
  bouton et dans la fenêtre.
- **« Retirer (stocker) » quitte le rouge** : un geste qui se défait.

### Modifié (audit du 19 novembre 2026, lot G, PR 3 sur 5)

- **« Refuser » une proposition du planning se confirme** (D-170) : un
  refus vaut pour toute la semaine ; la fenêtre du module le dit avant.
- **Le message du refus dit où le besoin est allé** : le jour, l'heure et
  le matériel du créneau qui le replace, ou qu'aucun autre créneau ne
  reste cette semaine.

### Modifié (audit du 19 novembre 2026, lot G, PR 2 sur 5)

- **La quantité proposée est la dose du jour** (D-169) : « Irriguer
  maintenant » et « Planifier » ne proposent plus 25 mm d'office, mais la
  dose que le planning propose pour ce matériel ce jour-là ; sans
  proposition, le champ reste vide.
- **Au-delà de l'objectif de la semaine d'une planche, une confirmation**
  avant d'enregistrer ; sans objectif, aucune.

### Modifié (audit du 19 novembre 2026, lot G « Le module vous répond », PR 1 sur 5)

- **Le message vient sous le bouton appuyé** (D-167) : au téléphone, la
  réponse d'« Arrosages », d'« Objectifs et besoins » et des besoins ne
  s'affiche plus en tête de section, hors de l'écran, mais juste sous le
  bouton du geste.
- **Le formulaire d'irrigation se vide après une réussite**, et une
  seconde irrigation du même matériel sur un créneau déjà planifié
  demande une confirmation dans une fenêtre du module avant d'être écrite.
- **Un rechargement automatique des besoins ne parle plus.**

### Documentation (le contrat du pilote, 4.6)

- **Contrat de la 4.6** (D-221) : section 10 ter du contrat de la Tranche 4,
  sans code. Le pilote ne commence que lorsque douze conditions sont
  vérifiées à la source ; une seule ferme d'abord ; l'isolation se prouve sur
  de vraies fermes sans que l'assistant ouvre l'espace d'une ferme tierce ;
  six causes d'arrêt immédiat et un retour en arrière essayé à blanc.

### Documentation (le contrat de l'exploitation, 4.5)

- **Contrat de la 4.5** (D-220) : section 10 bis du contrat de la Tranche 4,
  sans code. Une panne comme celle de la météo du 14 au 19 novembre 2026 se
  verrait le jour même ; la sauvegarde de la base se restaure sur une base
  d'essai ; l'effacement d'une ferme est complet et prouvé.

### Documentation (le contrat de l'accueil d'une nouvelle ferme, 4.4)

- **Contrat de la 4.4** (D-168) : section 8 bis du contrat de la Tranche 4,
  sans code. Une ferme neuve ne reçoit plus aucune valeur de la ferme du
  porteur en silence : commune, abris, sol, cultures et réglages sont
  proposés, relus et confirmés.

### Corrigé (la mise à jour automatique de la météo, PR 3 sur 3)

- **Une seule synchronisation chaque matin** (D-166) : le planificateur
  laisse 90 secondes à la route du site au lieu de 25, et ne relance plus
  une route abandonnée pour délai dépassé, qui travaillait encore.

### Corrigé (la mise à jour automatique de la météo, PR 2 sur 3)

- **Une mise à jour automatique en retard se dit** (D-165) : au-delà de
  36 heures sans réussite, la date verte devient un avertissement
  « Mise à jour automatique de la météo en retard », avec la date de la
  dernière réussite et la dernière erreur enregistrée. En ligne le
  19 novembre 2026 à 13 h 26 (#98).

### Corrigé (la mise à jour automatique de la météo, PR 1 sur 3)

- **La pluie estimée après coup revient** (D-164) : depuis le 14 novembre
  2026, l'appel à la réanalyse d'Open-Meteo échouait aussitôt dans le
  Worker, sans réponse ni statut. Les adaptateurs météo lisent désormais
  le `fetch` global au moment de l'appel, et ne l'appellent jamais comme
  leur propre méthode, ce que le `fetch` natif d'un Worker refuse.
- **Un échec dit sa vraie erreur** dans le journal
  (`weather_external_failure` : nom, message, cause, temps écoulé), sans
  adresse ni clé ; un délai dépassé n'est plus compté comme une panne
  réseau.
- En ligne le 19 novembre 2026 : #96, le coffre des jetons d'OTF,
  fusionnée à 7 h 55 et déployée à 8 h 17 (run 44475742993, cinq jobs
  verts).

### Ajouté (Tranche 4, 4.3, PR 2 : le coffre des jetons d'Ouvre ta ferme)

- **Le coffre des jetons de chaque ferme** (T4-12, D-163, F355, F397 à
  F400) : chaque jeton d'Ouvre ta ferme est chiffré avant d'entrer dans la
  base (AES-256-GCM, un vecteur aléatoire par chiffrement), lié à sa ferme
  et à son rôle ; un chiffré recopié sur une autre ferme ne s'ouvre pas. La
  clé maîtresse est un secret que le porteur pose lui-même ; chaque chiffré
  porte l'empreinte de la clé qui l'a fait. Aucune erreur ni aucun journal
  ne porte un jeton, une clé ou un chiffré.
- **La rotation de la clé maîtresse** (F356, F401) : l'ancienne clé ouvre
  ce qu'elle a chiffré, la nouvelle rechiffre à l'usage puis au calcul du
  matin ; le journal du matin dit quand l'ancienne clé peut être retirée.
- **Le raccordement de chaque ferme** (F351, F402) : sa table, seule ligne
  où les jetons entrent dans la base, lue par la personne et la ferme
  ensemble ; une ferme n'a qu'un raccordement, à une seule personne ; plus
  de jetons en « reconnexion demandée », imposé par la base.
- **Endormi** (F368, F398) : sans clé maîtresse, rien ne s'ouvre et le
  module lit comme avant ; une clé mal posée ne s'ouvre pas et n'efface
  rien ; la démonstration refuse de démarrer avec une clé du coffre.
- **La politique de confidentialité** (F367, F403), datée du 19 novembre
  2026 : la clé d'accès d'Ouvre ta ferme, gardée chiffrée et effacée à la
  déconnexion ou au retrait de l'accès ; ce que le responsable du module
  peut techniquement lire (point D6 de la revue de l'isolation).
- Migration additive `0033_otf_token_vault.sql` : une table, vide.
- En ligne le 19 novembre 2026 : #95, les tests de contrat des routes,
  fusionnée à 1 h 52 et déployée à 2 h 10 (run 44432480748, cinq jobs
  verts).

### Ajouté (Tranche 4, 4.3, PR 5 : les tests de contrat des routes d'Ouvre ta ferme)

- **Chaque route lue a sa vérification de forme, dès sa réponse** (T4-15,
  D-162, F391) : une page sans liste, un élément qui n'est pas un objet ou
  sans identifiant lisible, une relation que la traduction lit et ne peut
  pas lire arrêtent la lecture avant l'appel suivant ; rien n'est rangé, le
  dernier instantané reste affiché.
- **Un champ renommé ne donne plus des données fausses** (F393) : la
  longueur, la largeur et le passe-pied des planches, le `fqn` des
  interventions, le type, le cycle et les mises en culture des séries, la
  longueur des emplacements et les champs des tâches, absents de tous les
  éléments d'une réponse, sont un écart, au lieu d'être lus à leur valeur
  par défaut.
- **`GET /me` à plusieurs structures est refusé partout** (point D2 de la
  revue de l'isolation, F392) : la traduction de l'instantané ne prend
  plus la première structure.
- **Ce que disent la page et le journal** (F394) : « Ouvre ta ferme a
  changé la forme de ses données : la dernière lecture réussie est
  affichée. », une page d'état sans cache, et une ligne de journal qui
  nomme la route, le champ et le problème, jamais une valeur ; les messages
  de la traduction ne portent plus d'identifiant.
- Les réponses types de chaque route, pour les tests (F395).
- En ligne le 19 novembre 2026 : #94, le compteur partagé, fusionnée à
  1 h 13 et déployée à 1 h 33 (run 44427211802, cinq jobs verts).

### Ajouté (Tranche 4, 4.3, PR 1 sur 5 : le compteur partagé des appels à Ouvre ta ferme)

- **Le rythme de chaque ferme compté dans la base** (D-161, F361, F381,
  F385), la même pour toutes les instances du serveur : chaque appel à
  Ouvre ta ferme y prend sa place par une seule écriture conditionnelle,
  255 millisecondes après le dernier départ de la ferme et 30 départs au
  plus en 61 secondes. Le régulateur en mémoire de chaque instance reste
  devant, et oublie les fermes sans départ récent (point D5 de la revue de
  l'isolation, F389).
- **Une lecture complète à la fois par ferme, qui ne part que si elle peut
  finir** (F362, F384, F388) : elle réserve ses places avant son premier
  appel ; une seconde lecture de la même ferme attend la fin de la
  première, cinq secondes au plus, et affiche ce qu'elle a rangé. Le calcul
  du matin attend qu'une minute ait la place, une minute au plus (F383).
- **Les limites d'OTF valent pour toutes les instances** (F363, F382) :
  après un `429`, la ferme s'arrête la durée demandée ; la limite du jour
  l'arrête jusqu'à minuit (heure de Paris) ; un blocage d'adresse arrête
  tout le module. Dix refus d'accès en quinze minutes arrêtent tout appel
  pendant quinze minutes (F359).
- **Le compte des appels de chaque ferme, jour par jour** (F363, F390),
  gardé trente jours : la mesure qui précède la part du quota laissée au
  module, posée au porteur après quatorze jours.
- **Ce que dit la page** (F386) : le dernier instantané, avec la raison et,
  quand elle est connue, l'heure de la prochaine lecture possible.
- Migration additive `0032_otf_shared_call_pace.sql` : cinq tables, sans
  jeton, adresse ni personne.
- En ligne le 19 novembre 2026 : #93, les preuves C1 et C2, fusionnée à
  0 h 31 et déployée à 0 h 49 (run 44421479761, cinq jobs verts).

### Ajouté (Tranche 4, isolation : les preuves C1 et C2)

- **Le passage « rattachement »** (F379, point C2 de la revue de
  l'isolation du 18 novembre 2026) : les tests de persistance sont rejoués
  une troisième fois, avec l'espace sans ferme d'une personne et son espace
  de ferme, le cas du rattachement.
- **Le contrôle de cohérence des espaces** (F380, point C1) : à la fin de
  chaque test qui écrit dans la base de test, aucune ligne d'un espace ne
  doit désigner une ligne d'un autre espace ; une table ou une colonne
  nouvelle doit y être rangée. Sept tests « Bob désigne l'objet d'Alice »
  de plus. Des tests seuls : aucun changement de comportement.
- En ligne le 18 novembre 2026 : #92, un appareil, une personne,
  fusionnée à 22 h 37 et déployée à 22 h 52 (run 44403395921, cinq jobs
  verts).

### Corrigé (Tranche 4, isolation : les notifications d'un appareil partagé)

- **Un appareil, une personne** (D-159, F371 à F378, constat A de la revue
  de l'isolation du 18 novembre 2026) : un appareil où deux personnes ont
  ouvert le module ne reçoit plus que les notifications de la personne qui
  y a activé les alertes en dernier, de chacun de ses espaces. L'ouverture
  d'une page ne prend plus l'appareil d'une autre personne : seul le bouton
  « Activer » le fait, et l'appareil quitte alors tous les espaces de la
  précédente. Avant chaque envoi, le service de notification vérifie que
  l'appareil est encore à l'espace qui envoie. Il ne connaît la personne
  que par une empreinte, jamais par son identifiant, son nom ni son
  courriel. Les appareils déjà inscrits continuent de recevoir sans rien
  refaire.
- **Nouvelles tentatives par espace** (F377, point D1 de la revue) : deux
  espaces qui envoient la même notification le même jour gardent chacun la
  leur.
- **Des tests au niveau de l'appareil** (F378, point C3 de la revue) : le
  vrai code du service de notification, ses trois classes de Durable
  Objects comprises, tourne dans les tests sur une mémoire qui imite
  Cloudflare.

### Ajouté (Tranche 4, 4.3, le contrat de la connexion à Ouvre ta ferme, sans code)

- `docs/tranche-4-contract.md`, section 6.3 (D-158, F349 à F370) : chaque
  ferme reliée par OAuth à une seule personne, jetons chiffrés liés à leur
  ferme, un seul renouvellement à la fois, refus d'OTF sans boucle,
  « Déconnecter la ferme », rythme des appels partagé entre les instances
  du serveur, une lecture qui ne part que si elle peut finir, budget du
  jour mesuré d'abord ; le « SSO » et un lien dans le menu d'OTF hors du
  module ; la voie de secours par clé collée attend que le reste du pilote
  soit prêt (choix du porteur) ; ce que
  la revue de l'isolation du 18 novembre 2026 confie à la 4.3, dont la
  règle d'Access : jusqu'au pilote, seules des personnes de la ferme du
  porteur y sont admises. Aucun changement de comportement.
- En ligne le 18 novembre 2026 : #89, la PR 3 de la 4.1 et de la 4.2,
  déployée à 11 h 25 ; #90, le site public et la 4.8 close, fusionnée à
  21 h 20 et déployée à 21 h 38 (run 44389956513, cinq jobs verts) ; #91,
  ce contrat, fusionnée à 22 h 03 et déployée à 22 h 21 (run 44397473391,
  cinq jobs verts).
- Recette de #88 (PR 2 de la 4.1 et de la 4.2) faite par le porteur le
  18 novembre 2026 à 20 h 06 : une ouverture du module, rien n'a changé à
  l'écran (« Le module s'affiche normalement. »).

### Corrigé (Tranche 4, 4.8, le site public)

- **L'accueil du site public, plus clair** (F345, F346, remarques du
  porteur du 18 novembre 2026) : vannes et capteurs « en cours de
  développement » ; « L'essayer » dit qu'une ferme reliée travaille sur ses
  vraies données, que le raccordement s'ouvre d'abord à quelques fermes
  amies, puis propose la démonstration sur invitation ; « Contact » dit
  « de préférence par Discord » et demande, en cas de problème, une
  description écrite avec des captures d'écran (F347).
- **Une rubrique « Prix » dans les conditions d'utilisation** (F348, choix
  du porteur du 18 novembre 2026) : gratuit pendant tout le pilote, les
  frais payés par une ferme bénévole ; ensuite, selon le nombre de fermes,
  une participation possible d'environ 1 € par mois et par ferme, pour
  couvrir les frais seulement, annoncée à l'avance ; textes datés du
  18 novembre 2026.
- **4.8 close** : textes validés par le porteur le 18 novembre 2026 à
  20 h 04, formulaire d'Ouvre ta ferme envoyé par lui le même soir à
  20 h 13 ; la demande attend la validation d'OTF.

### Sécurité (Tranche 4, 4.1 et 4.2, l'isolation des fermes)

- **Chaque espace se retrouve par la personne et la ferme ensemble**
  (D-155, F327, F328, PR 1 sur 3) : la clé d'espace,
  `<personne>·ferme·<ferme>` ou la personne seule pour un espace sans
  ferme, passe dans toutes les requêtes de la base par un filtre unique
  (`db/workspace-scope.ts`), jointures de vérification comprises ; une clé
  mal formée est refusée. Rien ne change à l'écran : les espaces actuels
  restent sans ferme jusqu'à la PR suivante. `pnpm test` rejoue les tests
  de la base à deux fermes pour une personne et à deux personnes pour une
  ferme (`pnpm test:isolation`) ; un garde-fou refuse toute requête par la
  seule personne.
- **La ferme de chaque espace vient d'Ouvre ta ferme** (D-156, F337 à
  F344, PR 2 sur 3) : `GET /me` est lu en premier à chaque lecture, qui
  s'arrête si la clé mène à une autre ferme, ou à aucune ; la ferme de la
  clé est gardée (table `otf_deployment_farm`, migration additive 0031) ;
  à chaque connexion, l'espace d'avant la 4.1 reçoit la ferme d'où
  viennent ses données, par une seule écriture, sans copie ni fusion, et
  la clé rendue est celle de la ferme. Un espace d'une autre ferme ne lit
  plus OTF : son dernier instantané s'affiche avec le message de F332.
  Sans ferme connue, aucune page ne s'affiche (F341).
- **Les appels à Ouvre ta ferme sont régulés ferme par ferme** (D-157,
  F334, PR 3 sur 3) : 4 par seconde et 30 par minute au plus pour chaque
  ferme, sans qu'une ferme attende le quota d'une autre. Quand la minute
  est pleine, un appel attend au plus 5 secondes qu'une place se libère ;
  sinon il n'est pas envoyé et la page garde le dernier instantané avec le
  message « Limite de requêtes OTF atteinte », comme sur un `429`. Avant
  la 4.3, la clé du déploiement a un seul régulateur. Le délai d'un appel
  part désormais de son envoi, pas de son attente.

### Corrigé (parcours navigateur)

- **P12 ne dépend plus de l'heure où il tourne** (#87) : il lit le
  dépassement de la limite journalière dans la colonne du jour de
  l'arrosage validé, et non dans toute la semaine. La limite vaut dès
  aujourd'hui, où d'autres parcours ont arrosé, et dans la dernière heure
  du jour l'arrosage validé peut tomber le lendemain : deux colonnes sont
  alors en défaut. P12 en a compté deux au lieu d'une (CI du 17 novembre
  2026 à 23 h 16), et P2, P26 et P32 sont tombés derrière lui.

### Ajouté (Tranche 4, sous-tranche 4.8, le site public)

- **Le site public du module** (D-153, F317 à F324) : un Worker à part,
  `irrigation-otf-site`, sans connexion, à l'adresse fixe
  `https://irrigation-otf-site.lechampdelaurore.workers.dev` : l'accueil,
  la politique de confidentialité et les conditions d'utilisation, sans
  script, sans témoin, sans mesure d'audience ; le contact est une adresse
  que le porteur pose lui-même dans Cloudflare. Contrôle `pnpm site:check`,
  déploiement par la CI quand son dossier change.
- **L'adresse de retour d'Ouvre ta ferme** (D-153, F322) :
  `/api/otf/oauth/retour` sur le module, qui dit que la connexion n'est pas
  encore ouverte, sans rien lire de l'adresse. Parcours P36 aux deux
  largeurs.

### Changé (ordre de la roadmap)

- **La Tranche 4 n'attend plus la fin de la fusion des moteurs** (D-154) :
  banc commun allégé à deux ou trois saisons sous réserve de l'accord de
  Nicolas ; deux chantiers de code ensemble s'ils touchent deux dépôts.

### Corrigé (audit ergonomique final, lot D, les pages allégées)

- **N1, chaque « Non calculable » de « Ressources » dit pourquoi** (D-152,
  F315, F316) : « Part servie », « Déficit global », « Couverture
  confirmée », l'eau disponible et chaque planche de la faisabilité portent
  leur raison, « besoin non chiffré pour 2 planches sans objectif adopté »,
  « volume non renseigné pour Cuve nord », ou à défaut « une donnée manque :
  voir Fiabilité du calcul ». Parcours P31c étendu.
- **M1, les cases de planche de « Matériel » assez grandes à toucher**
  (D-151, F313, F314) : au téléphone, 44 px de large au moins, 4 px entre
  deux ; un jardin de 33 planches passe sur plusieurs lignes au lieu de
  cases de 23 px. Parcours P31c étendu, à 390 et 360 px.
- **J4, « Réserve du sol » : la RFU d'abord** (D-150, F308 à F312) : sans
  réserve utile (RFU) pour sa parcelle, un jardin inconnu porte
  « Renseigner la réserve de la parcelle », qui ouvre « Réglages du sol »
  sur la RFU à saisir, au lieu d'« Observer », qui n'y aurait rien rempli ;
  « Aujourd'hui » propose le même geste dans « Fiabilité du calcul ». Les
  planches pareilles d'un jardin se disent en une phrase, « 12 planches :
  inconnue, aucune RFU saisie », leurs lignes dans un pli ; un jardin
  ouvert montre son formulaire d'observation sans répéter « Observer ».
  Parcours P29, P31b et P33 adaptés.
- **J2, un pli « Réglages de cette page »** (D-149, F305 à F307, choix
  n° 3) : fermé, en bas d'« Arrosages » (la limite journalière),
  d'« Objectifs et besoins » (le seuil minimal de planification), de
  « Ressources et pompes » (liaisons, alimentation par défaut, pompes,
  pompe habituelle) et de « Matériel » (la fiche « Besoin de la culture »
  de la planche, renvoyée à « Objectifs et besoins ») ; rien n'est retiré,
  l'adresse `#reglages-de-la-page` l'ouvre. Parcours P12, P15, P31c, P32
  et P35 adaptés.
- **J5, « Besoin par culture » : vos cultures d'abord** (D-148, F302 à
  F304) : « Vos cultures cette saison (8) » en tête, « Les autres cultures
  de référence (32) » dans un pli fermé ; la carte fermée dit « 2 séries de
  la saison », le Kc et les racines sont dans son « Pour les experts » ;
  l'ombrage dit « 13 % de moins pour un filet de 25 % », sa formule passe
  dans « Pour les experts ». Parcours P14, P16, P17, P20 adaptés, P31c
  étendu.
- **J3, « Objectifs et besoins » plus court au téléphone** (D-147, F299 à
  F301) : chaque jour de la semaine tient en une ligne, « lun. 15 juin ·
  2,31 m³ arrosés · pluie 4,3 mm », et s'ouvre dessous ; le jour courant
  est ouvert. Une phrase compte les jours sans irrigation ni pluie. La
  tuile « ET0 » devient « Évaporation de la semaine (ET0) » ; « non
  disponible · partielle » ne s'écrit plus en très gros. Parcours P13
  étendu.
- **J6, les réglages du planning en mots simples** (D-146, F297, F298) :
  « R2 · Part de la pluie prévue déduite du besoin (%) » devient « Part de
  la pluie prévue déduite du besoin (%) », et ainsi de R2 à R14 ; les
  numéros restent pour les experts dans la bulle « Numéros des réglages »
  de chaque groupe ; un réglage refusé se nomme en mots simples. Contrat
  du lot versé : `docs/audit-ergonomie-final-lot-d-contract.md`.

### Corrigé (audit ergonomique final, lot F, la démonstration)

- **Le jeu de données complété** (D-145, F295, F296) : la ferme « matériel
  et alertes » a posé d'avance l'alerte « Gel : moins de 3 °C », que sa
  nuit de gel déclenche ; aucun objectif « ferme entière » n'est inventé
  (choix du porteur), toute planche cultivée ayant déjà le sien. Parcours
  V10 ajouté. Le lot F est codé en entier. J9 et J16 en ligne : #77,
  déployée le 15 novembre 2026 à 20 h 32.
- **J9 et J16, un seul nom pour la ferme, des moments qui ont un sens**
  (D-144, F292 à F294) : la ferme fictive porte le nom de son exploitation
  (« Ferme des Trois Noues ») dans la bannière, la remise à zéro, les
  visites, l'historique et les exports ; la liste « Ferme » donne le
  profil comme description. La petite exploitation ne propose plus que le
  début d'été et l'automne, la ferme « matériel et alertes » la nuit de gel
  et le début d'été. Parcours V8 et V9 adaptés. J1 en ligne : #76,
  déployée le 15 novembre 2026 à 19 h 54.
- **J1, la barre de la démonstration en une ligne au téléphone** (D-143,
  F288 à F291) : à 600 px et moins, la bannière dit « Démonstration ·
  Maraîchage diversifié · Pic d'été » sur 44 px, et « Changer » ouvre
  dessous le texte, les deux listes, la remise à zéro et les visites ; le
  détail est fermé à chaque page. Une visite qui présente un élément du
  détail l'ouvre. À l'ordinateur, rien ne change. Contrat du lot versé
  (`docs/audit-ergonomie-final-lot-f-contract.md`). Parcours V1, V2, V6 et
  V8 adaptés, V9 ajouté. Lot A : J13 en ligne, #74, déployée le
  15 novembre 2026 à 18 h 30.

### Ajouté (Tranche 4, contrat)

- **Contrat de la Tranche 4 validé** (D-142) : `docs/tranche-4-contract.md`,
  ordre des sous-tranches, sous-tranche 4.8 ajoutée ; aucun code.

### Corrigé (audit ergonomique final, lot A, le matin)

- **J13, un en-tête moins répétitif** (D-141, F285 à F287) : « Aujourd'hui »
  n'a plus qu'un titre, la date en sous-titre ; la pastille du jour dit
  « 2 à faire » ; la pastille du menu dit « 2 choses à regarder » ; « Plus »
  prend la marque de la page ouverte au lieu d'un point vert muet ; une
  journée sans rien à faire laisse « Gel ou chaleur » passer dessous à
  l'ordinateur. Parcours P28, P29 et P30 étendus. Le lot A est codé en
  entier. J14 en ligne : #73, déployée le 15 novembre 2026 à 17 h 52.
- **J14, un gel annoncé sans alerte posée se dit** (D-140, F283, F284) :
  quand une minimale prévue est à 0 °C ou moins et qu'aucune alerte de gel
  n'est posée, « Gel ou chaleur » dit « −2,4 °C annoncé le mer. 18 nov. et
  aucune alerte de gel posée. », avec « Poser « Gel : moins de 3 °C » » qui
  ouvre le modèle rempli sur « Alertes météo », rien d'enregistré ; la
  pastille dit « Gel sans alerte posée » au lieu de « Rien d'annoncé sur
  trois jours ». Parcours P29 étendu. R2 en ligne : #72, déployée le
  15 novembre 2026 à 17 h 17.
- **R2, un seul objectif d'une page à l'autre** (D-139, F280 à F282) :
  chaque page lisait déjà le même objectif ; « Aujourd'hui » chiffre
  l'objectif, l'eau reçue et le reste sur les planches qui ont un objectif
  et le dit (« sur 7 planches sur 10 ») au lieu de « non fixé » ; « Objectif
  adopté » remplace « Objectif applicable », avec une phrase qui le
  distingue de l'objectif proposé ; « Non calculable » dit pourquoi, et le
  besoin de la semaine de « Ressources » se lit « au moins » le volume
  chiffré, avec les planches qui manquent. Parcours P15 changé. R1 en
  ligne : #71, déployée le 15 novembre 2026 à 16 h 47.
- **R1, « Aujourd'hui » annonce demain et l'eau qui manque** (D-137,
  D-138, F274 à F279) : quand « Planning » est coché, l'en-tête redit la
  phrase d'action du planning quand l'eau manque, avec le même bouton
  « Répartir l'eau » (ou « Revoir la répartition »), et la pastille orange
  « L'eau manque » tant qu'une répartition attend ; les arrosages de
  demain à valider se lisent au pied de « Votre journée » (« Demain à
  6 h : 3 arrosages à valider », « Voir au planning »), dans une pastille et
  dans la phrase ; « Rien d'urgent aujourd'hui. » et « Rien à arroser » ne
  se disent plus dans ces cas ; une réserve sous son minimum de sécurité le
  dit en orange et en mots. Les six choix de l'audit confirmés par le
  porteur (D-137). Contrat court `docs/audit-ergonomie-final-lot-a-contract.md` ;
  parcours P32 étendu. A2 du lot E en ligne : #70, déployée le 15 novembre
  2026 à 12 h 09.

### Corrigé (audit ergonomique final, lot E, mots et chiffres)

- **A1, « Aller au contenu » partout** (D-130, F257) : la première
  ouverture (« Choisissez vos fonctionnalités ») et la page introuvable ont
  à leur tour le lien d'évitement en premier arrêt du clavier, vers leur
  bloc principal. Contrat court `docs/audit-ergonomie-final-lot-e-contract.md` ;
  parcours P22 et P27 étendus. Remarque 5 du lot B en ligne : #63, déployée
  le 15 novembre 2026 à 7 h 10.
- **J8, des nombres lisibles** (D-131, F258 à F260) : partout, un volume
  s'écrit en m³ à deux décimales au plus, sans zéro inutile (« 3,14 m³ »,
  « 12 m³ »), en litres entiers sous 1 m³ (« 425 L »), « moins de 1 L »
  plutôt que « 0 L », et les millimètres à une décimale au plus
  (« 16,5 mm », « 12 mm »). Une seule règle d'affichage pour toutes les
  pages ; le calcul, les champs de saisie et l'export gardent toute leur
  précision. Parcours P12 et P32 adaptés. A1 en ligne : #64.
- **J9, les mêmes mots d'une page à l'autre** (D-132, F261 à F264) :
  « Noter la pluie » sur l'historique comme sur « Aujourd'hui » ; « Valider
  la proposition du jour » quand il n'y en a qu'une ; « Observer le sol
  d'Abri des noues » (« de » s'élide devant une voyelle, jamais devant un
  h) ; « Réglage habituel » une seule fois ; « Eau non pompée faute de
  temps » au lieu de « Temps de pompage manquant », le nombre inchangé.
  Parcours P10, P29 et P31c adaptés. J8 en ligne : #65.
- **J11, la page non cochée nommée** (D-133, F265) : la ligne de la page
  d'arrivée dit laquelle (« La page « Arrosages » n’est pas cochée pour
  votre ferme. ») et porte le lien « La cocher dans Réglages », vers le
  bloc « Fonctionnalités de la ferme » ; pour « Aujourd’hui », « n’a aucune
  de ses fonctionnalités cochées » et « Les cocher dans Réglages ». Une
  ancienne adresse garde la phrase d’avant, avec le lien. Parcours P22 et
  P23 étendus. J9 en ligne : #66.
- **J12, les alertes limitées sous le formulaire** (D-134, F266 et F267) :
  sur « Arrosages », « Alertes système non disponibles » vient sous le
  formulaire « Enregistrer ou planifier », texte inchangé, et se replie une
  fois vu à toutes les largeurs (le point sur la cloche au téléphone,
  Réglages le garde en entier). Parcours P28 étendu. J11 en ligne : #67.
- **J15, la vue satellite** (D-135, F268 à F271) : le bouton enfoncé suit
  le fond affiché (« Contours » quand la photo manque) ; la bascule dit
  « Photo » et « Contours », les messages « les contours seuls » ; le nom
  de la parcelle n'est plus posé sur la carte ; au téléphone, choisir
  « Vue satellite » amène les onglets en haut quand la carte commencerait
  sous l'écran. Parcours P34 étendu. J12 en ligne : #68.
- **A2, les dernières cibles de moins de 44 px** (D-136, F272 et F273) :
  les flèches de la semaine d'« Objectifs et besoins » (nommées « Semaine
  précédente » et « Semaine suivante »), « + Ajouter une pompe », la case
  « Par analogie » de Réglages et « Voir » dans l'historique des alertes
  font 44 px dans les deux sens. La mesure du parcours P31c prend la largeur
  comme la hauteur, au dixième de pixel, et toute étiquette qui contient une
  case. J15 en ligne : #69. Le lot E est codé en entier ; reste sa recette.

### Corrigé (audit ergonomique final, lot B, pénurie lisible)

- **R3, la pénurie dite en une phrase** (D-122, F243 à F246) : au planning,
  quand l'eau manque, une phrase en tête du résumé dit combien il manque et
  combien de planches ne recevront pas tout ; les explications du calcul
  sont rangées dans un repli fermé « Le détail du calcul ». Sur
  « Ressources », quatre tuiles au plus, le reste dans le même repli, et
  plus de bloc de priorité vide. Affichage seul. Contrat court
  `docs/audit-ergonomie-final-lot-b-contract.md` ; parcours P32 et P7
  étendus. J10 en ligne : #55, déployée le 15 novembre 2026 à 1 h 41.
- **R4, le chemin vers la répartition** (D-123, F247, F248) : la phrase
  d'action du planning se termine par un lien « Répartir l'eau » (« Revoir
  la répartition » quand une répartition est validée) vers l'écran de
  répartition de « Ressources » ; tant qu'une décision attend, cet écran
  passe en tête de « Ressources ». Le bouton sur « Aujourd'hui » attend le
  lot A. Affichage seul ; parcours P32 étendu. R3 en ligne : #56, déployée
  le 15 novembre 2026 à 2 h 47.
- **R5, la culture lisible sur l'écran de répartition** (D-124, F249,
  F250) : les cultures en place s'écrivent à côté du nom de chaque planche,
  « A01 · Tomate », à l'ordinateur comme au téléphone, « planche nue » sans
  culture ; la phrase de la semaine garde le stade et le Kc passe dans
  l'infobulle. Affichage seul ; parcours P7 étendu. Le correctif de
  l'écran de répartition en ligne : #58, déployée le 15 novembre 2026 à
  4 h 26.
- **J7, seules les planches en manque se comptent en rouge** (D-125, F251
  à F253) : la tuile, la ligne du téléphone et le titre du pli des planches
  non servies ne comptent plus celles qui n'ont rien à recevoir (« Sans
  objectif ») ; elles sont dites à part, pour information, et leur groupe
  passe en dernier. Au téléphone, chaque planche tient sur une ligne,
  « A01 · Abri des noues · manque 3,6 mm sur 10,9 mm », le motif dessous.
  Affichage seul ; parcours P10 et P31 étendus. R5 en ligne : #59, déployée
  le 15 novembre 2026 à 5 h 03.
- **Remarque 2 de la recette 3.9, l'eau reçue sans part** (D-126, F254) :
  au planning, la ligne d'une planche non servie dit l'eau que le matériel
  qui arrose ses voisines lui verse quand même (« reçoit quand même 15 mm
  du matériel qui arrose ses voisines »). Ni le manque, ni le placé, ni
  aucun total ne changent. Affichage seul. J7 en ligne : #60, déployée le
  15 novembre 2026 à 5 h 36.
- **Remarque 4 de la recette 3.9, les parts après l'eau validée** (D-127,
  F255) : au planning, le pli « Budget d'eau d'ici dimanche » dit, dès
  qu'un arrosage de la semaine est validé, que les parts se comptent sur ce
  qui reste à placer, après les mètres cubes déjà validés : une part qui
  baisse après une validation ne retire pas d'eau aux planches. Affichage
  seul ; parcours P32 étendu. Remarque 2 en ligne : #61, déployée le
  15 novembre 2026 à 6 h 07.
- **Remarque 5 de la recette 3.9, le jour au-delà de sa limite** (D-128,
  F256) : au planning, la colonne d'un jour qu'une limite journalière posée
  après coup met en défaut le dit sous son en-tête, en rouge foncé
  (« Limite journalière de 1,50 m³ dépassée : 5,06 m³ engagés »).
  Affichage seul ; parcours P12 étendu. Remarque 4 en ligne : #62, déployée
  le 15 novembre 2026 à 6 h 40. Le lot B est codé en entier.

### Corrigé (écran de répartition)

- **Les cases restent disponibles après « Valider la répartition »**
  (D-129) : l'écran relisait la répartition qu'il venait d'enregistrer,
  180 ms après l'avoir reçue, et ses cases devenaient indisponibles le
  temps de ce calcul inutile ; changer d'avis juste après une validation
  pouvait rester sans effet. Il ne relit plus que les changements venus
  des autres blocs et onglets. R4 en ligne : #57, déployée le 15 novembre
  2026 à 3 h 51.

### Corrigé (audit ergonomique final, lot C, gestes sûrs)

- **R6, trois gestes où l'on pouvait se tromper** (D-119, F236 à F238) :
  « Retirer la mesure » de la pluie mesurée est en contour rouge, écarté
  d'« Enregistrer » ; au téléphone, « Replier le jour » est neutre et
  « Valider les n propositions du jour » se pose plus bas ; chaque
  proposition montre « Valider » seul en grand, « Ajuster » et « Refuser »
  côte à côte en dessous. Contrat court
  `docs/audit-ergonomie-final-lot-c-contract.md` ; parcours P35, P10 étendu.
- Les six lots de l'audit final et les quatre extensions closes en ligne :
  #52, déployée le 14 novembre 2026 à 23 h 02.
- **A3, les boutons indisponibles se lisent** (D-120, F239 à F241) : plus
  de bouton pâle, blanc sur vert transparent (2,4 pour 1), mais gris foncé
  sur gris clair (5,5 pour 1), partout ; « Répartition validée » est une
  pastille, plus un bouton grisé. Les parcours mesurent désormais aussi les
  boutons indisponibles (P31c, P7). R6 en ligne : #53, déployée le
  15 novembre 2026 à 0 h 02.
- **J10, le bouton « i » ne recouvre plus le texte** (D-121, F242) : dans la
  fiche du besoin de la culture d'une planche, il était repeint en carré
  vert sur « ET0 » ; il garde maintenant son petit rond partout. Parcours
  P35 étendu. A3 en ligne : #54, déployée le 15 novembre 2026 à 0 h 53.

### Clos (S3, la vue satellite)

- **La vue satellite est relue et validée par le porteur** le 14 novembre
  2026 à 21 h 11 (« impeccable »), sur sa ferme et dans la démonstration :
  S3 est close (contrat, sections 11 à 13 ; D-110, D-111, D-113, D-115).
- Le script des cas de test du moteur commun en ligne : #50, déployée le
  14 novembre 2026 à 21 h 37.

### Clos (quatre extensions, sur le mot du porteur)

- **Closes le 14 novembre 2026 à 22 h 30** (D-118) : la réserve du sol, le
  besoin en eau par culture et par stade, les alertes météo par culture et
  la refonte ergonomique. L'audit ergonomique final et ses six lots sont
  maintenus. Registres seulement.

### Confirmé (la vue satellite, réponse d'OTF)

- **Confirmé par OTF : la forme de `coordinates`** (liste de points
  `[longitude, latitude]`, `null` si rien n'est tracé), pour les parcelles
  comme pour les jardins ; la portée `production.parcel:read` suffit pour
  `/zoneList` et `/plotList`, à revoir en Tranche 4. Rien à changer au
  module (contrat de la vue satellite, section 12 ; contrat OTF).

### Inscrit (les six lots de correction de l'audit ergonomique final)

- **L'analyse de l'audit ergonomique final est rendue** (nuit du 14 novembre
  2026) et ses **six lots de correction sont inscrits** (D-117) : C gestes
  sûrs (24 octies), A le matin (24 nonies), B pénurie lisible (24 decies),
  F démonstration (24 undecies), E mots et chiffres (24 duodecies), D pages
  allégées (24 terdecies), chacun en Opus 5.5 · Élevé. Les choix du rapport
  sont consignés sur l'option recommandée, à confirmer par le porteur ; la
  séance sur la ferme réelle attend son « vas-y ». Registres seulement.

### Inscrit (l'audit ergonomique final)

- **L'audit ergonomique final a sa ligne** (24 septies) : après les
  finitions et le script des cas de test, toutes les pages du module ;
  captures en Sonnet 5.5 · Moyen, analyse en Opus 5.5 · Élevé.

### Vérifié (4.0, la démonstration en ligne)

- **Recette réelle de la démonstration conforme** le 14 novembre 2026 :
  visite « Bienvenue », chaque ferme à chacun de ses moments, les sept
  visites jusqu'au bout, journaux du Worker sans erreur. Le point ouvert 69
  est fermé.
- **Un invité connecté** le soir même, par un code reçu par courriel,
  ouvert pour la démonstration seule ; la production garde la seule
  connexion Cloudflare.

### Ajouté (fusion des moteurs, étape 1 : le script des cas de test)

- **Le script des cas de test du moteur commun** (D-116,
  `docs/shared-engine-cases-contract.md`, `scripts/shared-engine-cases.ts`) :
  il fait calculer par le code du module les dix cas O01 à O10 du dépôt
  commun et huit cas limites du contrat de fusion, et compare aux valeurs
  écrites à la main. Première mesure : 17 cas conformes, un écart (O07 : le
  drainage du jour de remplissage vaut 0,7 mm dans le code, « inconnu » dans
  le cas, qui se trompe), deux valeurs non jouées (la variante de Tlaloc).
  Rien du module ni de ses tests ne change ; la correction du contrat commun
  attend l'accord du porteur.
- Le correctif de la vue satellite en ligne : #49, déployée le 14 novembre
  2026 à 20 h 54 ; l'inscription du script en ligne : #48, déployée à
  20 h 13.

### Corrigé (S3, la vue satellite, après la relecture du porteur)

- **La démonstration montre la vue satellite** (D-115, F232 à F234) : les
  trois fermes garnies sont dessinées, sur des lieux inventés près de leur
  commune, avec les dimensions de leurs jardins ; « Le Clos des Saules » et
  la ferme vierge ne le sont pas, pour montrer ce cas.
- **La liste des jardins à la hauteur de la carte** (F235) : à
  l'ordinateur, elle défile seule à côté de la carte, et la légende suit
  juste sous la carte, sans zone vide ; un jardin touché sur la carte amène
  sa ligne en vue.

### Inscrit (fusion des moteurs, étape 1 : le script des cas de test)

- **Le script des cas de test du moteur commun entre dans la roadmap**
  (D-114, ligne 24 sexies, section 6 quater) : un programme qui fait tourner
  le code OTF actuel de la jauge sur les dix cas O01 à O10 du dépôt commun
  et sur les cas limites du contrat de fusion, et compare aux valeurs écrites
  à la main. Après la vue satellite, avant l'audit ergonomique final, en
  Opus 5.5 · Élevé. Registres seulement : aucun code, aucun envoi à Nicolas.
- La PR 2 de la vue satellite en ligne : #47, déployée le 14 novembre 2026 à
  19 h 34.

### Ajouté (S3, la vue satellite, PR 2 : l'onglet)

- **L'onglet « Vue satellite » de la parcelle** (D-113,
  `docs/satellite-view-contract.md`, section 12) : dans « Matériel et
  placement », à côté du « Plan », la parcelle et ses jardins dessinés dans
  Ouvre ta ferme, sur les photos aériennes de l'IGN ou sur le « Dessin »,
  avec leur nom, vert pour le plein champ, bleu pour l'abri ; la liste des
  jardins à côté (mode, surface d'OTF, contour dessiné ou non), qui met un
  jardin en évidence sur la carte et inversement ; la bascule « Satellite /
  Dessin » mémorisée par l'appareil ; l'échelle, le zoom, le plein écran et
  le crédit de l'IGN. Une parcelle non dessinée le dit ; un fond
  indisponible passe au « Dessin » ; sans WebGL, les contours sont dessinés
  en SVG. MapLibre 6.16.0 n'est chargé qu'à l'ouverture de l'onglet.
- Conditions A et B levées dans le Chrome du porteur : la forme des contours
  d'OTF (un anneau fermé de points) et une vraie tuile de l'IGN (jeu
  `PM_0_19`, zoom 19, lien du crédit vers la fiche de la donnée) ; la
  Polynésie française, sans photos à l'échelle d'une ferme, reçoit l'avis
  « non configuré ».
- Parcours navigateur P34 aux deux largeurs ; la ferme des parcours porte
  des contours inventés sur un lieu fictif.
- La PR 1 en ligne : #44, déployée le 14 novembre 2026 à 16 h 51.

### Corrigé (4.0, la démonstration en ligne)

- **La démonstration accepte enfin la connexion Access** (D-112, point
  ouvert 69) : le jeton Cloudflare Access se vérifie à l'heure réelle, et
  non au jour simulé du moment choisi, où un jeton émis aujourd'hui
  paraissait « pas encore valide ». Rien ne change en production.
- Ce correctif en ligne : #46, déployée le 14 novembre 2026 à 18 h 56.
- L'application Access de la démonstration et son AUD en ligne : #45,
  déployée le 14 novembre 2026 à 17 h 58.

### Ajouté (S3, la vue satellite, PR 1 : le domaine, sans interface)

- **Les contours d'Ouvre ta ferme gardés dans l'instantané** (D-111,
  `docs/satellite-view-contract.md`, section 11) : `coordinates` des
  parcelles et des jardins, déjà reçu et jusqu'ici jeté, est lu de façon
  tolérante (`lib/domain/otf/outline.ts`) et rangé dans un champ `outline`
  optionnel ; un contour illisible ou absent ne fait jamais rejeter
  l'instantané, un ancien cache sans contour reste valide. Aucune migration,
  aucune requête de plus à OTF.
- Le domaine de la vue satellite, sans interface
  (`lib/domain/satellite-view/`) : cadrage, décision « en France », fonds
  IGN et « Dessin », style de la carte, liste des jardins, dessin de secours
  en SVG. Rien ne s'affiche encore : l'onglet vient en PR 2, après les
  conditions A et B.
- Condition C levée : les orthophotos de l'IGN sont réutilisables par un
  service multi-fermes (Licence Ouverte 2.0), crédit « © IGN ».
- Le contrat de S3 en ligne : #43, déployée le 14 novembre 2026 à 5 h 53.

### Ajouté (S3, le contrat de la vue satellite, sans code)

- `docs/satellite-view-contract.md` (D-110, précisions F201 à F213) : l'onglet
  « Vue satellite » de la parcelle, MapLibre et orthophotos IGN, contours des
  jardins lus dans OTF et rangés dans le cache de l'instantané (aucune
  migration SQL), « contour absent » cas normal, fond « Dessin » en repli.
  Trois conditions d'entrée du code : forme de `coordinates`, tuile IGN et
  licence de la couche, non vérifiées à l'écriture. Aucun changement de
  comportement.
- S2 en ligne : #42, déployée le 14 novembre 2026 à 5 h 12.

### Ajouté (S2, le graphique des réserves du sol, variante B)

- **La vue d'ensemble par jardin** en tête de chaque parcelle de la page
  « Réserve du sol » (D-109, `docs/soil-reserve-contract.md`, « La vue
  d'ensemble par jardin ») : une barre par jardin ou abri, remplie en bleu
  eau au % du plein de maintenant, le chiffre à droite ; ses planches en
  points, orange sous leur seuil, bleues en arrêt avant récolte ; le prévu
  de dimanche en pointillé ; « inconnue » et un tiret, jamais zéro ;
  « aucune planche cultivée » sans barre. Toucher une barre ouvre le pli du
  jardin. Au téléphone, le nom au-dessus de la barre.
- Aucun calcul nouveau, aucun chiffre qui ne soit déjà dans les plis.
  Nouveaux : `lib/domain/soil-reserve/garden-bars.ts`, la feuille
  `soil-bars.css`, le parcours P33.

### Corrigé (le parcours de démonstration V8, point ouvert 68)

- Le parcours « Remettre à zéro » attend que la page réponde après son
  rechargement avant de cliquer, comme la visite « Bienvenue » : un clic
  tombé avant que la page soit prête n'ouvrait pas la confirmation, et le
  parcours a échoué une fois sur `main`. Aucun code de la démonstration ne
  change.

### Corrigé (un test de la démonstration qui échouait la nuit, point ouvert 67)

- Le test de l'horloge simulée lit le jour du texte de `Date()` à l'heure
  de la ferme, et non plus au fuseau du processus : il échouait entre
  minuit et 2 h à la ferme, sur la CI comme en local. Un cas à 0 h 03 le
  tient. Aucun code de la démonstration ne change.

### Modifié (S1, style « un peu plus joli » : la troisième passe de l'habillage)

- **Cinq touches dans la charte d'Ouvre ta ferme** (D-108,
  `docs/charte-module.md`, « Troisième passe ») : une pastille ronde à icône
  devant le titre de vingt blocs, verte ou bleu eau ; les tuiles de totaux à
  filet de couleur, avec une icône au trait sur celles des objectifs et du
  planning, le chiffre un peu plus grand ; le bandeau d'annonce en pointillé
  vert avec l'étiquette « Nouveau » ; les cartes qu'on ouvre d'un clic
  teintées de vert pâle au survol de la souris ; les grands états vides
  illustrés d'un petit dessin au trait.
- Nouvelle feuille `app/irrigation/styles/finitions.css`, une icône de plus
  (la cible), un jeton `--green-universe`. Aucun calcul, aucun texte, aucune
  migration ne change.

### Documents (registres : style, graphique des réserves, vue satellite)

- Trois chantiers de code inscrits à la roadmap, sans code (D-107) : le
  style « un peu plus joli », le graphique des réserves du sol (variante B)
  et la vue satellite (MapLibre et orthophotos IGN), après le tag v0.2.0,
  dans cet ordre, avec leur réglage de modèle et d'effort.

### Ajouté (4.0, D4 : la remise à zéro et le déploiement séparé)

- **« Remettre à zéro » dans la bannière de la démonstration** (D-106) :
  après confirmation, la ferme et le moment ouverts reviennent à leur
  premier jour ; les autres ne changent pas. Chaque nuit, les espaces où
  personne n'est passé depuis plus de 24 heures y reviennent seuls. Rien
  n'est effacé : l'espace remis à zéro est mis de côté dans la base de
  démonstration. La visite « Bienvenue » le présente.
- **Le déploiement séparé de la démonstration** : son propre Worker et sa
  propre base D1 (`wrangler.demo.jsonc`), compilés et vérifiés à chaque PR,
  déployés après la production, jamais à sa place. L'accès passe par
  Cloudflare Access ; tant que son application n'est pas créée, rien n'est
  joignable. Aucune migration.
- **L'application Access de la démonstration** (D-106, 14 novembre 2026) :
  créée dans le navigateur du porteur, son AUD posé dans
  `wrangler.demo.jsonc` ; un test vérifie qu'il n'est ni vide ni celui de
  la production.

### Ajouté (4.0, D3 : la visite guidée)

- **Les visites guidées de la démonstration** (D-105) : un bouton
  « Visites guidées » dans la bannière ouvre sept visites courtes
  (Bienvenue, Un arrosage de A à Z, Le planning, Quand l'eau manque, Les
  alertes, Le module à la carte, Et pour ma ferme ?), offertes selon ce que
  la ferme choisie a coché. Des bulles présentent chaque partie de l'écran
  en mots simples, à côté de l'élément à l'ordinateur et en feuille basse
  au téléphone ; la visite ne clique jamais à la place du visiteur, passe
  d'une page à l'autre sur son clic, saute ce qui n'est pas à l'écran et
  reprend où on l'avait laissée. Clavier, lecteur d'écran et mouvements
  réduits pris en compte. Seulement en démonstration ; aucune migration.
  Les parcours de la démonstration se jouent par `pnpm e2e:demo`, sans
  toucher la configuration de production.

### Ajouté (4.0, D2 : les fermes fictives et la date simulée)

- **Les fermes fictives de la démonstration** (D-104) : trois fermes
  (maraîchage diversifié, petite exploitation, matériel et alertes
  seulement) et une ferme vierge, aux noms inventés, chacune dans sa
  commune, avec quatre moments de la saison 2026 (gel de printemps, début
  d'été, pic d'été sans eau, automne). La démonstration se joue le jour du
  moment, à l'heure réelle de la ferme ; la ferme et le moment se
  choisissent dans la bannière ; chaque invité a son espace par ferme et
  par moment. À sa première ouverture, chaque ferme a déjà son matériel,
  son eau, ses objectifs, son plan de la semaine et sa saison passée : au
  printemps, le gel est annoncé ; en été, tout se place ; au pic d'été,
  l'eau manque et le planning le chiffre ; à l'automne, l'historique a la
  saison. Seulement en démonstration : la production garde son point
  d'entrée et son horloge. Aucune migration.

### Ajouté (4.0, D1 : les garde-fous du mode démo)

- **Le mode démo** (`DEMO_MODE=true`, D-103), première pièce de la démo
  guidée : un déploiement de démonstration refuse de démarrer s'il reçoit
  quoi que ce soit de réel (jeton ou source Ouvre ta ferme, météo réelle,
  service de notification), et la production refuse de démarrer si elle
  voit `DEMO_MODE`. En démonstration, aucun appel ne part vers Ouvre ta
  ferme ni la météo, aucune notification n'est envoyée, et une bannière
  dit sur chaque page : « Démonstration : données fictives. Rien ici ne
  touche une vraie ferme. » Sans `DEMO_MODE`, rien ne change. Aucune
  migration ; le déploiement de la démonstration viendra en D4.

## 2026-11 — Tranche 3 clôturée (v0.2.0)

- Planning hebdomadaire de l'irrigation : propositions justifiées,
  validation et refus, replanification sur événement, recalcul du matin,
  conduite en pénurie prouvée par vingt-huit scénarios.
- Fonctionnalités à la carte et une page par fonctionnalité, page
  « Aujourd'hui », calculateur d'irrigation, créneaux protégés nommés.
- Alertes météo et alertes par culture, réserve du sol, besoin en eau par
  culture et par stade.
- Hébergement sur Cloudflare et publication automatique, socle qualité,
  dépôt public sous licence PolyForm Shield.
- Recette finale du 13 novembre 2026 sur la ferme réelle
  (`docs/recette-tranche-3.md`).

### Vérifié (3.9, la recette finale)

- **La recette finale de la tranche 3 est faite**, le 13 novembre 2026, sur
  la version en ligne : la lecture sur données réelles, la pénurie
  fabriquée sur la ferme réelle puis défaite, le téléphone, les scénarios
  S1 à S28, chacun avec sa preuve, les contrôles complets et les 88
  parcours ; les verdicts du porteur recueillis. **Close sur son mot de
  clôture le 13 novembre 2026**, la Tranche 3 avec elle ; les points
  ouverts 49 à 64 fermés. Le tag `v0.2.0` posé le jour même sur le commit
  de fusion de la PR de clôture (#33), après son déploiement vérifié, par
  la page de version « v0.2.0 — Tranche 3 clôturée ». La 3.8 ter (créneaux
  protégés nommés) et la 3.8 quater (audit ergonomique) closes par lui le
  même soir, à 21 h 48.
- Deux points ouverts relevés, non bloquants : le planificateur météo
  près de son délai de 25 s (65), la priorité basse servie autant que la
  normale sous un minimum de sécurité (66).
- Vinext : le risque accepté en septembre est levé (D-101).

### Sécurité (3.9, la recette finale)

- **La route interne météo est derrière Cloudflare Access**, comme le
  reste du site (D-100) : le contournement posé en septembre, devenu
  inutile depuis que le planificateur passe par une liaison de service, est
  retiré. Elle garde son jeton.

### Vérifié (3.9, recette finale : les invariants étendus)

- **Les invariants du moteur, sur deux cents semaines tirées au hasard,
  couvrent maintenant ce que la 3.9 a ajouté** (D-099) : une seconde
  chaîne d'eau, un arbitrage validé, une planche à la surface mouillée
  inconnue, des créneaux refusés et des arrosages validés. Ils vérifient
  en plus qu'aucun créneau ne tombe sur un créneau refusé, et que la
  limite journalière compte l'eau déjà arrosée ou validée du jour. Aucun
  défaut ; aucun comportement changé.
  En ligne le 13 novembre 2026 à 10 h 49 (#32 de ce dépôt).

### Corrigé (3.9 : le manque au volume inconnu dans les totaux)

- **Le manque d'une planche au volume inconnu ne compte plus zéro dans les
  totaux du plan** (point ouvert 64, D-098). Sous une aspersion, quand le
  passe-pied d'une planche n'est pas renseigné, son manque n'a pas de
  volume : la carte « Temps de pompage manquant » ou « Manque d'eau » le
  comptait 0 m³ et se lisait exacte — sur la ferme des tests, 2,24 m³ au
  lieu de « au moins 2,24 m³ ». Elle écrit maintenant « au moins X m³ »,
  ou « non chiffré », et son sous-titre nomme la planche au volume
  inconnu ; la ligne de résumé du téléphone et le pli des changements
  disent de même, et la note du manque d'eau se tait. En pénurie, ce
  manque reste sous « volume inconnu en pénurie ». Aucune migration.
  En ligne le 13 novembre 2026 à 3 h 04 (#31 de ce dépôt).

### Corrigé (3.9 : la surface mouillée inconnue en pénurie)

- **Une planche dont le passe-pied n'est pas renseigné ne pèse plus zéro
  en pénurie** (point ouvert 63, D-097). Sous une aspersion, sa surface
  mouillée est inconnue : elle comptait 0 m³ dans le partage de l'eau, et
  sa rampe partait au volume inconnu, hors du budget — sur la ferme des
  tests, sous le report, 7,04 m³ placés pour 5. Elle reste maintenant hors
  du partage : en pénurie ou sous un arbitrage validé, sa rampe n'est pas
  proposée, ses planches portent « volume inconnu en pénurie », et leur
  eau va aux autres ; la ligne de budget dit « au moins X m³ demandés ».
  Hors pénurie, rien ne change. Aucune migration.
  En ligne le 12 novembre 2026 à 22 h 13 (#30 de ce dépôt).

### Vérifié (3.9, lot 5 : la revue de sécurité)

- **La revue de sécurité de la 3.9 est faite, sans défaut** (lot 5,
  D-095) : frontières, isolation des données, authentification, connecteur
  Ouvre ta ferme, secrets et journaux, notifications ; chaque point porte
  son constat et son verdict dans `docs/recette-tranche-3.md`.
- **Trois tests d'isolation à deux fermes** comblent les dépôts qui n'en
  avaient pas : les poses d'un matériel et leur registre, l'événement en
  attente du plan, les saisies du sol ne se lisent pas depuis une autre
  ferme.
- **Le compte de démonstration reste hors production** : un test garde la
  condition qui le retire du paquet construit pour le déploiement.
- `pnpm audit` lu une fois : une alerte modérée, minimatch, par l'outil de
  lint, déjà prévue en lot à part. La configuration de Cloudflare Access se
  lira avec le porteur, à la recette.
  En ligne le 12 novembre 2026 à 20 h 58 (#29 de ce dépôt).

### Corrigé (3.9 : la fiche d'une pompe et la réserve créée)

- **La fiche d'une pompe voit une réserve créée sans recharger la page**
  (point ouvert 60, D-093). Sur « Ressources et pompes », la fiche
  « Nouvelle pompe » disait « Créez d’abord une ressource ou une réserve »
  juste après « La réserve a été créée. » ; la gestion des pompes relit
  maintenant son tableau quand une ressource ou une réserve change, et
  les noms et les états se lisent à jour sur les cartes des pompes. Aucune
  migration.
  En ligne le 12 novembre 2026 à 20 h 26 (#28 de ce dépôt).

### Corrigé (3.9 : le motif de la dose en pénurie)

- **En pénurie, la carte dit que la dose est la part de la planche**
  (point ouvert 61, D-092). Une rampe qui n'arrose que ses planches disait
  « Pourquoi cette dose : le besoin restant de la planche la plus
  demandeuse » pour une dose qui n'est qu'une part de ce besoin ; elle dit
  maintenant « la part de la semaine réservée à ses planches », sous un
  arbitrage aussi. Hors pénurie, rien ne change. Aucune migration.
  En ligne le 12 novembre 2026 à 19 h 54 (#27 de ce dépôt).

### Vérifié (3.9, lot 4 : la pénurie dans le navigateur, et le protocole de la recette finale)

- **Un parcours navigateur joue la pénurie** (P32 « Planifier en pénurie »,
  lot 4, D-091), aux deux largeurs, sur la ferme de démonstration : une
  réserve observée à 0,3 m³, sa pompe, deux goutte-à-goutte ; la ligne de
  budget et ses fractions, « Non placé » et son motif, la dose de chaque
  carte à la part de sa planche ; une proposition validée qui compte au
  recalcul, une refusée replacée hors du créneau refusé ; puis tout est
  rendu. 88 parcours.
- **Le refus en pénurie devient un test du moteur** (S21) : le créneau
  refusé est évité et la part replacée ailleurs ; la semaine entière
  refusée, « créneau refusé », et la part libérée relève la cible des
  autres planches.
- **Le protocole de la recette finale est écrit, vide**
  (`docs/recette-tranche-3.md`), à remplir avec le porteur.
- **Trois défauts relevés, aucun corrigé ici** (points ouverts 60 à 62) :
  la fiche d'une nouvelle pompe ne voit une réserve créée qu'après le
  rechargement de la page (60) ; en pénurie, la carte d'une ligne justifie
  sa dose par « le besoin restant » quand c'est la part de sa planche
  (61) ; la pompe et les lignes que P32 laisse archivées ont fait voir à
  P31c, au téléphone, des cibles sous 44 px et une carte sous 4,5:1 (62,
  corrigé dans la PR qui précède celle-ci, D-094).
  En ligne le 12 novembre 2026 à 19 h 22 (#26 de ce dépôt).

### Corrigé (3.9 : une pompe et un matériel archivés, au téléphone et au contraste)

- **Au téléphone, les boutons d'une carte de pompe et « Matériels
  archivés » font 44 px, et une pompe archivée se lit** (point ouvert 62,
  D-094). « Modifier », « Archiver » et « Réactiver » passent de 39 à
  44 px, « Matériels archivés (n) » de 36 à 44 px ; une pompe archivée se
  distingue par son fond et son état, sans le voile qui mettait ses
  intitulés à 3,1:1. Correction d'affichage seule.
  En ligne le 12 novembre 2026 à 18 h 47 (#25 de ce dépôt).

### Corrigé (3.9 : le pli des changements sur une eau inconnue)

- **Le pli « Ce qui a changé » ne lit plus de baisse du manque d'eau que
  rien ne prouve** (point ouvert 59, D-090). Quand l'eau d'une chaîne
  servie est inconnue dans l'un des deux calculs, il écrit « Manque
  d'eau : de 3,00 m³ à non chiffré » au lieu de « de 3,00 à 0,00 m³
  (−3,00 m³) ». Aucune migration.
  En ligne le 12 novembre 2026 à 18 h 18 (#24 de ce dépôt).

### Corrigé (3.9 : le manque d'eau non chiffré)

- **Le manque d'eau n'affiche plus un zéro qu'aucun stock ne prouve**
  (point ouvert 51, D-089). Quand l'eau d'une chaîne servie est inconnue
  — une réserve sans stock observé, un matériel sans pompe ou sans
  origine —, la carte « Manque d'eau » dit « non chiffré », ou « au moins
  X m³ » quand une autre chaîne en chiffre un, et compte les chaînes à
  l'eau inconnue ; la ligne de résumé du téléphone de même. Avant, elle
  écrivait « 0,00 m³ ». Aucune migration.
  En ligne le 12 novembre 2026 à 17 h 45 (#23 de ce dépôt).

### Corrigé (3.9 : l'origine indisponible)

- **Une pompe archivée ou une origine indisponible ne reçoit plus rien,
  et le dit** (points ouverts 52 et 53, D-088). Un matériel dont la pompe
  habituelle est archivée n'est plus proposé « faisabilité non vérifiée »
  comme s'il n'en avait pas : il ne reçoit aucun créneau. Une chaîne dont
  rien ne peut venir d'ici dimanche — pompe archivée, réserve ou ressource
  inactive, ressource hors de sa période — n'entre dans aucun partage :
  ses planches portent « origine d'eau ou pompe indisponible », et sa
  ligne de budget dit « indisponible cette semaine, aucune eau
  mobilisable » au lieu d'un stock qu'aucun créneau ne peut prendre.
  Aucune migration.
  En ligne le 12 novembre 2026 à 17 h 13 (#22 de ce dépôt).

### Corrigé (3.9 : l'eau et le temps de pompage à la fois)

- **Le manque d'eau et le temps de pompage manquant ne se mélangent
  plus** (point ouvert 56, D-087). Le manque d'une planche se partage
  entre ses motifs : ce que sa part lui retire compte en manque d'eau, le
  reste sous le motif du placement (temps de pompage, espacement, dose
  minimale). Avant, une planche coupée par les deux comptait en entier
  sous le premier motif dans l'ordre alphabétique : un dimanche soir en
  pénurie, « Manque d'eau 0 m³ » et « Temps de pompage manquant
  6,25 m³ », pour 6,95 m³ et 0,64 m³. Aucune migration.
  En ligne le 12 novembre 2026 à 16 h 45 (#21 de ce dépôt).

### Corrigé (3.9 : l'eau déjà validée en pénurie)

- **Valider des propositions en pénurie ne refait plus le partage**
  (point ouvert 57, D-086). L'eau que les irrigations planifiées d'une
  chaîne donneront encore à une planche compte comme déjà placée dans sa
  part : au recalcul, les autres planches gardent leur part, et une
  planche validée ne reçoit pas une seconde proposition. Avant, sur les
  quatre tunnels pour 5 m³, valider les tunnels 1 et 2 faisait tomber les
  tunnels 3 et 4 de 9,76 à 6,46 mm et laissait 0,85 m³ dans la réserve ;
  sous un arbitrage, plus rien n'était placé. Un arrosage validé au-delà
  de la part de sa planche rejoue la conduite, cette planche servie de ce
  qu'elle a reçu : le choix du porteur, le 9 novembre 2026. Aucune
  migration.
  En ligne le 12 novembre 2026 à 16 h 14 (#20 de ce dépôt).

### Corrigé (3.9 : les limites par jour)

- **Le plan ne propose plus d'arroser plus que la limite journalière d'un
  arrêté, ni de prélever plus que l'autorisation d'une source** (points
  ouverts 58 et 54, D-085). Un créneau à cheval sur minuit se juge jour
  par jour depuis son début : il s'arrête à l'heure où le reste d'un de
  ses jours s'épuise, et part à minuit quand son premier jour est déjà
  plein, si sa plage continue. Avant, 22,10 m³ un jeudi pour une limite
  de 15, ou 4 m³ tirés d'une source un mercredi pour 2 autorisés ; la
  validation refusait déjà ces créneaux.
- **La coupe d'une source porte le nom de sa limite** (point ouvert 55,
  D-085) : « limite de prélèvement de « Source du bas » atteinte », et
  non plus « réserve au minimum de sécurité » ; un motif nouveau, compté
  en manque d'eau. Aucune migration.
  En ligne le 12 novembre 2026 à 15 h 42 (#19 de ce dépôt).

### Vérifié (3.9, lot 3 : les scénarios de pénurie en tests du moteur)

- **Les scénarios de pénurie du contrat de la 3.9 deviennent des tests du
  moteur** (lot 3, D-084), sans changer aucun comportement : la limite de
  prélèvement qui plafonne l'apport (S2), la réserve engagée sous son
  minimum par des irrigations planifiées à la main (S4), le stock inconnu
  (S7), la réserve inactive (S8), deux chaînes d'eau (S9), les motifs de
  trois niveaux (S10), la pluie prévue sur deux calculs (S23), la semaine
  entamée (S24), deux calculs à deux minutes (S26, un relevé) et
  l'isolation de deux exploitations la même semaine (S28).
- **Huit défauts relevés, aucun corrigé ici** (points ouverts 51 à 58) :
  la limite journalière d'un arrêté dépassée par un créneau à cheval sur
  minuit (22,10 m³ un jeudi pour 15) ; « Manque d'eau 0,00 m³ » sur un
  stock inconnu ; une pompe archivée qui
  laisse son matériel proposé ; une source inactive nommée « stock et
  ressources insuffisants » ; la limite de prélèvement d'une source
  dépassée un mercredi (4 m³ pour 2) ; la coupe d'une source nommée comme
  celle d'une réserve ; un manque compté en entier sous un seul motif ;
  les parts refaites sur le reste après une validation en pénurie. Chacun
  sera corrigé dans sa PR, test rouge d'abord. Aucune migration.
  En ligne le 12 novembre 2026 à 15 h 09 (#18 de ce dépôt).

### Documents (Tranche 4 : la démo guidée inscrite aux registres)

- **Le contrat de la démo guidée est inscrit** (`docs/demo-guided-contract.md`,
  validé par le porteur le 8 novembre 2026, D-096) : sous-tranche 4.0,
  ligne 25 de la roadmap, découpage D1 à D4 après la 3.9. Documents seuls,
  aucun code ; D4 (Cloudflare) attend un accord exprès du porteur.
  En ligne le 12 novembre 2026 à 14 h 42 (#16 de ce dépôt).

### Ajouté (3.9, 2 bis : l'écran d'arbitrage façon plan d'assolement)

- **L'écran d'arbitrage se lit comme un plan d'assolement** (D-078,
  précisions D-083) : quand un niveau de priorité demande un choix, ses
  planches sont rangées par parcelle, puis par jardin ou abri, chacune avec
  la frise de ses cultures sur plusieurs semaines, ce qui y pousse cette
  semaine, son besoin et la part d'eau qu'elle recevrait. Toutes les
  planches sont cochées au départ ; chaque case recalcule aussitôt le bilan
  du niveau (l'eau disponible, le besoin des planches cochées, la part de
  chacune, les planches servies), sans rien enregistrer avant « Valider la
  répartition ». Deux vues : « Planches à choisir » et « Toute la ferme ».
  Le calcul, la décision enregistrée et sa garde ne changent pas. Aucune
  migration.
  En ligne le 12 novembre 2026 à 14 h 13 (#17 de ce dépôt).

### Corrigé (parcours navigateur à l'heure de la ferme ; pluie mesurée : le dernier jour choisi)

- **Le champ « Millimètres » de la pluie mesurée suit le dernier jour
  choisi** (point ouvert 50, D-082) : choisir un jour d'une autre
  semaine, puis un autre jour avant la réponse, laissait cette réponse
  en retard vider le champ et remplacer la semaine affichée. Rare à la
  main ; le lundi, les parcours le voyaient. La réponse d'un choix
  dépassé est maintenant ignorée.
- **Les parcours navigateur ne dépendent plus de l'heure** (point ouvert
  49, D-082) : ils écrivaient leurs dates à l'heure de la machine, UTC
  en intégration continue, une à deux heures de moins qu'à la ferme, et
  P4, P9 et P31 échouaient la nuit après minuit. Ils écrivent
  maintenant à l'heure de la ferme, et une irrigation cherchée dans la
  semaine en cours finit à la minute précédente. Le dimanche soir
  (point ouvert 48) reste à traiter. Aucune migration.
  En ligne le 12 novembre 2026 à 13 h 44 (#15 de ce dépôt).

### Corrigé (3.9, correction 4 : la part du dernier jour)

- **Le dimanche, une part sous la dose minimale est placée, comme un reste
  hors pénurie** (décision 5 de la 3.9, D-052, précisions D-081) : en
  pénurie, un matériel dont le créneau verse à côté — une rampe qui arrose
  aussi la planche voisine — attendait une part plus grande dès que ce que
  ses parts paient tombait sous la dose minimale, même le dernier jour ; sa
  part fondait en attendant, et de l'eau restait dans la réserve. Sur la
  plage du dimanche, la part est maintenant placée telle qu'elle est, si
  petite soit-elle ; en semaine et le samedi, le matériel attend comme
  avant. Sous un arbitrage validé aussi : l'allocation ne reste plus non
  attribuée. Aucune migration. En ligne le 12 novembre 2026 à 13 h 14 (#14
  de ce dépôt).

### Corrigé (3.9, correction 3 : le report sans bascule)

- **Sous la conduite « report », un calcul sans événement reproduit le
  précédent** (décision 4 de la 3.9, D-052, précisions D-080) : chaque
  calcul faisait passer devant les planches que le précédent avait
  reportées, et un second clic sur « Calculer » servait les reportées et
  reportait les premières. Les reportées ne passent maintenant devant qu'au
  calcul qui suit un événement — un arrosage validé ou fait, une pluie
  saisie, un stock corrigé, tout événement qui fait recalculer — ; sans
  événement, le plan garde sa file et ne bascule plus. Le motif d'une
  planche reportée dit « passe en tête après le prochain événement », au
  lieu de « au prochain calcul ». Aucune migration. En ligne le 9 novembre
  2026 à 3 h 23 (#13 de ce dépôt).

### Corrigé (3.9, correction 2 : le budget net du manque sous le minimum, la part visée et la part placée)

- **Le budget d'une réserve sous son minimum retire d'abord le manque**
  (décision 2 de la 3.9, D-052, précisions D-079) : il comptait tous les
  apports d'ici dimanche, quand la garde en retient d'abord ce qu'il faut
  pour remonter la réserve au minimum. Les parts, prises sur ce budget trop
  grand, servaient les premières planches et laissaient les dernières sans
  rien (les tunnels 3 et 4 de la ferme de test, à 0 mm). Elles se répartissent
  maintenant entre toutes les planches ; les règles du placement ne changent
  pas. Un stock au-dessus de son minimum garde le budget d'avant.
- **La ligne de budget montre la part visée et la part placée** de chaque
  niveau de priorité, « — » pour un niveau sans demande : l'écart entre les
  deux se lit, par exemple le trop-plein d'une réserve pleine les jours de
  pluie. Sous le report, une planche reportée compte zéro dans la part visée.
  Un calcul enregistré avant garde sa ligne d'avant. Aucune migration. En
  ligne le 8 novembre 2026 à 22 h 03 (#12 de ce dépôt).

### Corrigé (3.9, correction 1 : l'arbitrage validé en parts réservées)

- **Sous un arbitrage validé, chaque allocation est réservée à sa planche**
  (décision 1 de la 3.9, D-052, précisions D-077) : le moteur prenait les
  allocations pour des cibles sans les réserver, et la dernière planche
  examinée pouvait ne rien recevoir (le tunnel 4 de la ferme de test, à
  0 mm alors que la réserve tenait les allocations). Chaque allocation
  devient une part réservée, sans redistribution entre planches ; une
  planche que l'arbitrage ne nomme pas puise dans l'eau non attribuée ;
  quand une chaîne ne peut pas fournir toutes ses allocations (une limite
  journalière), chacune est réduite dans la même proportion. Le planning le
  dit sous les cartes du résumé : l'eau allouée, sa réduction, et l'eau
  allouée que les planches ne peuvent pas recevoir, qui reste non
  attribuée. Sans arbitrage, rien ne change. Aucune migration. En ligne le
  8 novembre 2026 à 21 h 21 (#11 de ce dépôt).

### Clos (3.8, fonctionnalités à la carte)

- **La 3.8 est close par le porteur** le 8 novembre 2026 à 20 h 21, après sa
  vérification en ligne et un premier lot de retours (#278) ; ses
  modifications éventuelles passeront chacune par une PR. L'écran
  d'arbitrage d'une pénurie présenté comme un plan d'assolement est décidé
  par le porteur le 8 novembre 2026 à 20 h 40 : dans la 3.9, maquette
  d'abord.

### Changé (passage au dépôt public)

- **Le travail passe sur le dépôt public** `module-irrigation-otf-public` (licence PolyForm Shield 1.0.0, historique neuf) ; l'ancien dépôt privé devient une archive. Le déploiement Cloudflare part désormais de ce dépôt. L'économie de minutes D-075 est annulée : contrôles complets sur chaque PR et sur `main`, parcours navigateur jamais sautés. Déploiements de #301, #302 et #303 (PR 2 du lot 3) vérifiés avant la bascule. Dependabot est retiré du dépôt public (PR #9 de ce dépôt).

### Changé (audit ergonomique, lot 3, PR 2 : gestes par ligne, mots simples, accessibilité)

- **Espèces** (Réglages) : les espèces à rattacher passent en tête, avec
  « 3 espèces à rattacher sur 78 » au lieu d'un compte qui prenait « sans
  référence » pour un rattachement, et la phrase « Sans référence : le
  besoin n’est pas calculé, seul votre objectif compte. » ; une recherche
  par nom ; « Rattacher comme Tomate… » propose, d'après le nom, une seule
  culture du jeu commun et attend toujours une confirmation.
- **Réserve du sol** : « Observer » sur chaque jardin ou abri dont la jauge
  est inconnue, qui ouvre son curseur ; les jardins de plein champ au même
  pourcentage, observés le même jour, tiennent en une phrase dépliable
  (« Tous les jardins de plein champ : 50 % du plein, observé hier »).
- **Alertes météo** : sans alerte, trois modèles en un clic, modifiables
  avant l'enregistrement (gel sous 3 °C, forte chaleur au-dessus de 33 °C,
  pluie au-delà de 15 mm, sur 3 jours) ; l'état des notifications de cet
  appareil et « Activer sur cet appareil » sur la page ; la note du gel à
  2 m repliée.
- **Mots simples** : « Besoin en eau par culture » en titre, le détail
  technique (sources, courbes, formule de l'ETM, lissage des stades) dans
  des replis « Pour les experts » ; un seul tableau et un seul formulaire
  pour les K_abri ; dans « Matériel », le nom du réglage séparé des planches
  couvertes et une ligne de sens sous « Chevauchements » et « Cumul
  maximal ».
- **Accessibilité** : « Aller au contenu » en premier arrêt du clavier ;
  toute cible à 44 px au téléphone (champs, listes, segments de
  l'historique, « Saisir la pluie », plis, cases, menus des matériels) ; le contraste de chaque
  texte mesuré sur toutes les pages, deux textes corrigés. Mode sombre et
  lecteur d'écran non vérifiés. Aucun calcul changé, aucune migration.

### Corrigé (« Aujourd'hui » : la légende de la frise)

- La frise de « Votre journée » dessinait en rouge les irrigations « Non
  faites » sans que la légende le dise. La légende nomme désormais chaque
  couleur présente sur la frise du jour, et seulement celles-là, avec le
  statut des cartes ; « Déjà passé » s'y ajoute quand l'heure actuelle est
  sur la frise (contrat, précision T19). Aucun calcul changé, aucune
  migration.

### Changé (audit ergonomique, lot 3, PR 1 : le planning et les arrosages)

- **Planning** : les cartes de tête disent d'abord ce qui demande un geste,
  « À valider », « Faites », « En retard » ; les refusées et les expirées
  passent en détail. « En retard » lit l'irrigation validée telle qu'elle
  est, avec la règle de la page des arrosages.
- **Planches non servies** (l'ancien « Non placé ») rangées par motif, le
  plus gros groupe d'abord ; les planches qu'aucun matériel n'arrose sont
  dites en action au-dessus du pli (« 38 planches n’ont aucun matériel :
  les rattacher », lien vers « Matériel »), jamais en manque d'eau.
  « R13 », « arbitrage » et les autres codes quittent les libellés : ils
  restent dans l'infobulle « Pour les experts » et dans les registres.
- **Arrosages** : le formulaire s'ouvre sans matériel choisi, donc sans
  cadre rouge ; la faisabilité hydraulique se dit en phrase d'action
  (« La pompe ne peut pas alimenter ce matériel en plus des autres : il
  manque 0,26 m³/h. Raccourcissez, décalez ou changez de pompe. »), le
  détail chiffré dessous ; aucun bouton de solution, le moteur n'en
  calcule pas.
- La liste des irrigations : « À traiter » en tête (les « Non faite » puis
  les « En retard », avec « Recalculer le plan » une fois), puis une ligne
  par irrigation rangée par jour (heure, matériel, volume, état), la carte
  entière sous « Voir la fiche ». « Annuler » est rangé dans le menu « … »
  de la ligne, sa confirmation inchangée ; « Démarrer maintenant » et
  « Modifier » restent visibles.
- **« Fait comme prévu »** sur une ligne passée, sur « Arrosages » et sur
  « Aujourd'hui » : une confirmation d'une ligne répète l'heure et le volume
  et dit que l'irrigation ne se corrigera plus ; l'écriture est celle de
  « Tout est fait », rejugée par le serveur. Jamais sur une ligne future ni
  sur une irrigation démarrée.
- Contrat du lot 3 versé dans le dépôt (`docs/audit-ergonomie-lot3-contract.md`,
  D-076). Parcours P31a. Aucune migration, aucun calcul changé.
- Les PR #299 (« Tout est fait », déployée le 8 novembre 2026 à 15 h 56,
  run 42490966130) et #300 (l'économie des minutes, déployée à 16 h 13,
  run 42493646188) sont en ligne, aucune migration ; consigné ici.

### Changé (économie des minutes GitHub Actions)

- La CI ne rejoue plus, après une fusion dans `main`, les trois jobs de
  contrôle déjà verts sur la PR (la protection de `main` exige la PR à jour) :
  seul le déploiement part. Les parcours navigateur (15 min) sautent pour une
  PR qui ne change que des documents (`docs/`, fichiers `.md`). Aucun contrôle
  requis n'est retiré (D-075).

### Ajouté (« Aujourd'hui » en tableau de bord, PR 3 sur 3 : « Tout est fait »)

- **« Tout est fait (n) »** en tête de « Votre journée », pour qui a arrosé
  sans le chrono : il enregistre d'un coup les irrigations planifiées
  passées, « En retard » ou « Non faites », chacune **telle que prévue** (son
  heure de début, sa durée, son matériel, son réglage et sa dose prévus,
  choix du porteur). Jamais une irrigation à venir, pas encore finie, une
  proposition à valider ni une irrigation démarrée au chrono ; rien à
  couvrir, pas de bouton.
- **Rien n'est écrit au premier clic** : une confirmation liste par jour ce
  qui sera enregistré (nombre, heures, planches, durée, m³ ou dose), chaque
  ligne cochée, un jour entier ou une irrigation se décochant ; le bouton dit
  le nombre exact ; « Annuler » ferme sans rien écrire. Elle dit qu'une
  irrigation enregistrée ne se modifie plus (D-006).
- Le serveur rejuge chaque irrigation avant de l'écrire, tout ou rien par
  irrigation ; un refus est dit avec son nom, les autres restent
  enregistrées ; le plan de la semaine se recalcule une fois. L'historique
  dit « Planifiée, faite comme prévu ». Une seule fonction du domaine,
  `lib/domain/done-as-planned.ts`, que le geste « Fait comme prévu » du lot 3
  reprendra.
- Parcours P30 complété. Aucune migration, aucune table nouvelle.
- La PR #298 (les écrans) est déployée le 8 novembre 2026 à 15 h 24 (run
  42488341591), aucune migration ; consigné ici.

### Changé (« Aujourd'hui » en tableau de bord, PR 2 sur 3 : les écrans)

- **La page « Aujourd'hui » devient le tableau de bord** de la maquette
  validée par le porteur : la date en toutes lettres, une phrase qui résume
  le jour et des pastilles qui mènent au bloc ; quatre tuiles pour la
  semaine (objectif, eau reçue, reste à apporter, eau utilisée) ; « Votre
  journée » avec la frise de 5 h à 22 h et des cartes par heure, les jours
  passés chargés repliés en une ligne ; les trois jours de météo dessinés
  sur une échelle commune ; l'eau de la semaine et la réserve du sol par
  jardin ; les cuves qui se remplissent ; l'anneau de la fiabilité.
- **Le menu** : « Aujourd'hui » détaché en tête dans un encart blanc
  « Tableau de bord », les autres pages rangées sous « Arroser »,
  « Équiper » et « Surveiller », Réglages à part. Au téléphone, l'entrée
  « Aujourd'hui » de la barre du bas est un bouton rond vert qui dépasse.
- Parcours P29 mis à jour, parcours P30 nouveau. Aucune migration, aucun
  calcul ne change.
- La PR #297 (le contrat et le domaine) est déployée le 8 novembre 2026 à
  14 h 53 (run 42486074151), aucune migration ; consigné ici.

### Ajouté (« Aujourd'hui » en tableau de bord, PR 1 sur 3 : le contrat et le domaine)

- **Le contrat** `docs/aujourdhui-tableau-de-bord-contract.md` (D-074) :
  la page « Aujourd'hui » devient le tableau de bord du module, sur la
  maquette validée par le porteur le 8 novembre 2026 ; « Tout est fait »
  enregistrera chaque irrigation passée telle que prévue (son choix).
- **Les valeurs à dessiner**, calculées une fois dans `lib/domain/today/` :
  la frise du jour (5 h à 22 h, élargie si besoin) et le repli des retards
  d'un même jour passé au-delà de trois ; les trois jours de météo sur une
  échelle commune, avec ce qui est annoncé chaque jour ; les cuves et les
  prélèvements limités ; la semaine de la ferme et de chaque jardin
  (objectif, eau reçue, reste à apporter, pondérés par la surface, une
  valeur inconnue laissant le total inconnu) ; la réserve du sol par
  jardin et sa planche la plus sèche ; l'état de chaque donnée de
  fiabilité ; la date en toutes lettres, la phrase de résumé et ses
  pastilles.
- Le service de la page lit en plus le tableau de la semaine quand
  « Objectifs et besoins » est cochée, sans relire la météo ni Ouvre ta
  ferme. **L'écran ne change pas encore** (PR 2). Aucune migration, aucun
  calcul ne change.
- La PR #296 (« Besoin par culture ») est déployée le 8 novembre 2026 à
  14 h 03 (run 42482021262), aucune migration ; consigné ici.

### Changé (retours du porteur du 8 novembre 2026 : Besoin par culture)

- **Chaque carte de culture et d'espèce dit qu'elle s'ouvre** : « Voir le
  détail » et une flèche vers le bas, « Replier » une fois ouverte, le fond
  éclairé au survol ; une phrase sous chaque liste dit ce qu'on trouve en
  touchant une carte.
- **Le résumé de chaque culture**, à droite de son nom (sous le nom au
  téléphone) : « Kc de 0,50 à 1,10 · racines jusqu’à 0,60 m · 3 séries de
  la saison ». Les Kc qui comptent aujourd'hui, surcharges comprises ; les
  30 cm proposés sont dits comme tels ; choix du porteur.
- Parcours P20 complété. Aucune migration, aucun calcul ne change.
- La PR #295 (retours planning et matériel) est déployée le
  8 novembre 2026 à 13 h 30 (run 42479629093), aucune migration ;
  consigné ici.

### Changé (retours du porteur du 8 novembre 2026 : planning et matériel)

- **« Non placé » replié par défaut** sur le planning de la semaine : son
  titre garde le nombre de planches (« Non placé (37 planches) ») et une
  flèche vers le bas le déplie, à toutes les largeurs. Une semaine où tout
  est servi garde sa phrase.
- **Les « i » du planning** (« d'où vient ce chiffre ») restent des ronds
  de 24 px au lieu de prendre le dessin des boutons de la section : chaque
  ligne de « Non placé » en est plus courte.
- **« Matériel et placement »** : le plan de la parcelle vient en premier,
  la fiche de la planche choisie juste dessous, puis l'aperçu « Apport
  calculé par heure ».
- Parcours P0, P10, P12 et P26 mis à jour. Aucune migration, aucun calcul
  ne change.
- La PR #293 (audit ergonomique, lot 2, PR 3) est déployée le
  8 novembre 2026 à 13 h 01 (run 42477289518), aucune migration ;
  consigné ici. Le lot 2 est en ligne.

### Ajouté (3.8 quater, audit ergonomique, lot 2, PR 3 sur 3 : les écrans)

- **La page « Aujourd'hui »** (`/irrigation/aujourdhui`, D-073, F1, F31),
  première du menu et page d'arrivée du module quand l'une des huit cases
  utiles est cochée : la ligne du dernier calcul du plan, puis les blocs
  « Gel ou chaleur », « En retard », « À faire aujourd’hui », « Eau
  disponible » et « Fiabilité du calcul », chacun présent seulement si sa
  case est cochée, une phrase calme quand il n'a rien à dire. Les boutons
  existants « Démarrer maintenant » et « Recalculer le plan », et « Ouvrir »
  vers la carte. Toujours la saison du jour (F32). Une icône de soleil.
- **La zone « Fiabilité du calcul »** : cinq lignes au plus, chacune avec
  sa phrase et le bouton qui mène à la carte même (la réserve, le jardin
  du sol, la proposition, F37), « Voir les n autres » et « Voir moins » ;
  son « ? » écrit chaque seuil.
- **La pastille du menu** (F12, F33) : le nombre de lignes de fiabilité
  et de retards, en ambre, sur l'entrée « Aujourd'hui » du menu et de la
  barre du bas ; lue sans requête vers Ouvre ta ferme.
- L'avertissement « pluie réelle incomplète » du tableau des besoins dit
  la même conséquence que la zone (F9, F41). Parcours P29. Douze
  précisions de plus (F31 à F42). Aucune migration, aucun calcul ne change.
- La PR #292 (affichage du calculateur) est déployée le 8 novembre 2026 à
  12 h 30 (run 42475030420), aucune migration ; consigné ici.

### Corrigé (3.8 bis, calculateur d'irrigation)

- **Les unités du calculateur** (l/h, m, %) restent au bord droit de leur
  case, au lieu de flotter au milieu.
- **Plus d'étiquette « calculé » ou « estimé »** tant que le résultat est
  inconnu. Parcours P25 complété.
- Le calculateur est **validé par le porteur** le 8 novembre 2026, sans
  ajout.
- **La PR #291 est déployée** le 8 novembre 2026 à 12 h 01 (run
  42472817833) ; consigné ici.

### Ajouté (3.8 quater, audit ergonomique, lot 2, PR 2 sur 3 : le domaine « Aujourd'hui » et « Fiabilité »)

- **La fonction unique de la zone « Fiabilité du calcul »**
  (`lib/domain/today/reliability.ts`, D-073, F5, F8) : le volume d'une
  réserve de plus de 7 jours, la pluie réelle manquante sur les 7 derniers
  jours, le sol jamais observé, les espèces sans rattachement, le plan de
  plus de 48 heures, chacun avec sa phrase et son geste.
- **Les cinq blocs de la page « Aujourd'hui »** (`today-view.ts`,
  `today-irrigations.ts`) : gel ou chaleur des trois jours, irrigations en
  retard, à faire aujourd'hui, eau disponible, fiabilité ; la pastille du
  menu ; le service `lib/services/today-service.ts` qui rassemble les
  lectures existantes, sans requête nouvelle vers Ouvre ta ferme.
- Rien n'est encore affiché : la page vient avec la PR 3. Huit précisions de
  plus (F23 à F30). Aucune migration, aucun calcul ne change.
- La PR #290 (lot 2, PR 1) est déployée le 8 novembre 2026 à
  11 h 30 (run 42470683962), aucune migration ; consigné ici.
- Le lot 1 (#288) est relu et validé par le porteur le 8 novembre 2026
  (D-072, E4 compris) ; consigné ici.

### Ajouté (3.8 quater, audit ergonomique, lot 2, PR 1 sur 3 : le téléphone)

- **Une barre en bas de l'écran du téléphone** remplace le menu qui
  défilait en haut : quatre pages et « Plus », qui ouvre la liste entière et
  porte la pastille verte quand la page ouverte n'est pas dans la barre ; un
  menu de cinq pages ou moins y tient entier, sans « Plus » (D-073, F6).
- **La saison passe dans la ligne du titre** au téléphone (F7).
- **Le planning se replie au téléphone** : le jour du jour ouvert (ou le
  prochain jour qui a des propositions), les jours écoulés sous « Jours
  écoulés (n) » sauf celui qui porte des irrigations en retard, les autres
  jours sur « Voir les créneaux », les six tuiles de totaux en une ligne qui
  se déplie (F11).
- **Le bandeau « Alertes système non disponibles »**, déjà vu sur
  l'appareil, se replie en un point sur la cloche ; il revient quand l'état
  change, le rappel reste entier dans Réglages, et un stockage illisible le
  laisse déplié (F10).
- **Les « ? », les « i » et « Actualiser » passent à 44 px** au téléphone ;
  les tuiles de totaux de l'historique et de l'aperçu du matériel sur deux
  colonnes.
- Rien ne change à l'ordinateur ni à la tablette. Huit précisions de plus
  (F15 à F22). Parcours navigateur P28 aux deux largeurs. Aucune migration,
  aucun calcul du moteur ne change.
- La PR #289 (contrat du lot 2) est déployée le 8 novembre 2026 à 05 h 02
  (run 42444235434), aucune migration ; consigné ici.

### Documents (3.8 quater, audit ergonomique, lot 2)

- **Contrat du lot 2** (`docs/audit-ergonomie-lot2-contract.md`, D-073) :
  barre du bas du téléphone à quatre entrées et « Plus », page
  « Aujourd'hui » (gel, retards, à faire, eau) et zone « Fiabilité du
  calcul » avec le geste qui corrige chaque donnée périmée. Rien de codé.

### Ajouté (3.8 quater, audit ergonomique, lot 1)

- **Chaque page donne son nom à l'onglet** (« Planning de la semaine ·
  Irrigation »), et une adresse inconnue mène à une **page introuvable en
  français**, avec le menu et un bouton vers la première page cochée
  (D-069, D-072, point 7 de l'audit).
- **Les listes de planches se rangent dans l'ordre naturel** (B9-9 avant
  B9-10, la planche zéro en premier), et **le périmètre d'un objectif se
  cherche et se range par jardin** (point 4).
- **La saison n'est proposée que là où elle change la page** (ni dans
  Alertes météo, ni dans Réglages sans correspondance des espèces), et **la
  commune de la météo ne se change que dans Réglages** ; « Objectifs et
  besoins » y renvoie (point 9).
- **L'historique s'ouvre sur les irrigations réalisées**, avec les onglets
  « Planifiées » et « Toutes » ; l'export suit l'onglet et le dit sur son
  bouton ; « Saisir la pluie » mène au bloc de la pluie mesurée quand elle
  manque (point 11).
- Parcours navigateur P27 aux deux largeurs. Aucune migration, aucun calcul
  du moteur ne change.
- La PR #287 est déployée le 8 novembre 2026 à 03 h 29 (run 42437921213),
  aucune migration ; consigné ici. La PR #288 (lot 1) est déployée le
  8 novembre 2026 à 04 h 29 (run 42441986250), aucune migration ; consigné
  ici.

### Ajouté (3.8 ter, créneaux protégés nommés, PR 5 sur 5)

- **Les créneaux protégés se règlent à l'écran** (D-062, D-071) : dans le
  pli « Réglages du planning », la section « Créneaux protégés » les liste
  (« Lavage · mardi et jeudi · de 21:00 à 23:00 »), les crée, les modifie,
  les supprime avec confirmation et lit le journal de leurs versions ; un
  créneau vaut au prochain calcul, « Recalculer le plan » le prend tout de
  suite.
- **« Planifier » avertit d'un arrosage qui tombe dans un créneau
  protégé**, sans le bloquer : « Vous pouvez l'enregistrer quand même. »
- **Décocher le Planning compte aussi les créneaux protégés** enregistrés
  dans son avertissement ; ils restent, et valent de nouveau quand la case
  est recochée.
- **Les PR #285 et #286 sont déployées** ensemble le 8 novembre 2026 à
  03 h 06 (run 42436216237), aucune migration ; consigné ici.

### Corrigé (3.8 ter, créneaux protégés nommés : le journal)

- **Une suppression refusée n'écrit plus rien au journal des créneaux
  protégés**, même dans la même milliseconde que la suppression précédente
  (S15). Le défaut, de la PR 3, a fait échouer la CI de `main` après la
  fusion de #285, qui se déploie avec ce correctif. Aucun écran ne supprime
  encore de créneau : rien ne change sur le site.

### Ajouté (3.8 ter, créneaux protégés nommés, PR 4 sur 5)

- **Un arrosage validé qui tombe dans un créneau protégé reçoit une
  suggestion** (D-062, D-071) : « Réduire » à la partie qui tient avant le
  créneau, si elle porte la dose minimale, ou « Annuler » ; elle se combine
  aux autres raisons comme dans la 3.7, et « Garder » la fait taire jusqu'à
  ce qu'un calcul en fasse une autre.
- **Une irrigation faite pendant un créneau protégé le dit** sur sa carte de
  l'historique (« Faite pendant le créneau protégé « Lavage » »), d'après
  les créneaux en vigueur à son début ; l'export CSV ne change pas. Aucun
  créneau ne se saisit encore : rien ne change sur le site avant la PR 5.
- **La PR #284 est déployée** le 8 novembre 2026 à 02 h 07 (run
  42431986012), migration 0030 appliquée ; consigné ici.

### Ajouté (3.8 ter, créneaux protégés nommés, PR 3 sur 5)

- **Les créneaux protégés s'enregistrent par exploitation** (D-062, D-071) :
  une migration additive (0030) ajoute la table des créneaux et le journal
  de chaque version, avec son auteur et sa date ; la suppression est
  logique ; la base refuse elle-même un créneau impossible. Le calcul du
  plan relit les créneaux de l'exploitation à chaque fois, et ceux d'une
  autre exploitation n'y comptent jamais. Aucun créneau n'existe au départ
  et l'écran pour les saisir arrive avec la PR 5 : rien ne change encore sur
  le site.
- **La PR #283 est déployée** le 8 novembre 2026 à 01 h 40 (run
  42430142206) ; consigné ici.

### Ajouté (3.8 ter, créneaux protégés nommés, PR 2 sur 5)

- **Le planning évite les créneaux protégés** (D-062, D-071) : aucun
  créneau proposé, de quelque matériel, n'y commence, ne s'y poursuit ni ne
  s'y termine, même pour une planche prioritaire, même en pénurie ; le
  créneau se place après lui ou s'arrête avant, et sa justification nomme le
  créneau évité. Une planche qui ne tient nulle part se lit « non placé »,
  motif « créneau protégé : Lavage des légumes ». Sans créneau, le plan est
  celui d'avant. Rien ne change encore sur le site : les créneaux ne se
  saisissent pas encore.
- **La PR #282 est déployée** le 8 novembre 2026 à 01 h 17 (run
  42428151432) ; consigné ici.

### Ajouté (3.8 ter, créneaux protégés nommés, PR 1 sur 5)

- **Le module de domaine des créneaux protégés** (D-062, D-071) : la
  vérification d'un créneau saisi (un nom, un jour au moins, deux heures
  différentes à la minute), ses instants chaque semaine aux heures de la
  ferme, passage de minuit et changement d'heure compris, l'union des
  créneaux qui se chevauchent ou se touchent, et le découpage d'une plage
  horaire autour d'eux. Rien n'est encore branché : le plan, la base et
  l'écran ne changent pas.

### Ajouté (3.8 bis, calculateur d'irrigation)

- **Une onzième case, « Calculateur d'irrigation »** (D-061, D-070) : elle
  coche aussi Matériel et placement et arrive décochée sur une ferme qui
  avait déjà fait son choix (le bandeau de Réglages l'annonce).
- **« Calculer depuis le matériel »** dans le formulaire d'un réglage :
  goutte-à-goutte par planche ou par vanne, aspersion en pluviométrie
  moyenne ou en profil en cône. Le résultat montre les millimètres par heure
  reçus, l'eau pompée, les avertissements et, sur demande, le calcul pas à
  pas ; rien n'est enregistré avant « Ajouter le réglage » ou
  « Enregistrer ».
- **Quatre exemples de fiches techniques** (NaanDanJain 427 et Hadar 7110,
  AmnonDrip, Netafim SuperNet) avec leur source et leur date de lecture, et
  la correction du débit par la pression.
- **L'étiquette de chaque réglage** : « calculé », « estimé », « mesuré »
  (case du pluviomètre) ou « saisi ». Une valeur retouchée à la main
  redevient « saisie ». Elle est gardée dans une table à part (migration
  additive 0029) ; le moteur ne change pas.
- Parcours navigateur P25.
- **La PR #280 est déployée** le 7 novembre 2026 à 23 h 57 (run
  42422143822) ; consigné ici.
- **La PR #281 est déployée** le 8 novembre 2026 à 00 h 24 (run
  42424125065, migration 0029 appliquée) ; consigné ici.

### Documents (audit ergonomique, 3.8 quater)

- **Les quatorze améliorations de l'audit du 7 novembre 2026 sont inscrites
  dans la roadmap** comme décidées (D-069), sous-tranche 3.8 quater, après la
  3.8 ter et avant la 3.9, en trois lots. Aucun code ne change.
- **La PR #279 est déployée** le 7 novembre 2026 à 23 h 34 (run 42420295533) ;
  consigné ici.

### Changé (refonte ergonomique, deuxième passe : R4)

- **Le module prend l'allure d'Ouvre ta ferme** (7 novembre 2026, D-068),
  d'après la maquette validée par le porteur : à l'ordinateur, une barre du
  haut blanche avec la pastille verte à goutte et un menu en colonne collée
  au bord gauche ; au téléphone, la barre gris foncé d'OTF avec le nom, la
  cloche des notifications et l'initiale.
- **Le titre de chaque page** passe à la taille d'OTF, avec son « ? » au
  trait ; l'état des données d'OTF tient en une ligne sous le titre.
- **Le plan** perd son bandeau vert foncé : chaque parcelle est un bloc
  blanc simple, l'étiquette Jardin ou Abri une pastille douce, et la
  planche choisie montre ses mesures en tuiles vert pâle.
- **Les étiquettes** s'écrivent normalement au lieu de petites majuscules
  grises, sur toutes les pages.
- **Moins de cadres dans les cadres** : un bloc blanc ne contient plus de
  bloc encadré ; les sous-parties se lisent à leur fond. L'eau du jour
  passe en tuile vert pâle. Aucun calcul, aucune page, aucun texte de
  contenu ne change.
- **La PR #278 est déployée** le 7 novembre 2026 à 22 h 28 (run
  42415089479, migration 0028 appliquée) ; consigné ici.

### Changé (3.8, PR 7 : premier lot de retours de visite)

- **L'ordre du menu** suit l'usage, du geste de chaque jour à l'installation
  (7 novembre 2026, P36).
- **« Reposer » le matériel stocké** se fait depuis sa carte, dans Matériel
  et placement, et plus depuis les arrosages (P37).
- **L'inventaire du matériel est compact**, sur deux colonnes en grand
  écran (P39) ; **le curseur de la réserve du sol** n'a plus que ses quatre
  crans, sec 25 %, frais 50 %, humide 75 %, détrempé 100 % (P40).
- **Les marges de gel d'Alertes cultures se règlent** par la ferme, 3 °C
  pour une culture sensible et 2 °C pour une rustique par défaut, de 0 à
  5 °C (P44, migration additive 0028) ; **« Alertes cultures envoyées » est
  replié** au chargement (P45).
- **La semaine du planning est un tableau** à partir de 1 360 px : les jours
  en colonnes, une ligne par matériel, chaque créneau compact qui s'ouvre
  par-dessus (P46). Sur téléphone, rien ne change.

### Ajouté (3.8, PR 7 : premier lot de retours de visite)

- **Le « ? » des groupes de jardins alignés**, avec un schéma, et **celui du
  K_abri** (P38, P42).
- **Les dessins des espèces d'Ouvre ta ferme** à côté des cultures de
  « Besoin par culture » et des espèces des réglages, lus chez Ouvre ta
  ferme par la route `/irrigation/especes.svg` (P41).
- **Alertes météo explique la marge** : prévision à 2 m, 2 à 3 °C de moins
  au ras du sol, aucune marge ajoutée au seuil, renvoi au gel par culture
  (P43).
- **La PR #277 est déployée** le 7 novembre 2026 à 20 h 34 (run
  42405904652) ; consigné ici.

### Ajouté (registres : deuxième passe de la refonte ergonomique)

- **La deuxième passe de la refonte inscrite à la feuille de route**
  (7 novembre 2026, D-068) : à sa relecture, le porteur trouvait la refonte
  lisible mais trop proche d'avant. Sur une maquette validée par lui, le
  plan perd son bandeau vert foncé, les cadres s'allègent, les étiquettes
  s'écrivent normalement, le titre prend la taille d'OTF et le téléphone
  reçoit la barre gris foncé d'OTF. Code juste après la 3.8 ; rien n'est
  codé.
- **La PR #276 est déployée** le 7 novembre 2026 à 18 h 20 (run
  42394736692) ; consigné ici.

### Ajouté (3.8, PR 6 : d'où vient ce chiffre)

- **La bulle « d'où vient ce chiffre »** (7 novembre 2026, D-067) : sur les
  chiffres principaux des pages, un « i » dit le calcul avec les valeurs de
  la ferme (« Objectif 20 mm − (arrosé 5 mm + pluie 3 mm) = 12 mm à apporter
  cette semaine »).
- **La PR #275 est déployée** le 7 novembre 2026 à 17 h 50 (run
  42392529016) ; consigné ici.

### Ajouté (3.8, PR 5 : le « ? » de chaque page)

- **Le « ? » de chaque page** (7 novembre 2026, D-067) : à quoi sert la page,
  comment la lire, par où commencer.
- **Les notifications ouvrent la page** de la fonctionnalité qui les envoie.
- **La PR #274 est déployée** le 7 novembre 2026 à 17 h 27 (run
  42390377633), Worker de notification compris ; consigné ici.

### Changé (3.8, PR 4 : les traitements et les notifications suivent le choix)

- **Une case décochée n'est plus prise en compte** (7 novembre 2026, D-067) :
  les traitements du matin (relevé météo, ETM, état du sol, plan et
  notification du matin, séchage avant récolte) et les alertes ne visent que
  les fermes qui ont coché leur case.
- **Sans Ressources et pompes**, le planning fait ce qu'il fait pour une
  ferme sans pompe, et une irrigation saisie n'est plus bloquée par la
  pompe ; **sans Arrosages**, les alarmes à venir du téléphone sont retirées.
- **Changer ses cases** recalcule le plan de la semaine aussitôt.
- **La PR #273 est déployée** le 7 novembre 2026 à 17 h 00 (run
  42388264208) ; consigné ici.

### Ajouté (3.8, PR 3 : le choix des fonctionnalités à l'écran)

- **Choisir ses fonctionnalités** (7 novembre 2026, D-067,
  `docs/feature-selection-contract.md`) : à la première ouverture, sur la
  page Bienvenue ; ensuite dans Réglages, une case d'un geste. Cocher une
  case coche ce dont elle a besoin, après l'avoir nommé ; décocher une case
  qui a des données avertit de ce qui reste enregistré.
- **Une case décochée** n'est plus affichée : sa page, son entrée du menu et
  ses blocs sur les autres pages disparaissent ; ses données restent, et
  reviennent quand on la recoche.
- **Les fermes d'avant la 3.8** gardent tout coché, avec un bandeau qui
  invite à choisir.
- **La PR #272 est déployée** le 7 novembre 2026 à 16 h 30 (run
  42385826439) ; consigné ici.

### Changé (3.8, PR 2 : une page par fonctionnalité)

- **Une page par fonctionnalité** (7 novembre 2026, D-067,
  `docs/feature-selection-contract.md`, section 5) : Matériel et placement,
  Arrosages, Objectifs et besoins, Planning de la semaine, Ressources et
  pompes, Réserve du sol, Besoin par culture, Alertes météo, Alertes cultures,
  Historique et cumuls, Réglages. Menu de la charte à gauche sur ordinateur,
  bande de pages en bas sur téléphone ; saison et parcelle gardées d'une page
  à l'autre ; chaque page ne charge que ses données.
- **Les anciennes adresses** (`/irrigation#…`, celles des notifications déjà
  reçues) mènent à la page qui porte le bloc, avec la même semaine.
- **La PR #271 est déployée** le 7 novembre 2026 à 16 h 05 (run
  42383665657), migration 0027 appliquée ; consigné ici.

### Ajouté (3.8, PR 1 : la liste des fonctionnalités et l'enregistrement du choix)

- **Les dix cases et leurs règles** (7 novembre 2026, D-067,
  `docs/feature-selection-contract.md`) : les dépendances, cocher entraîne le
  nécessaire, une case nécessaire ou la dernière ne se décoche pas, la
  première ouverture, la ferme d'avant la 3.8 toute cochée avec le bandeau,
  la case nouvelle annoncée, le texte des avertissements, les adresses des
  pages. Sans effet visible : rien ne lit encore le choix.
- **Le choix s'enregistre** par une migration additive
  (`drizzle/0027_feature_selections.sql`), une ligne par ferme.
- **La PR #270 est déployée** le 7 novembre 2026 à 15 h 36 (run
  42381207173) ; consigné ici.

### Ajouté (contrat de la 3.8)

- **Le contrat des fonctionnalités à la carte** (7 novembre 2026, D-067,
  `docs/feature-selection-contract.md`) : un seul mode, dix cases à cocher
  pour toute la ferme, une page par case, l'aide contextuelle ; douze
  réponses du porteur, vingt et une précisions tranchées par la
  recommandation, sept PR prévues.
- **La PR #269 est déployée** le 7 novembre 2026 à 14 h 57 (run
  42378028989) ; consigné ici.

### Corrigé (eau : le champ « Millimètres » de la pluie mesurée)

- **Le champ montre la mesure déjà saisie du jour choisi** (7 novembre 2026,
  choix du porteur) : « 0 » compris, vide sans mesure ; il suit le changement
  de date, l'enregistrement et le retrait de la mesure.
- **La PR #268 est déployée** le 7 novembre 2026 à 14 h 14 (run
  42375107865) ; consigné ici.

### Corrigé (planning : les cartes « Annulée » et les pastilles pâles)

- **Les cartes « Annulée » se rangent avec les refusées** (7 novembre 2026,
  choix du porteur) : trait gauche gris, texte atténué ; les pastilles
  Expirée, Refusée, Remplacée et Annulée, du planning comme des arrosages
  enregistrés, passent en gris moyen bordé, lisibles sur la carte blanche.
- **La PR #267 est déployée** le 7 novembre 2026 à 13 h 42 (run
  42372809720) ; consigné ici.

### Corrigé (refonte ergonomique : l'icône de la page)

- **Plus d'icône de page demandée en vain** (7 novembre 2026) : depuis le
  troisième temps de la refonte, le composant des icônes portait un nom que
  le cadre lit comme l'image de l'onglet ; chaque page la demandait et
  recevait une erreur 404. Renommé ; un test interdit ces noms, et le
  parcours P0 vérifie désormais que les icônes et le manifeste déclarés par
  la page répondent.
- **La PR #266 est déployée** le 7 novembre 2026 à 13 h 03 (run
  42369666507) ; consigné ici.

### Ajouté (5 quinquies, alertes météo par culture : la recette réelle)

- **La recette réelle des alertes météo par culture** (6 et 7 novembre
  2026, `docs/recette-5-quinquies.md`) : ses 24 légumes rattachés au jeu
  commun sur les réponses du porteur, les seuils justes à la main, la vraie
  alerte de gel du dimanche 8 novembre reçue sur son téléphone verrouillé, à
  l'heure et avec le son, et la toucher ouvre le module. Trois défauts
  trouvés, corrigés et constatés ; jugement au porteur.
- **Les PR #264 et #265 sont déployées** le 7 novembre 2026 à 03 h 05 (run
  42326030102) et à 12 h 31 (run 42367368734) ; consigné ici.

### Ajouté (registres : banc commun avec Tlaloc et idées sans engagement)

- **Le banc commun de saisons rejouées avec Tlaloc inscrit à la feuille de
  route** (7 novembre 2026, D-065, section 6 ter) : après la 3.9, en
  recherche, un contrat d'abord et aucun code sans l'accord du porteur. Quatre
  idées rangées sans engagement : archivage des prévisions J+1, formule du
  tensiomètre pour C2, heures de silence des notifications, ET0 horaire.
  Rien n'est codé.
- **Partage des rôles avec Tlaloc** (7 novembre 2026, D-066, section 6
  quater) : Tlaloc prend l'automatisation (C1 à C3 confiés, recherches
  conservées) ; chantier de fusion des deux moteurs avant la Tranche 4, qui
  absorbe le banc commun ; fonctionnalités cochées à la connexion, intention
  rattachée à la 3.8. Rien n'est codé ni cadré.

### Modifié (refonte ergonomique, troisième temps : couleurs d'état, bleu eau et icônes)

- **La charte du module appliquée, troisième temps** (6 novembre 2026, R3
  de la refonte ergonomique) : les messages d'attention, d'erreur, de
  réussite et d'information aux couleurs de la charte ; un seul bleu, celui
  de l'eau ; la coche des données protégées et le « + » des boutons d'ajout
  dessinés au trait. Le plan garde ses couleurs. Habillage seulement.

### Modifié (refonte ergonomique, deuxième temps : boutons, onglets, tableaux et tuiles)

- **La charte du module appliquée, deuxième temps** (6 novembre 2026, R2 de
  la refonte ergonomique) : quatre sortes de boutons (principal vert,
  secondaire au contour vert, outil au contour anthracite, destructif
  rouge), les boutons bleus devenus verts ; l'onglet choisi souligné d'un
  trait vert ; les tableaux à lignes alternées, chiffres alignés ; les tuiles
  de totaux vert pâle, celles de la pluie en bleu eau. Habillage seulement.

### Ajouté (contrat : pilotage des électrovannes)

- **Le contrat du pilotage des électrovannes** (7 novembre 2026, D-064,
  `docs/valve-control-contract.md`) : interface commune, quinze règles de
  sécurité testables, simulateur de pannes, vingt-quatre cas chiffrés. Rien
  n'est codé, acheté ni exécuté sur la ferme.

### Ajouté (registres : connexions matériel)

- **Trois fonctions inscrites à la feuille de route** (7 novembre 2026,
  D-063) : la connexion à une station météo locale, la connexion à des
  tensiomètres et le pilotage d'électrovannes, après la 3.9. Elles sont à
  l'état « recherche en cours » : rien n'est décidé ni codé, et le pilotage
  ne s'exécute pas sur la ferme réelle.

### Modifié (refonte ergonomique, premier temps : jetons, polices, fond et blocs)

- **La charte du module appliquée, premier temps** (6 novembre 2026, R1 de
  la refonte ergonomique) : les polices de la charte (Bricolage Grotesque
  pour les titres, DM Sans pour les boutons et les sous-titres, Open Sans
  pour le texte), servies par le module lui-même avec leur licence ; le texte
  courant à 13 px ; un fond de page gris très clair, les grandes sections
  blanches posées par une ombre légère ; les gris et les verts ramenés à ceux
  de la charte ; un seul rayon, deux ombres ; un anneau de focus vert.
  Habillage seulement : rien ne change dans les calculs ni dans les textes.

### Corrigé (notifications : la réception sur le téléphone)

- **Les notifications arrivent sur un téléphone en veille, et les toucher
  ouvre le module** (6 novembre 2026) : une alerte de gel envoyée à 00 h 02
  n'est apparue qu'à 00 h 09, au réveil du téléphone, et la toucher fermait
  la notification sans rien ouvrir. Chaque notification part désormais en
  priorité haute, et le toucher amène le module au premier plan avant
  d'ouvrir la page annoncée. Vaut pour toutes les notifications du module,
  fins d'irrigation comprises. Trouvé à la recette réelle de la 5 quinquies.

### Corrigé (5 quinquies, alertes météo par culture : l'envoi)

- **Les alertes par culture partent vraiment** (6 novembre 2026) : une
  alerte de gel qui nommait plusieurs cultures, une aspersion à
  reconsidérer, des séchages groupés étaient refusés par le service d'envoi
  et enregistrés « Échec du service de notification ». Le texte tient
  désormais dans 160 caractères et l'étiquette ne porte plus que des
  caractères admis. Trouvé à la recette réelle.

### Ajouté (contrat des créneaux protégés nommés)

- **Le contrat des créneaux protégés nommés** (6 novembre 2026,
  `docs/protected-slots-contract.md`, D-062) : plages horaires nommées,
  chaque semaine par jours, pour tout le matériel, interdites sans exception,
  suggestions sur les arrosages déjà validés, dix-sept cas chiffrés. Validé
  par le porteur ; rien de codé, aucun contrôle de code rejoué.

### Ajouté (contrat du calculateur d'irrigation)

- **Le contrat du calculateur d'irrigation** (6 novembre 2026,
  `docs/irrigation-calculator-contract.md`, D-061) : formules du
  goutte-à-goutte et de l'aspersion, correction de pression, étiquettes de
  provenance, quatre exemples sourcés, cas chiffrés de la preuve de fin.
  Validé par le porteur ; rien de codé, aucun contrôle de code rejoué.

### Corrigé (5 ter, réserve du sol : la recette réelle)

- **« Maintenant » accepté pour une observation du sol** (6 novembre 2026)
  quand l'horloge de l'appareil avance de quelques secondes sur celle du
  serveur : jusqu'à deux minutes d'avance, l'observation prend l'heure du
  serveur ; au-delà, elle reste refusée comme future. Trouvé à la recette
  réelle.
- **La recette réelle de la 5 ter et de la pastille « eau arrosée en
  trop »** (6 novembre 2026, `docs/recette-5-ter.md`) : le sol de la
  Clémentière et une observation de 50 % enregistrés sur les réponses du
  porteur, cinq planches justes à la main, affichage sans débordement à
  390 px ; jugement au porteur.
- **La PR #254 est déployée** le 6 novembre 2026 à 22 h 04 (run
  42291571299) ; consigné ici.

### Ajouté (5 quinquies, alertes météo par culture : l'écran)

- **L'encart « Alertes cultures »** (6 novembre 2026, PR 3 de la
  5 quinquies), sous les alertes météo : activer chaque alerte, l'horizon du
  gel, le curseur de microclimat de −5 à +5 °C et les seuils des
  aspersions ; les seuils de gel des cultures présentes ou à venir, leur
  rattachement au jeu commun et leur correction par la ferme ; les cultures
  sans seuil ; les délais d'arrêt d'arrosage avant récolte ; les prochaines
  échéances si la prévision se confirme ; l'historique des alertes avec
  leurs valeurs. Information seulement.

### Ajouté (5 quinquies, alertes météo par culture : la persistance et l'envoi)

- **Les alertes par culture envoyées** (6 novembre 2026, PR 2 de la
  5 quinquies) : après chaque prévision lue, une notification par jour de
  gel qui nomme les cultures présentes concernées, et une par jour où une
  aspersion de jour sous abri serait à reconsidérer ; chaque matin, une pour
  les séries dont il est temps d'arrêter l'arrosage avant la récolte.
  Chaque alerte part une seule fois et reste dans l'histoire avec ses
  valeurs. Le réglage à l'écran viendra ensuite.
- **L'énergie solaire prévue du jour** est conservée avec les températures.

### Ajouté (5 quinquies, alertes météo par culture : le domaine)

- **Les règles des alertes par culture** (6 novembre 2026, PR 1 de la
  5 quinquies), sans écran ni envoi : le seuil de gel de chaque espèce ou
  série, sa marge et le curseur de microclimat, la présence d'une culture au
  jour visé ; l'arrêt d'arrosage avant récolte ; les aspersions de jour sous
  abri à reconsidérer par temps frais ou couvert ; les réglages et les
  textes des notifications.

### Ajouté (pastille « eau arrosée en trop »)

- **L'eau arrosée en trop** (6 novembre 2026) : en tête du bloc « Réserve du
  sol », l'eau d'irrigation des sept derniers jours que le sol n'a pas pu
  retenir, perdue sous les racines, en tout et planche par planche, en mm et
  en m³. Une planche dont la jauge était inconnue un jour d'arrosage est dite
  à part. Information seulement.

### Ajouté (5 ter, réserve du sol : l'état du jour et la dose au-delà du sol, PR 3d)

- **La dose au-delà de ce que le sol retient** (6 novembre 2026, PR 3d de la
  5 ter) : sous une proposition du planning, chaque planche dont la dose
  dépasse ce que le sol peut encore retenir le dit, avec les mm perdus en
  drainage. Information seulement : la dose du plan ne change pas.
- **L'état du jour de la jauge enregistré chaque matin**, après la météo et
  l'ETM, pour les sept jours d'avant de chaque planche.

### Ajouté (5 ter, réserve du sol : les profils racinaires, PR 3c)

- **Les profils racinaires** (6 novembre 2026, PR 3c de la 5 ter) : dans la
  page « Coefficients culturaux », la carte de chaque culture montre sa part
  utilisable p et la profondeur de ses racines à chaque stade, fixe ou qui
  augmente, avec leur source ; la ferme enregistre son propre profil à partir
  d'un jour, le jeu commun restant rappelé à côté, et peut le reprendre.

### Ajouté (5 ter, réserve du sol : la jauge par jardin, PR 3b)

- **La jauge de la réserve du sol** (6 novembre 2026, PR 3b de la 5 ter) :
  dans le bloc « Réserve du sol », par parcelle, son curseur, qui règle ses
  jardins de plein champ ; par jardin ou abri, le % du plein de maintenant,
  la planche la plus basse, le prévu jour par jour jusqu'à dimanche et son
  propre curseur, de 0 à 100 % avec ses quatre repères, maintenant ou plus
  tôt dans la journée ou la veille ; par planche, son état en mm sur sa
  capacité, son seuil, le jour du seuil ou les jours avant, la dose
  conseillée ou « arrêt avant récolte », la réserve épuisée, le drainage du
  jour, les cultures et les mentions ; sans culture, son état de surface,
  qui se déclare à partir d'un jour. Une jauge inconnue dit le jour et la
  donnée qui manquent. Information seulement : rien ne change un besoin, un
  plan ni une dose.

### Ajouté (5 ter, réserve du sol : les réglages du sol, PR 3a)

- **Les réglages du sol** (6 novembre 2026, PR 3a de la 5 ter) : dans la
  section « Planning de la semaine », un bloc « Réserve du sol » et son pli
  « Réglages du sol ». Par parcelle, la RFU du laboratoire en mm/m, la part
  de cailloux et la RFU du sol calculée pendant la saisie (62 mm/m et 18 % :
  51 mm/m), la part de référence, TEW, REW, Ze, la profondeur de sol, la
  provenance et la source ; par jardin ou abri, une valeur propre ; pour
  l'exploitation, le seuil d'arrosage (selon la culture, ou de 20 à 80 % du
  plein), les coefficients des états de surface et la part de pluie sous
  paillage plastique. Chaque enregistrement vaut à partir d'un jour et reste
  dans l'histoire. La jauge viendra ensuite.

### Ajouté (5 ter, réserve du sol : la persistance)

- **La réserve du sol en base** (6 novembre 2026, PR 2 de la 5 ter,
  migration 0025) : le sol de chaque parcelle et la valeur propre d'un
  jardin ou d'un abri, les profils racinaires (jeu commun de trente et une
  cultures, révisions de la ferme), les états de surface des planches, les
  réglages de l'exploitation, les observations du curseur et l'état du jour.
  Chaque saisie est conservée, jamais modifiée. Rien ne s'affiche encore.

### Ajouté (5 ter, réserve du sol : le domaine)

- **La jauge de la réserve du sol, calculée** (6 novembre 2026, PR 1 de la
  5 ter, sur le mandat du porteur, D-060) : la RFU du sol corrigée des
  cailloux, la profondeur racinaire par stade et la part p, le seuil selon
  la culture ou un seuil réglé par l'exploitation en % du plein (D-059), la
  jauge jour par jour d'une planche cultivée et d'une planche sans culture
  (sol nu en deux compartiments, bâches, paillage, engrais vert, enherbée),
  l'observation au curseur, l'inconnue et son redémarrage, les jours avant
  le seuil, la dose conseillée, le drainage et la moyenne du jardin. Rien
  ne s'affiche encore ; la jauge reste une information, hors besoin,
  planning et priorités.

### Ajouté (5 quater, besoin en eau par culture et par stade : la recette réelle)

- **La recette réelle de la 5 quater** (6 novembre 2026,
  `docs/recette-5-quater.md`), en lecture seule sur la ferme du porteur :
  stades, Kc et ETM de quatre séries justes à la main, affichage sans
  débordement à 390 px, puis, sur son accord, quatre gestes d'écriture
  éprouvés et défaits (paillage, options, durées, adoption). Les réponses du
  porteur aux trois choix de la PR 3e sont consignées dans le contrat.
- **La PR #243 est déployée** le 6 novembre 2026 à 12 h 48 (run
  42211436687) ; consigné ici.

### Ajouté (5 quater, besoin en eau par culture et par stade : l'écran, PR 3e)

- **Les durées propres à la ferme** (6 novembre 2026, PR 3e) : sur la page
  « Coefficients culturaux », « Régler les durées de la ferme » règle, pour
  une culture du jeu commun, les délais de levée, le début des stades en
  jours, les phases et l'abattement de la FAO, ou les jours d'un
  calendrier ; la valeur commune reste rappelée sous chaque champ, et
  « Revenir aux durées communes » rétablit le jeu commun. Les Kc ne
  changent pas ici.
- **La fiche de la série** : dans la vue « Par série », la carte d'une
  série montre, sur chacune de ses planches, le stade, le Kc et l'ETM du
  jour de ses cultures et la proposition de la planche face à son
  objectif ; un stade s'y déclare pour toute la série.
- **Les PR #241 et #242 sont déployées** le 6 novembre 2026 à 12 h 20
  (run 42207955953) ; consigné ici.

### Ajouté (5 quater, besoin en eau par culture et par stade : l'écran, PR 3c)

- **Les surcharges de Kc** (6 novembre 2026, PR 3c) : sur la page
  « Coefficients culturaux », chaque culture de référence montre la valeur
  de la ferme à côté de celle de la source, stade par stade (ou ses trois Kc
  pour la FAO), avec l'histoire des surcharges ; « Surcharger un Kc » ajoute
  une révision datée, ou revient à la valeur de la source. Rien n'est
  effacé.
- **Les réglages du calcul** : les options (lissage des passages de stade,
  ombrage) avec une phrase qui dit ce que chacune fait ; le K_abri de chaque
  jardin sous abri, 0,80 par défaut, réglable de 0,60 à 1 à partir d'un
  jour ; le paillage plastique des planches de la saison ; les filets
  d'ombrage, posés et retirés avec leurs dates. Aucune migration. Parcours
  navigateur P16 aux deux largeurs.
- **La correspondance des 78 espèces de la ferme du porteur est saisie** le
  6 novembre 2026 sur son « vas-y », selon sa table relue le jour même.
- **La PR #239 est fusionnée et déployée** le 6 novembre 2026 (`0946a61`,
  déploiement terminé à 10 h 49, run 42194501098, migration 0024 appliquée) ;
  consignée ici.

### Ajouté (5 quater, besoin en eau par culture et par stade : l'écran, PR 3d)

- **L'ETM enregistrée chaque matin** (6 novembre 2026, PR 3d) : après la
  météo et le planning, l'ETM de chaque planche est recalculée et
  enregistrée pour aujourd'hui et les sept jours d'avant, avec ce qui l'a
  produite ; la réanalyse remplace la prévision quand elle arrive. Les jours
  à venir ne s'enregistrent pas. Un échec d'une ferme est compté à part.
- **L'avertissement de l'aspersion en début de cycle** dans la fiche de la
  planche : « besoin probablement sous-estimé » quand une aspersion est
  posée sur la planche, qu'une culture est au premier stade d'une table du
  CRIIAM et que deux irrigations sont à trois jours ou moins. Le Kc ne
  change pas.
- **Corrigé : la bulle d'aide de la faisabilité ne se referme plus
  d'elle-même au téléphone.** Ouverte d'un clic ou d'un toucher, elle reste
  ouverte jusqu'à « Fermer » ou Échap ; le survol seul l'ouvre et la ferme
  comme avant.
- **La PR #241 est fusionnée** le 6 novembre 2026 (`995b1fb`) ; consignée ici.

### Ajouté (contrat des alertes météo par culture, 5 quinquies)

- **Le contrat des alertes météo par culture** (6 novembre 2026,
  `docs/weather-crop-alerts-contract.md`, D-058) : gel selon l'espèce avec
  marge et curseur de microclimat, arrêt d'arrosage avant récolte, aspersions
  de jour sous abri à reconsidérer. Rien de codé. Placement des idées Tlaloc
  inscrit dans la roadmap (D-059).

### Ajouté (5 quater, besoin en eau par culture et par stade : l'écran, PR 3b)

- **La fiche de la planche montre le besoin de la culture** (6 novembre 2026,
  PR 3b) : sous le plan, pour chaque culture de la planche choisie, le stade
  du jour, observé ou calculé, et la date du prochain changement, le Kc,
  l'ETM et ce qui les a produits ; pour la semaine, l'objectif proposé face
  à l'objectif applicable, leur écart, les jours et les cultures qui
  manquent. « Déclarer un stade », pour la planche ou toute la série, le
  jour où il est atteint. « Adopter la proposition » : recalculée par le
  serveur, pour une semaine qui n'est pas finie, elle devient l'objectif de
  la planche par une révision ordinaire qui garde son origine (migration
  additive `0024_adopted_goal_origin`), et le plan se recalcule.
- **« Objectif proposé » sous l'objectif de chaque planche** dans « Besoins
  d'irrigation », place choisie par le porteur : une information, que ni le
  besoin ni le planning ne lisent.
- **Des carottes de démonstration en place le jour même** sur V01, pour le
  parcours navigateur P15 aux deux largeurs.
- **La PR #237 est fusionnée et déployée** le 6 novembre 2026 (`030e628`,
  déploiement terminé à 09 h 56, run 42190102920) ; consignée ici.

### Ajouté (5 quater, besoin en eau par culture et par stade : l'écran, PR 3a)

- **La page « Coefficients culturaux »** (6 novembre 2026, PR 3a) : les
  tables des 32 cultures de référence de la ferme, telles qu'elle les lit
  (source, Kc stade par stade, débuts de stade par saison, durées de la
  FAO, calendriers, délais de levée, source et date du relevé), la
  correspondance des espèces de la saison, par espèce avec une exception
  possible par série et l'analogie dite, et la liste des espèces « sans
  référence Kc », qui gardent leur objectif saisi. Rien n'est deviné ni
  pré-rempli. Parcours navigateur P14 aux deux largeurs.
- **La 5 bis, alertes météo, est close** : recette réelle sur la ferme
  validée par le porteur le 6 novembre 2026.
- **La PR #236 est fusionnée et déployée** le 6 novembre 2026 (`0bb0fe1`,
  déploiement terminé à 01 h 24, run 42135652593, migration 0023 appliquée) ;
  consignée ici.

### Ajouté (5 quater, besoin en eau par culture et par stade : la persistance)

- **La base garde le besoin par culture et par stade** (6 novembre 2026,
  PR 2, migration additive `0023_crop_water_need`) : le jeu commun de
  32 cultures de référence (dix-neuf du CRIIAM Sud, treize de la FAO-56),
  avec leurs Kc, leurs dates par défaut, leurs jeux de saison, leurs délais
  de levée et leurs calendriers, l'adresse de la source et la date du relevé ;
  la version d'une ferme d'une culture commune, sans en changer les Kc, ou sa
  propre culture ; les surcharges de Kc, les stades déclarés et les K_abri,
  datés, que la base refuse de modifier ou d'effacer ; la correspondance des
  espèces par espèce et par série ; le paillage, les filets d'ombrage et les
  options ; l'ETM du jour par planche avec ce qui l'a produite, sans jamais
  écraser la dernière valeur valide par un jour bloqué. Rien n'est encore à
  l'écran ; aucune donnée de la ferme n'est écrite.
- **La PR #235 est fusionnée et déployée** le 6 novembre 2026 (`01227cd`,
  déploiement terminé à 00 h 41, run 42129119461) ; consignée ici.

### Ajouté (5 quater, besoin en eau par culture et par stade : le domaine)

- **Le calcul du besoin de chaque culture à son stade** (5 novembre 2026,
  PR 1, #235, D-054, D-057) : le stade du jour, calculé depuis la semaine
  d'implantation (escalier du CRIIAM, trapèze de la FAO, calendrier des
  cultures pluriannuelles, délais de levée, dates à rebours depuis la
  récolte, mi-récolte calée sur Ouvre ta ferme) ou déclaré par le maraîcher,
  qui recale alors la suite du calendrier ; le Kc avec ses surcharges datées
  et le coefficient d'abattement de la FAO ; l'ETM du jour, ET0 × K_abri × Kc
  × K_paillage × K_ombrage, avec l'ET0 réanalysée, estimée ou prévue, jamais
  0 quand elle manque ; la planche à plusieurs cultures, qui prend la plus
  assoiffée ; l'objectif proposé de la semaine, son écart à l'objectif
  applicable, ses alertes de cohérence et son adoption par une révision
  ordinaire de l'objectif de la planche ; l'avertissement d'aspersion en
  début de cycle ; la liste des espèces sans référence. Rien n'est encore
  branché : ni base, ni écran.
- **Deux réponses du porteur en cours de code** (D-057) : un stade déclaré
  recale le calendrier au lieu de durer jusqu'à la déclaration suivante ; la
  culture reste sur sa planche jusqu'à la plus tardive de ses semaines de
  récolte, réalisées ou attendues, pour la 5 quater et la jauge de la 5 ter.
- **Les PR #228 et #229 sont fusionnées et déployées** : #228 le 1er novembre
  2026 (`88f348d`, déploiement terminé à 22 h 44, run 41352670417), #229 le
  3 novembre 2026 (`eabea44`, déploiement terminé à 12 h 42, run
  41628297795) ; consignées ici.

### Modifié (5 ter : profondeurs racinaires par stade)

- **Le contrat de la réserve du sol passe à une profondeur par stade**
  (3 novembre 2026, D-056) : règle de construction à vérifier à la tarière à la
  place de la moitié au premier stade, tomate 0,65 m et courgette 0,50 m
  remises à leur place, melon et asperge plafonnés à 0,60 m, plafond de sol
  facultatif par parcelle, quarante et un scénarios. Rien de codé.

### Modifié (gouvernance : Fable interdit)

- **Le modèle Fable est interdit** (1er novembre 2026, D-055) : la roadmap, la
  grille et les contrats à venir passent de Fable 5.1 à Opus 5.5 · Max,
  quel que soit l'effort d'avant ; règle ajoutée aux interdits d'`AGENTS.md`.
- **La PR #227 est déployée** (`831c052`, 31 octobre 2026, 15 h 52, run
  41211363412) ; consignée ici.

### Ajouté (5 bis, alertes météo : l'écran)

- **L'encart « Alertes météo »** (31 octobre 2026, PR 3) : sous la semaine
  de la météo, les critères de l'exploitation se règlent, s'activent, se
  modifient et se suppriment ; un seuil refusé dit pourquoi ; l'historique
  montre chaque alerte, sa valeur prévue et le résultat de l'envoi ; un
  rappel dit quels appareils reçoivent les alertes. La semaine montre les
  températures minimale et maximale prévues ; le clic sur une alerte ouvre
  la semaine du jour visé.
- **La PR #226 est fusionnée et déployée** le 31 octobre 2026, fusion à
  15 h 18 (`6f66c57`), déploiement terminé à 15 h 25, migration
  0022 appliquée.

### Ajouté (5 bis, alertes météo : l'enregistrement et l'envoi)

- **Les alertes météo s'évaluent et partent** (31 octobre 2026, PR 2b) :
  températures prévues conservées (migration 0022), critères de
  l'exploitation et leurs versions, une alerte au plus par version et par
  jour visé, évaluation après la synchronisation de 06 h 15 et après chaque
  actualisation, envoi immédiat vers les appareils abonnés, résultat
  enregistré. Sans écran encore, aucun critère ne peut être saisi.
- **La PR #225 est fusionnée et déployée** le 31 octobre 2026, fusion à
  14 h 54 (`35f60cc`), déploiement terminé à 15 h 04, Worker Push
  redéployé.

### Ajouté (5 bis, alertes météo : l'envoi immédiat du Worker Web Push)

- **Route d'envoi immédiat** du Worker Web Push (31 octobre 2026, PR 2a) :
  la notification part tout de suite vers les appareils de l'exploitation,
  avec les mêmes contrôles et la même déduplication que les alarmes ; le
  Worker dit à l'application si elle est envoyée, sans appareil abonné, en
  nouvelle tentative ou en échec. L'application ne l'appelle pas encore.
- **La PR #224 est fusionnée et déployée** le 31 octobre 2026, fusion à
  14 h 35 (`81da489`), déploiement terminé à 14 h 44.

### Ajouté (5 bis, alertes météo paramétrables : le domaine)

- **Le calcul des alertes météo** (31 octobre 2026, PR 1 sur 3, D-050) :
  validation d'un critère de l'exploitation (température minimale,
  température maximale ou pluie prévues, en dessous ou au-dessus d'un seuil,
  sur 1 à 7 jours), évaluation stricte sur la prévision la plus récente,
  jamais sur une valeur absente, une seule alerte par critère et par jour
  visé, texte de la notification. Rien n'est encore enregistré, envoyé ni
  affiché.
- **La PR #223 est fusionnée et déployée** le 31 octobre 2026, fusion à
  14 h 06 (`1009e54`), déploiement terminé à 14 h 15, documents seuls.

### Documenté (règles d'économie de jetons)

- **Les règles d'économie du porteur sont inscrites dans `AGENTS.md`**
  (31 octobre 2026) : grille Sonnet 5.5 · Moyen pour le travail sans code,
  pas de PR pour un déploiement seul, surveillance au plus toutes les cinq
  minutes, pas de fil d'avance à vide, reprise allégée par la section « Où on
  en est » (nouvelle, en tête de `docs/ETAT_DU_PROJET.md`), questions une par
  message numérotées « n sur N ». Aucun code.

### Documenté (5 quater, la relecture du besoin par culture et par stade)

- **Contrat du besoin en eau par culture et par stade relu et tranché par le
  porteur** le 31 octobre 2026 (D-054), avec une recherche documentaire :
  dates de stade par défaut des dix-sept cultures du CRIIAM, mi-récolte calée
  sur les semaines de récolte d'OTF, ail, oignon et fin de pomme de terre à
  rebours, délais de levée par culture, un jeu de dates par saison,
  calendriers fixes de l'artichaut, de l'asperge et du fraisier restés sur
  leur planche après la récolte (exception à D-022), correspondance des
  79 espèces de la ferme avec exceptions par série, K_abri 0,8, paillage
  × 0,9, lissage désactivé, ombrage codé désactivé ; mode automatique non
  retenu ; contrat corrigé (tomate, potiron, ligne « Crucifères ») ; sept
  scénarios ajoutés. Aucun code.
- **La PR #221 est fusionnée et déployée** le 31 octobre 2026, fusion à
  12 h 43, déploiement terminé à 12 h 52, documents seuls.
- **La PR #222 est fusionnée et déployée** le 31 octobre 2026, fusion à
  13 h 49 (`332c645`), déploiement terminé à 13 h 56, documents seuls.

### Clos (3.7, suivi d'exécution et replanification)

- **La 3.7 est close par le porteur** le 31 octobre 2026 à 12 h 23 : contrat
  validé le 30 octobre (D-051), huit PR de code fusionnées et déployées le 31
  octobre (#208 à #215), recette réelle sur la ferme le jour même
  (`docs/recette-3.7.md`), quatre corrections fusionnées et déployées sur son
  mot (#220) et vérifiées sur la ferme, les 3 mm de pluie fabriqués par la
  recette retirés par « Retirer la mesure » ; le point 31 (créneau refusé
  reproposé) est fermé.
- **La PR #219 est fusionnée et déployée** le 31 octobre 2026 à 12 h 32,
  l'application seule, aucune migration.

### Documenté (5 ter, la réserve du sol relue et validée)

- **Le contrat de la réserve du sol est relu et validé par le porteur**
  (31 octobre 2026, D-053), avant tout code : seuils sur une part de
  référence de 2/3 (CRIIAM), p de la FAO-56 pour toutes les cultures qui en
  ont une, profondeurs racinaires de trente cultures de référence (ITAB et
  recherche documentaire du jour), abri sans analyse à la RFU de sa parcelle
  sans mention, curseur de parcelle limité au plein champ avec quatre
  repères, jauge continue sur une planche sans culture par le modèle de sol
  nu de la FAO-56 et six états de surface réglables, jauge inconnue
  seulement au départ et sur un trou de données, aucun conseil d'arrosage
  avant plantation. Trente-sept scénarios recalculés. Aucun code ; le domaine
  de la 5 ter se code après celui de la 5 quater.
- **La PR #220 est fusionnée et déployée** le 31 octobre 2026 à 12 h 14,
  l'application seule, aucune migration.

### Corrigé (3.7, les quatre défauts de la recette réelle)

- **La carte d'un arrosage validé lit l'état réel de l'irrigation** :
  « Annulée », « Réalisée » ou « Partielle » selon ce qu'elle est devenue ;
  une annulée ne compte plus parmi les validées ni dans leur volume. Le plan
  relistait les cartes validées sans lire l'irrigation, d'où les cartes
  « Validée » fantômes et les doublons après une annulation (défaut
  antérieur à la 3.7, révélé par la recette du 31 octobre 2026). Aucune
  migration.
- **Le message « Suggestion appliquée » reste lisible** dans le bandeau de
  la section, que la suggestion s'en aille ou non avec le recalcul.
- **« Proposition déplacée » se juge à la minute**, comme l'écran montre les
  heures : une durée qui change de quelques secondes avec la dose n'est plus
  un déplacement.
- **« Retirer la mesure »** dans « Pluie mesurée » : la mesure manuelle du
  jour s'efface et le plan se réanalyse comme après une pluie saisie.
- **La PR #218 est fusionnée et déployée** le 31 octobre 2026 à 11 h 33,
  l'application seule, aucune migration.

### Documenté (3.7, la recette réelle)

- **Recette réelle de la 3.7 faite sur la ferme** le 31 octobre 2026, de
  10 h 44 à 10 h 51, dans le Chrome du porteur, sur son « vas-y »
  (`docs/recette-3.7.md`) : recalculs sur événement, en-tête, pli « Ce qui a
  changé », refus lu par le moteur (point 31 prouvé sur le site), suggestions
  « Annuler » sous une limite posée après coup, « Garder » et « Appliquer »
  conformes au contrat ; trois défauts et une trace de données au jugement
  du porteur — cartes « Validée » fantômes après annulation, message
  « Suggestion appliquée » fugace, « déplacée » à l'identique à la minute,
  pluie saisie qui ne se retire pas —, corrections proposées sur son mot.
- **Les PR #216 et #217 sont fusionnées et déployées** le 31 octobre 2026,
  #216 à 07 h 00 et #217 à 11 h 06, l'application seule, aucune migration.

### Sécurité (dépendances de développement, 25 alertes Dependabot)

- **Vingt-cinq alertes Dependabot fermées** (31 octobre 2026), toutes sur les
  outils de développement, aucune sur le site en ligne : `undici` 7.30.1 et
  `sharp` 0.35.5 (miniflare), `fast-uri` 3.1.9 (webpack), `brace-expansion`
  1.1.21 et 5.0.12, `js-yaml` 4.3.2 et `zod` 4.6.7 (eslint), `fflate` 0.7.5
  (vinext), épinglés dans `pnpm-workspace.yaml` avec leur raison et leur
  condition de retrait.

### Documenté (3.9, les scénarios de pénurie, la recette et la publication)

- **Contrat des scénarios de pénurie, de la recette et de la publication de
  la tranche 3** (30 octobre 2026, D-052), validé par le porteur le jour
  même : vingt-huit scénarios chiffrés, trois jeux de données, non-régression
  complète, revue de sécurité des frontières et de l'isolation, recette
  finale en pénurie fabriquée sur la ferme, publication en `v0.2.0` ; quatre
  règles précisées — arbitrage validé en parts réservées, budget net du
  manque sous le minimum avec la part placée affichée, report sans bascule,
  part sous la dose minimale placée le dimanche — à coder en PR `fix/` quand
  la 3.9 s'ouvre. Aucun code.
- **La PR #215 est fusionnée et déployée** le 31 octobre 2026 à 06 h 39,
  l'application seule, aucune migration.

### Ajouté (3.7, l'écran du suivi et le parcours P12)

- **L'écran du suivi** (31 octobre 2026, cinquième et dernière PR de code
  de la 3.7, « L'écran » du contrat), dans la section « Planning de la
  semaine », sans réorganisation : le pli « Ce qui a changé depuis le calcul
  du … », une lecture ; les suggestions sur les arrosages validés, chacune
  avec sa raison et ses deux boutons — « Appliquer » passe par l'annulation
  ordinaire ou la modification en mode durée de l'irrigation planifiée,
  « Garder » la fait taire jusqu'à un autre calcul — ; le signal « En
  retard » ou « Non faite » sur la carte de l'irrigation planifiée dans « À
  venir ou à terminer », avec le bouton « Recalculer le plan ». Lisible sur
  ordinateur et à 390 px.
- **Le parcours P12**, aux deux largeurs : une pluie saisie et le plan
  recalculé seul, un refus et le besoin replacé, une limite journalière
  posée après coup et la suggestion « Annuler » appliquée, la remise en
  état ; 28 parcours.

### Ajouté (3.7, les notifications)

- **Deux notifications, et deux seulement** (31 octobre 2026, PR 4b de la
  3.7, règles 21 à 24 du contrat), par l'alarme existante du Worker Push,
  inchangé : l'arrosage en retard — une irrigation planifiée reçoit, à sa
  création ou à sa modification, une alarme pour son début plus R14, que le
  démarrage efface et que l'annulation ou la modification annule d'abord —
  et les suggestions du calcul du matin — après le calcul du matin
  seulement, quand une suggestion non gardée porte sur un arrosage des
  prochaines 24 heures, une par calcul, jamais après un geste à l'écran. Les
  irrigations planifiées avant n'ont pas d'alarme de retard ; un changement
  de R14 ne touche que les suivantes.
- **La PR #214 est fusionnée et déployée** le 31 octobre 2026 à 06 h 17,
  l'application seule, la migration 0021 appliquée.

### Ajouté (3.7, le retard et le réglage R14)

- **Le retard d'une irrigation planifiée** (31 octobre 2026, PR 4a de la
  3.7, règles 18 à 20 du contrat) : non démarrée une tolérance après son
  heure, elle est « en retard » ; tout son créneau passé sans démarrage,
  « non faite ». La tolérance est le réglage R14, 30 minutes au départ, dans
  le pli « Réglages du planning », avec son historique. Le signal se calcule
  à la lecture ; son eau ne change pas ; le logiciel n'annule jamais. Le
  libellé sur la carte et les notifications viennent avec les PR suivantes.
- **La PR #213 est fusionnée et déployée** le 31 octobre 2026 à 03 h 38,
  l'application seule, aucune migration.

### Ajouté (3.7, « Ce qui a changé »)

- **Ce qui a changé depuis le calcul précédent** (31 octobre 2026, PR 3 bis
  de la 3.7, règle 25 du contrat) : après chaque calcul, le service compare
  le nouveau plan au dernier enregistré de la semaine et garde la lecture
  dans le résumé du calcul : les propositions apparues, retirées, déplacées
  ou de dose changée, les suggestions nouvelles sur les arrosages validés,
  les planches entrées dans « Non placé » ou sorties, le manque d'eau avant
  et après. Rien au premier calcul de la semaine ; les calculs antérieurs se
  relisent sans réécriture. Aucune migration. Le pli à l'écran vient avec la
  cinquième PR.
- **La PR #212 est fusionnée et déployée** le 31 octobre 2026 à 03 h 20,
  l'application seule, aucune migration.

### Ajouté (3.7, les suggestions sur les arrosages validés)

- **Le moteur suggère sur les arrosages validés** (31 octobre 2026,
  troisième PR de code de la 3.7, règles 11 à 17 du contrat) : à chaque
  calcul, pour chaque arrosage validé encore à venir, la dose utile est
  recalculée avec les règles du jour ; sous la dose minimale, « Annuler » ;
  quand la dose prévue dépasse la dose utile d'au moins la dose minimale,
  « Réduire à X mm » ; jamais allongé. Un matériel retiré ou reposé ailleurs
  fait suggérer « Annuler » avec la date du retrait ; une limite journalière
  posée après coup signale le jour et fait suggérer de réduire jusqu'à la
  limite, priorité basse d'abord. « Garder » tait une suggestion jusqu'à ce
  qu'un calcul en fasse une autre. Les suggestions sont enregistrées avec le
  calcul ; l'écran qui les montre vient avec la cinquième PR.
- **La PR #211 est fusionnée et déployée** le 31 octobre 2026 à 03 h 01,
  l'application seule, la migration 0020 appliquée.

### Ajouté (3.7, le recalcul sur événement)

- **Le plan se recalcule de lui-même après chaque événement** (31 octobre
  2026, deuxième PR de code de la 3.7, règles 4 à 10 du contrat) :
  irrigation planifiée, modifiée, démarrée, saisie après coup, terminée,
  partielle, reliquat annulé, annulée ; pluie saisie au pluviomètre ; niveau
  de réserve observé, débit appliqué ; limite journalière, objectif, seuil,
  priorité ou besoin à la main, arbitrage ; matériel posé, réglage changé,
  retiré ; proposition refusée ou validée. Le calcul se fait après la
  réponse ; l'en-tête nomme l'événement (« calculé le … (après la pluie
  saisie au pluviomètre) ») ; une proposition reproduite à l'identique garde
  son identité, une carte restée ouverte se valide encore ; un échec laisse
  l'événement enregistré et l'écran dit « Plan antérieur à : …, le … — le
  recalcul a échoué, recalculez. ». Un événement d'une autre semaine, la
  pause ou la reprise d'un minuteur, un réglage du planning et la météo ne
  font pas recalculer.
- **La PR #210 est fusionnée et déployée** le 31 octobre 2026 à 02 h 34,
  l'application seule, la migration 0019 appliquée.

### Données

- Migration `0019_plan_events` : `irrigation_plan_calculations.trigger_event`
  et la table `irrigation_plan_events` (46 tables).
- Migration `0020_plan_suggestion_keeps` : la table
  `irrigation_plan_suggestion_keeps` (47 tables).
- Migration `0021_late_alarm` : la colonne `late_alarm_due_at` sur
  `irrigation_event_equipment` (47 tables).

### Ajouté (3.7, la lecture des refus, D-030)

- **Le moteur de planning lit les refus de la semaine** (31 octobre 2026,
  première PR de code de la 3.7, point ouvert 31) : un créneau refusé — ce
  matériel, à ces heures — n'est plus proposé de la semaine, même en
  partie ; le besoin se place ailleurs ou se lit « non placé » avec le motif
  « créneau refusé » ; la carte dit « après un créneau refusé », « ce qui
  tient avant un créneau refusé », « créneau refusé évité ». Le cas de la
  rampe du tunnel 4 du 5 octobre 2026 est rejoué en test. Aucune migration,
  aucun changement d'écran.
- **La PR #209 est fusionnée et déployée** le 31 octobre 2026 à 02 h 17,
  l'application seule.

### Modifié (3.7, préparation du code)

- **La description de la contrainte limitante sort du moteur de planning**
  (31 octobre 2026, préparation de la première PR de code de la 3.7) : le
  type `PumpConstraint` et la fonction `describeLimitingConstraint` passent
  de `lib/domain/planning/engine.ts` à `lib/domain/planning/justification.ts`,
  sans changement ; le moteur comptait 593 lignes de code pour une limite de
  600, la lecture des refus le porterait à 607 ; il en compte 556. Aucune
  règle ne change, aucun test n'est modifié.
- **La PR #208 est fusionnée et déployée** le 31 octobre 2026 à 02 h 02,
  l'application seule.

### Documenté (3.7, le suivi d'exécution et la replanification)

- **Contrat du suivi d'exécution et de la replanification** (30 octobre
  2026, D-051), validé par le porteur le jour même : le moteur lit les refus
  de la semaine (D-030, point 31) ; le plan se recalcule de lui-même après
  chaque événement réel ; sur un arrosage validé, il suggère « Réduire » ou
  « Annuler » au seuil de la dose minimale, sans jamais agir seul ; un
  arrosage non démarré 30 minutes après son heure est « en retard »
  (réglage R14) ; deux notifications seulement. Aucun code.
- **La PR #207 est fusionnée et déployée** le 31 octobre 2026 à 01 h 29,
  l'application seule.

### Modifié (dépendance de développement, Dependabot #185)

- **`wrangler` 4.154.0** (30 octobre 2026), à la racine et dans les deux
  Workers, en une PR qui remplace la PR Dependabot #185 ; aucune dépendance
  d'exécution touchée.
- **La PR #206 est fusionnée et déployée** le 30 octobre 2026 à 23 h 11,
  l'application et les deux Workers.
- **La PR #205 est fusionnée et déployée** le 30 octobre 2026 à 22 h 53,
  l'application seule.

### Documenté (5 bis, les alertes météo)

- **Contrat des alertes météo paramétrables** (30 octobre 2026, D-050),
  validé par le porteur le jour même : critères de l'exploitation sur la
  température minimale, la température maximale et la pluie prévues, horizon
  de 1 à 7 jours, une alerte par critère et par jour visé, information
  seulement. Aucun code.
- **La PR #202 est fusionnée et déployée** le 30 octobre 2026 à 22 h 37,
  l'application seule.

### Documenté (5 ter et 5 quater, la jauge de la réserve du sol par l'ETM)

- **La jauge de la réserve du sol suit l'ETM de la culture** (30 octobre
  2026, D-047) : sur le complément « jauge RFU » du porteur, la consommation
  devient l'ETM de la 5 quater au lieu de l'ET0 × coefficient ; RFU du sol
  corrigée des cailloux (51 mm/m pour la ferme) ; profondeurs racinaires de
  départ ; seuil de déclenchement par culture, formule du complément
  corrigée ; jours avant le seuil, dose conseillée et drainage affichés, sans
  toucher aux priorités. La 5 quater passe en 18 de l'ordre, la 5 ter en 19.
  Aucun code.
- **La PR #204 est fusionnée et déployée** le 30 octobre 2026 à 22 h 21,
  l'application seule.

### Clos (sous-tranche 2.11) et modifié (façon de travailler, D-049)

- **La 2.11, pose datée et stockage du matériel, est close** par le porteur le
  30 octobre 2026.
- **Le modèle et l'effort de chaque conversation suivent la roadmap**
  (D-049) ; tout écart se demande au porteur avant. Chaque conversation
  surveille elle-même la fin des contrôles de ses PR.
- **La PR #203 est fusionnée et déployée** le 30 octobre 2026 à 22 h 05,
  l'application et les deux Workers.

### Modifié (dépendances de développement, lot Dependabot #184 et #185)

- **`@cloudflare/workers-types` 5.20261027.1 et `wrangler` 4.153.0** (30
  octobre 2026), à la racine et dans les deux Workers pour `wrangler`, en une
  seule PR qui remplace les PR Dependabot #184 et #185 ; aucune dépendance
  d'exécution touchée.
- **La PR #201 est fusionnée et déployée** le 30 octobre 2026 à 21 h 13,
  l'application seule.

### Fermé (points ouverts 45, 46 et 47)

- **Points ouverts 45, 46 et 47 fermés** par le porteur le 30 octobre 2026,
  leurs corrections constatées sur le site le jour même.
- **La PR #200 est fusionnée et déployée** le 30 octobre 2026 à 21 h 00,
  l'application seule.

### Modifié (façon de travailler, D-048)

- **L'assistant fusionne désormais les PR lui-même** (30 octobre 2026, D-048),
  sur la décision du porteur : une à la fois, dans l'ordre, seulement prêtes,
  la suivante après le déploiement vérifié de la précédente ; jamais une PR
  Dependabot seule ni une PR qui attend une décision du porteur. `AGENTS.md`
  et `docs/publication.md` mis à jour.
- **La PR #199 est fusionnée et déployée** le 30 octobre 2026 à 20 h 12,
  l'application seule.

### Vérifié (points ouverts 45, 46 et 47, sur le site)

- **Les corrections des points ouverts 45, 46 et 47 tiennent sur le site** (30
  octobre 2026) : dans le Chrome du porteur, le volume estimé dit « Inconnu »
  sans date lisible, « Planifier l'irrigation » est grisé sans date, et un
  retrait daté de la minute qui vient est accepté et enregistré à l'heure du
  serveur ; rien enregistré sur les vrais matériels (`docs/recette-2.11.md`).
- **La PR #198 est fusionnée et déployée** le 30 octobre 2026 à 15 h 46.

### Documenté (5 ter, la RFU en mm par mètre ; points ouverts 42 et 43)

- **La RFU s'exprime en mm par mètre de sol** (30 octobre 2026, D-046) : le
  contrat de la réserve du sol la saisit en mm/m ; la profondeur de calcul et
  son statut « hypothèse » disparaissent. La ferme se saisira 62 mm/m, valeur
  confirmée par le laboratoire. Aucun code.
- **Points ouverts 42 et 43 fermés** par le porteur le 30 octobre 2026, le 43
  après le retrait réel de son goutte-à-goutte par l'écran.

### Corrigé (point ouvert 46)

- **Le bouton « Planifier l'irrigation » reste grisé tant que la date de
  début est vide ou incomplète** (30 octobre 2026), comme celui de « Déjà
  réalisée » ; avant, il restait actif et le serveur refusait la
  planification après le clic.
- **La PR #197 est fusionnée et déployée** le 30 octobre 2026 à 15 h 24,
  l'application seule.

### Corrigé (point ouvert 47)

- **Une date de pose ou de retrait saisie « maintenant » n'est plus refusée
  comme future** (30 octobre 2026) : quand l'horloge de l'ordinateur ou du
  téléphone avance de quelques secondes sur celle du serveur, une date en
  avance de deux minutes au plus vaut maintenant et s'enregistre à l'heure du
  serveur ; au-delà, le refus tient.
- **La PR #196 est fusionnée et déployée** le 30 octobre 2026 à 15 h 17,
  l'application seule.

### Corrigé (point ouvert 45)

- **Le volume estimé d'une irrigation déjà réalisée n'affiche plus « 0 L »
  quand ses dates ne se lisent pas** (30 octobre 2026) : début ou fin vide,
  incomplet, ou fin avant le début, l'aperçu écrit « Inconnu — vérifiez le
  début et la fin » et l'apport par planche « inconnu » (D-003).
- **La PR #195 est fusionnée et déployée** le 30 octobre 2026 à 14 h 56,
  l'application seule, les deux Workers n'ayant pas changé.

### Modifié (dépendances)

- **Lot de dépendances du 30 octobre 2026** (cinq PR Dependabot, #182 à #186,
  reprises en une seule) : `react`, `react-dom` et `react-server-dom-webpack`
  19.3.1, montés ensemble ; `@types/node` 22.20.5, `@cloudflare/workers-types`
  5.20261025.1, `wrangler` 4.144.0, `vite` 8.3.5. Aucun code du logiciel ne
  change.
- **La PR #193 est fusionnée et déployée** le 30 octobre 2026 à 13 h 54.
- **La PR #194 est fusionnée et déployée** le 30 octobre 2026 à 14 h 10,
  l'application et les deux Workers.

### Vérifié (point ouvert 44, sur le site)

- **La correction du point ouvert 44 tient sur le site** (30 octobre 2026) :
  dans le Chrome du porteur, date de début vidée ou tapée chiffre par chiffre,
  dans « Déjà réalisée » comme dans « Planifier », la page d'irrigation reste
  là ; rien enregistré (`docs/recette-2.11.md`). La PR #190 est fusionnée et
  déployée le 30 octobre 2026 à 13 h 01.
- **Deux écarts mineurs relevés au passage**, sans rien d'enregistré à tort :
  le volume estimé à 0 L quand la date de début ne se lit pas (point ouvert
  45) et le bouton « Planifier l'irrigation » actif sans date, le serveur
  refusant au clic (point ouvert 46).
- **Point ouvert 44 fermé** par le porteur le 30 octobre 2026. La PR #192, qui
  consigne le constat, est fusionnée et déployée le même jour à 13 h 40.

### Documenté (5 quater, besoin en eau par culture et par stade)

- **Contrat du besoin en eau par culture et par stade** (30 octobre 2026) :
  à la demande du porteur, son document de travail (références du CRIIAM Sud
  et de la FAO-56) devient le contrat `docs/crop-water-need-contract.md`, relu
  contre le dépôt, avec quatorze scénarios chiffrés ; ETM = ET0 × Kc selon la
  culture et son stade, objectif hebdomadaire proposé à côté de l'objectif
  saisi, adopté à la main. Extension 5 quater placée en 20 de l'ordre,
  décision D-045, une règle invariante ajoutée à `AGENTS.md`. Aucun code ; à
  relire par le porteur avant tout code.

### Corrigé (point ouvert 44)

- **Une date de début vide ou incomplète ne ferme plus la page
  d'irrigation** (30 octobre 2026) : dans « Déjà réalisée » ou « Planifier »,
  vider la date de début, ou la taper au clavier chiffre par chiffre, fermait
  toute la page ; l'aperçu de faisabilité part désormais de maintenant tant
  que la date ne se lit pas. Défaut ancien, trouvé par la recette de la 2.11.

### Vérifié (2.11, recette réelle sur la ferme)

- **La pose datée tient sur la ferme** (30 octobre 2026) : recette réelle
  dans le Chrome du porteur, sur un matériel d'essai supprimé à la fin,
  treize vérifications conformes sur ordinateur et à 390 px
  (`docs/recette-2.11.md`). Le réglage « minimal » des treize rampes était
  déjà celui de la rampe bloc 1.
- **Un défaut ancien trouvé** : une date de début incomplète ou vide, dans
  « Déjà réalisée » ou « Planifier », ferme la page d'irrigation ; rien n'est
  enregistré (point ouvert 44).
- **La PR #188 est fusionnée et déployée** le 29 octobre 2026 à 22 h 48.

### Ajouté (2.11, l'écran de la pose datée)

- **La carte d'un matériel dit s'il est posé ou stocké, et depuis quand**
  (29 octobre 2026, PR 3b de la 2.11) : « Posé sur … depuis le … »,
  « Stocké depuis le … » ou « Jamais posé cette saison », avec le pli
  « Historique des poses ». Le compteur de l'inventaire distingue posés et
  stockés.
- **Retirer, c'est stocker, à la date choisie** : « Retirer (stocker) », sur
  la carte comme dans la barre de placement, ouvre une confirmation avec la
  date du retrait, maintenant par défaut, reportable dans le passé ; un refus
  s'y explique. La pose, la repose et le déplacement se datent de même dans
  la barre de placement. « Reposer » rouvre l'éditeur sur la dernière pose.
- **Un matériel stocké n'est plus proposé à l'irrigation** : il est listé
  « stocké », avec « Reposer » ; une irrigation planifiée sur lui reste
  affichée, signalée, et ne démarre pas.
- **Une irrigation saisie après coup prend la pose de son heure de début**
  (règle 12) : le matériel posé à cette heure, même retiré depuis ; refus
  expliqué s'il était stocké, ou si l'irrigation finit après son retrait.
- **La PR #187 est fusionnée et déployée** le 29 octobre 2026 à 22 h 17.

### Ajouté (2.11, ce que voient les calculs)

- **Une proposition dont le matériel a été rangé se refuse en s'expliquant**
  (29 octobre 2026, PR 3a de la 2.11) : la validation d'une proposition du
  planning dont le matériel a été retiré, ou reposé, depuis le calcul est
  refusée avec un message qui nomme le matériel, la date du retrait, l'heure
  du calcul et dit de recalculer (règle 14) ; valider la journée valide les
  autres propositions et donne ce motif sur la carte de celle-ci.
- **Une irrigation planifiée qui ne peut pas démarrer ne compte plus**
  (D-044, décision du porteur du 29 octobre 2026) : tant que son matériel est
  stocké, ou reposé ailleurs, elle reste affichée mais n'entre plus dans les
  besoins, la faisabilité, le planning, les réserves, la limite journalière
  ni la pompe ; reposé au même endroit, elle compte de nouveau.
- **La PR #181 est fusionnée et déployée** le 27 octobre 2026 à 21 h 33,
  migration 0018 appliquée.

### Ajouté (2.11, enregistrement de la pose datée)

- **Un matériel retiré est stocké, même s'il a déjà arrosé** (27 octobre
  2026, PR 2 sur 3 de la 2.11) : migration 0018, la pose courante gagne une
  date de pose et une date de retrait, et chaque pose fermée est copiée dans
  un registre en ajout seul (`irrigation_equipment_placement_history`).
  « Retirer la position » ferme la pose au lieu de la supprimer ; il n'est
  plus refusé après une irrigation (point ouvert 43), mais l'est pendant une
  irrigation en cours ou avant la fin de la dernière. Déplacer ferme la pose
  et en ouvre une ; un matériel stocké n'est plus vu par les besoins, la
  faisabilité, le planning ni la saisie d'une irrigation. Une irrigation
  planifiée sur un matériel retiré reste à sa place mais ne démarre pas tant
  qu'il est stocké, ni s'il est reposé ailleurs (règle 13). Dates à
  « maintenant » tant que l'écran ne les propose pas (PR 3).
- **Une irrigation en cours se reconnaît à son minuteur** : la règle de la
  PR 1 ne voyait pas une irrigation démarrée depuis une irrigation planifiée.
- **La PR #180 est fusionnée et déployée** le 27 octobre 2026.

### Ajouté (2.11, domaine de la pose datée)

- **Les règles de la pose datée sont dans le domaine** (27 octobre 2026, PR 1
  sur 3 de la 2.11) : `lib/domain/equipment-placement-periods.ts`, treize
  tests tirés des scénarios du contrat (« quatorze » écrit par erreur à
  l'ouverture, corrigé par la PR 2). Rien ne change encore à l'écran ni
  dans la base.
- **La PR #179 est fusionnée et déployée** le 27 octobre 2026.

### Ajouté (cadrage de la pose datée)

- **La pose datée et le stockage du matériel sont cadrés** (27 octobre 2026, à
  la demande du porteur, sans code) : contrat
  `docs/equipment-placement-periods-contract.md`, sous-tranche 2.11 placée
  avant la 3.7, décision D-043. Un matériel se pose, se retire et reste
  stocké, se repose ailleurs, avec des dates ; rien n'est effacé ; les calculs
  ne comptent que le matériel posé. Point ouvert 43 : « Retirer la position »
  est aujourd'hui refusé dès qu'un matériel a arrosé.
- **La PR #178 est fusionnée et déployée** le 27 octobre 2026, après une
  relance du job « Parcours navigateur » arrêté par un miroir Ubuntu lent.

### Modifié (dépendances)

- **Lot de dépendances du 27 octobre 2026** (six PR Dependabot reprises en une
  seule, fusionnée par l'assistant sur mandat du porteur, D-042) : `next` et
  `eslint-config-next` 16.4.3, `vite` 8.3.3, `knip` 6.43.0,
  `@vitejs/plugin-rsc` 0.5.38, `@playwright/test` 1.64.1. Aucun code du
  logiciel ne change.
- **La PR #176 est fusionnée et déployée** le 27 octobre 2026.

### Ajouté (cadrage de la réserve du sol)

- **La réserve du sol (RFU) est cadrée** (27 octobre 2026, à la demande du
  porteur, sans code) : contrat `docs/soil-reserve-contract.md`, extension
  5 ter de la roadmap, décision D-041. La RFU des analyses de sol se saisit
  par parcelle avec sa profondeur de calcul ; une jauge par jardin, réglée
  par l'observation du maraîcher, suit la pluie, l'irrigation et l'ET0 ; elle
  reste une information, hors besoin et planning. Point ouvert 42 : la
  profondeur de calcul de l'analyse de la ferme, à confirmer auprès du
  laboratoire.
- **La PR #169 est fusionnée et déployée** le 10 octobre 2026.
- **`@vitejs/plugin-react` 6.1.1 → 6.1.2** (PR #170 de Dependabot,
  dépendance de développement), fusionnée et déployée le 27 octobre 2026.

### Corrigé (journal de l'état)

- **Deux heures du journal du 10 octobre 2026 corrigées** dans
  `docs/ETAT_DU_PROJET.md` : 14 h 20 devient 14 h 10 et 14 h 50 devient
  14 h 30, d'après l'heure des commits ; elles avaient été écrites de mémoire
  au lieu d'être converties depuis l'UTC. PR #168, de registres seule,
  fusionnée et déployée le 10 octobre 2026.
- **Modèle de la section 5 bis de la roadmap à jour** (10 octobre 2026, à la
  reprise sur un nouveau compte) : « Opus 5 · Élevé » devient « Opus 5.5 ·
  Élevé », comme les autres lignes à venir ; oubli de la PR #166. PR de
  registres seule.
- **Consigne du porteur ajoutée à `AGENTS.md`** (10 octobre 2026) :
  l'assistant suit chaque PR qu'il ouvre jusqu'à sa fusion — CI,
  commentaires, conflits —, sans jamais fusionner lui-même.

### Ajouté (consignes du porteur)

- **Les consignes du porteur et les notes techniques sont dans le dépôt** (10
  octobre 2026, à sa demande, avant l'arrêt du développement sur ce compte) :
  section « Consignes du porteur » dans `AGENTS.md`, pièges du poste et des
  outils avec leur remède dans `docs/notes-techniques.md`. Elles n'existaient
  que dans les notes de travail de l'assistant, sur un seul poste. PR #167, de
  documentation seule, fusionnée et déployée le 10 octobre 2026.

### Modifié (roadmap)

- **Noms des modèles mis à jour** (10 octobre 2026, à la demande du porteur) :
  Opus 5.5 et Sonnet 5.5 remplacent Opus 5 et Sonnet 5 dans la légende, la
  grille et les lignes à venir de `docs/ROADMAP.md` ; les lignes terminées
  gardent le modèle employé. PR #166, de registres seule, fusionnée et
  déployée le 10 octobre 2026.

### Vérifié (recette de la note du manque d'eau, clôture de la 3.5)

- **La note du manque d'eau vérifiée sur le site déployé, la 3.5 close**
  (point ouvert 41, 10 octobre 2026, par l'assistant dans le Chrome du
  porteur, le constat à l'assistant et le jugement au porteur ; sixième
  recette de `docs/recette-planning.md`) : PR #164 fusionnée à 13 h 15 et
  déployée à 13 h 21 ; la pénurie de T2 du matin refaite à l'identique, forage
  indisponible et minimum de sécurité à 20 m³, 5,00 m³ mobilisables : mêmes
  quatre créneaux de 5,6 mm pour 4,998 m³, même réserve à 20,002 m³ au plus
  bas, même manque de 12,92 m³, même part de 28 %, et aucune note sous les
  cartes là où la version du matin écrivait « l'écart tient à 0,002 m³ de
  besoin couverts par une eau comptée sur une surface plus petite que celle de
  leur propre matériel » ; données remises en état par l'écran, plan du matin
  retrouvé, deux recalculs en 1,5 s. Le porteur tranche le jour même : points
  4, 36 et 41 fermés, point 34 laissé en veille, non bloquant, à rouvrir à la
  première occurrence, **sous-tranche 3.5 close**. Restent ouverts le point
  31, au moteur de la 3.7 (D-030), et le point 34 en veille ; la 3.7 ne
  commence que sur son « vas-y ». PR #165, de registres seule, fusionnée et
  déployée le 10 octobre 2026.

### Corrigé (note du manque d'eau)

- **La note du manque d'eau tolère le résidu d'arrondi des secondes** (point
  ouvert 41, 10 octobre 2026, tranché par le porteur, D-040) : le moteur coupe
  chaque créneau à la seconde entière et tient pour reçu un reste sous un
  centième de millimètre ; la note (D-038) paraissait dès un litre d'écart
  entre l'eau placée et le besoin compté et nommait une autre cause — sur la
  ferme, « 0,002 m³ de besoin couverts par une eau comptée sur une surface
  plus petite » pour 0,9 s rognées sur chacun des quatre créneaux. Désormais
  la note ne paraît, pour l'eau placée à côté en plus ou en moins, qu'au-delà
  du résidu d'arrondi des secondes — un centième de millimètre par planche et
  par créneau qui l'arrose, au prix de la surface mouillée de l'application,
  et au moins un litre — ; le manque pour une autre raison garde son seuil
  d'un litre ; le calcul du manque, la ligne de budget et les parts ne
  changent pas. Contrat précisé avant le code, deux tests rouges d'abord (les
  chiffres de la ferme, la ferme de test du moteur). PR #164 fusionnée et
  déployée le 10 octobre 2026 ; recette sur le site faite le jour même, la
  note absente (ci-dessus).

### Vérifié (recette de la part réservée)

- **La part réservée vérifiée sur le site déployé** (point ouvert 36, 10
  octobre 2026, par l'assistant dans le Chrome du porteur sur son « reprends
  le travail », le constat à l'assistant et le jugement au porteur ; cinquième
  recette de `docs/recette-planning.md`) : pénurie fabriquée sur la semaine du
  5 au 11 octobre, forage indisponible et minimum de sécurité relevé à 16 puis
  20 m³ ; à 50 % puis 28 % de part, chaque planche des quatre tunnels reçoit
  sa fraction, la dernière examinée comprise, la somme des créneaux ne dépasse
  pas le budget, la réserve s'arrête exactement à son minimum, la ligne de
  budget dit « part réservée : normale 50 % » puis « 28 % ». La note du manque
  d'eau s'affiche à 28 % pour 0,002 m³ qui sont un résidu d'arrondi des
  créneaux à la seconde entière, sous un libellé qui nomme une autre cause :
  point ouvert 41, au jugement du porteur. Trois recalculs en 1,83 à 2,50 s ;
  données remises en état par l'écran, plan du matin retrouvé. La clôture de
  la 3.5 reste au porteur. PR #163, de registres seule, fusionnée et déployée
  le 10 octobre 2026.

### Vérifié (recettes des points 4 et 7)

- **Règle 3.3.1 vérifiée sur le site déployé** (point ouvert 4, 9 octobre 2026
  au soir, par l'assistant dans le Chrome du porteur sur son mot, le constat à
  l'assistant et le jugement au porteur) : semaine du 5 au 11 octobre,
  objectif « Toute la ferme » à 20 mm, ET0 de la semaine de 12,4 mm affichée
  « Information · hors calcul » ; sous abri, pluie à 0 et sans irrigation, le
  reste réel vaut l'objectif entier, 20 mm, là où l'ancienne règle aurait
  affiché 12,4 ; en plein champ, 23,2 mm de pluie réelle ramènent le reste à
  0 ; volumes justes, 0,32 m³ pour 16 m² mouillés et 0,64 m³ pour 32 m².
  Aucune donnée modifiée.
- **Retrait d'une pompe par défaut vérifié sur le site déployé** (reste du
  point 7, recette légère, même soir et même cadre) : la pompe habituelle de
  `gag1` retirée dans « Pompe habituelle du matériel », avis d'enregistrement,
  retrait conservé après rechargement complet de la page, les 33 autres
  matériels inchangés ; pompe remise ensuite et conservée. Point 7 fermé. PR
  #162, de registres seule, fusionnée et déployée le 9 octobre 2026.

### Vérifié (lecture des journaux de durée)

- **Journaux de durée du recalcul lus sur le site déployé** (point ouvert 34,
  9 octobre 2026 au soir, par l'assistant dans le Chrome du porteur sur son
  mot, les chiffres à l'assistant et le jugement au porteur) : trois recalculs
  à la demande sur la ferme — 164 planches, 9 propositions, instantané en
  cache — en 455 à 545 ms de calcul (`inputs` 275 à 315 ms, `engine` 0 ms,
  l'horloge du Worker ne bougeant pas pendant le calcul pur) et 498 à 577 ms
  de ré-affichage (`dashboards` 381 à 425 ms), soit 1 653 à 1 826 ms
  d'invocation pour 407 à 600 ms de CPU, 2,3 s vus du navigateur ; aucune
  phase longue ni variable, le 3 s à 45 s du 5 octobre non reproduit.
  Actualisation forcée depuis OTF : 429 sur `/bedList` au bout de 1,2 s, repli
  sur le cache, 1 694 ms de page. Cause encore à nommer ; piste de la lecture
  OTF en direct au moment du clic, à surveiller dans les mêmes journaux ; le
  porteur tranche le soir même : attendre une occurrence, aucune correction
  avant. Guide de lecture de `docs/publication.md` corrigé sur ce qui a été
  vu. PR #161, de registres seule, fusionnée et déployée le 9 octobre 2026.

### Ajouté (journaux de durée)

- **Chaque calcul de la semaine et chaque affichage de la page écrivent leurs
  durées** (point ouvert 34, mesure décidée par le porteur le 9 octobre 2026,
  avant toute piste moteur) : une ligne JSON `planning_calculation_completed`
  par calcul — déclencheur, saison, semaine, source de l'instantané, nombres
  de planches et de propositions, millisecondes entières par phase
  (`snapshot`, `inputs`, `needs`, `arbitration` sous arbitrage validé,
  `engine`, `save`, `reread`) et total — et une ligne `irrigation_page_loaded`
  par affichage (`snapshotAndLists`, `dashboards`, `needs`, total), sans
  identifiant de personne, de nom de planche, de jeton ni de cookie.
  Chronomètre à horloge injectable dans `lib/adapters/stopwatch.ts` ; dans un
  Worker Cloudflare, l'horloge n'avance qu'aux entrées-sorties, le calcul pur
  se lit dans le temps CPU de l'invocation. Règle au contrat du planning avant
  le code, deux tests rouges d'abord ; guide de lecture pas à pas dans
  `docs/publication.md`, « Lire les journaux du Worker ». PR #160 fusionnée et
  déployée le 9 octobre 2026.

### Modifié (dépôt)

- **Trois décisions du porteur le 9 octobre 2026** sur les points en attente
  de son jugement : D-037, en pénurie la part attribuée à une planche lui est
  réservée, le créneau d'une autre ne peut pas la consommer ; D-038, le manque
  d'eau reste calculé planche par planche et l'écart avec « demandé moins
  placé » sera expliqué à l'écran ; D-039, l'historique compte un objectif à
  partir de son jour de pose, comme le tableau des besoins. Ses autres
  réponses du même jour : points 33 et 35 à corriger (cette PR) ; point 31
  dans la 3.7 ; point 34 mesuré par des journaux côté serveur, lecture à lui
  expliquer pas à pas ; recette du point 4 par l'assistant, sur une planche
  dont l'objectif est relevé au-dessus de l'ET0 puis remis, sans toucher à
  l'ET0 ; points 3, 17 et 18 cochés ; clôture de la 3.5 après les points 33,
  35 et 36 ; place de l'extension 5 bis confirmée après la 3.7 et avant la
  3.8 ; 3.7 ensuite, sur son mot.
- **Décision D-036 du porteur le 9 octobre 2026** sur le point 39 :
  l'historique somme l'objectif d'une période sur les journées-planche
  couvertes, comme le tableau des besoins ne demande plus la semaine entière
  depuis D-034. Deux consignes de travail reçues le même jour, inscrites dans
  `AGENTS.md` et la roadmap : chaque compte rendu de PR situe l'avancement sur
  la roadmap ; la 3.8 ne commence qu'après un avertissement explicite au
  porteur, la 3.5 et la 3.7 terminées, parce qu'il veut la vérifier lui-même
  de fond en comble.
- **Quatre décisions du porteur le 9 octobre 2026** sur les points en attente
  de son jugement : D-032, sous abri la pluie vaut zéro dans toutes les vues,
  l'historique par périmètre compris ; D-033, un besoin fixé à la main rend
  une planche planifiable sans objectif ; D-034, un objectif posé en cours de
  semaine vaut pour ses jours restants ; D-035, la limite de prélèvement d'une
  ressource couvre tout ce qu'elle fournit, apports à une réserve compris. Les
  quatre corrections suivent dans la même PR, pour un seul déploiement : PR
  #153 fusionnée et déployée le 9 octobre 2026.
- **Demande du porteur consignée dans la roadmap** le 9 octobre 2026 : des
  alertes météo paramétrables selon des critères renseignés par l'utilisateur,
  par exemple une notification quand la température minimale prévue descend
  sous 5 °C. Section 5 bis, ligne du tableau d'état et place proposée dans
  l'ordre d'exécution (17, après la 3.7, les étapes suivantes décalées d'un
  rang), à décider par lui ; ce qui existe déjà et ce qu'un contrat devra
  trancher y sont relevés. Aucun code modifié.
- **Trois décisions du porteur le 5 octobre 2026 au soir** : D-028, le
  planning expose les faits annoncés — pluie prévue, seuil, reste — et
  l'utilisateur décide, la règle R2 et le seuil restent (point ouvert 29
  fermé) ; D-029, le réglage R1 « heure du recalcul quotidien » est retiré, le
  recalcul du matin suivant la météo à 06 h 15 (point 32, PR #136 fusionnée et
  déployée le 8 octobre 2026, recette faite le soir même) ; D-030, un créneau
  refusé — ce matériel, à ces heures — est exclu des calculs suivants de la
  semaine, le besoin restant placé ailleurs (point 31 ; contrat corrigé, le
  moteur ne lit pas encore les refus, mise en œuvre dans la 3.7). Registres et
  contrat seuls.
- **Ancien site OpenAI Sites supprimé, décision D-016 et sous-tranche Q0
  closes** le 3 octobre 2026 : après quatorze jours sans incident sur
  Cloudflare, le porteur a supprimé le site depuis son compte ChatGPT ;
  l'ancienne adresse répond 404. Registres, contrat de migration et procédure
  de publication à jour. Aucun code modifié.
- **Le job « Parcours navigateur » est requis par la protection de `main`**
  depuis le 2 octobre 2026 (D-026, point ouvert 21 fermé) : une PR aux
  parcours rouges ne se fusionne plus, la garde de `main` garantit ce que le
  déploiement demande. `AGENTS.md` nomme les trois jobs. Aucun code modifié.

### Modifié (outillage)

- **vinext 1.0.0**, depuis 1.0.0-beta.10 : `vinext dev` relaie désormais vers
  `vite dev` et refuse `--hostname` ; la commande de démarrage des parcours
  navigateur passe à `--host`. Remplace la PR Dependabot #116. Aucun code du
  logiciel modifié. **Constaté** : les alertes de vulnérabilité sur `undici`
  et `ws` tiennent aux épinglages de `pnpm-workspace.yaml`, pas seulement à
  Wrangler (point ouvert 20).
- **Dépendances du 1er octobre 2026**, six PR Dependabot fusionnées par le
  porteur, une à la fois : `@cloudflare/workers-types` 5.20260927.1 (#117),
  `next` 16.3.6 (#119, correctif de sécurité de `next/og`, que le logiciel
  n'utilise pas), `@vitejs/plugin-react` 6.1.1 (#81), `@types/node` 22.20.4
  (#78), `actions/upload-artifact` 7 (#118) et **TypeScript 6.0.3** à la
  racine et dans les deux Workers (#79), examinée avant fusion : aucune option
  retirée dans nos `tsconfig`, aucun avertissement de typescript-eslint.
  Aucun code du logiciel modifié ; les trois jobs de la CI verts sur chaque
  PR, `main` redéployée après chaque fusion. **Constaté** : la protection de
  `main` n'exige pas le job « Parcours navigateur » (point ouvert 21).
- **Épinglages d'`undici` et de `ws` dans `pnpm-workspace.yaml`** (point
  ouvert 20 fermé) : celui de `ws` 8.18.0 est retiré, miniflare et le greffon
  Vite demandant eux-mêmes 8.21.0 ; celui d'`undici` passe de 7.24.8 à 7.29.1
  et porte désormais sa raison et sa condition de retrait. Posés le
  1er septembre 2026 sans raison écrite, ils ramenaient le miniflare du
  Wrangler le plus récent aux versions du plus ancien, quand la racine et le
  Worker des alertes n'avaient pas le même ; les trois `package.json`
  déclarent aujourd'hui le même. Aucun code du logiciel modifié ; contrôles
  complets, parcours compris. **Attendu** : vingt-trois alertes de
  vulnérabilité fermées à la fusion, onze transitives restantes.
- **Dépendances du 8 octobre 2026** : `knip` 6.39.0 (#142, fusionnée par le
  porteur), puis, en une seule PR du dépôt pour un seul déploiement, les
  quatre autres PR Dependabot du 7 octobre — `eslint-config-next` 16.3.8
  (#139), `drizzle-orm` 0.45.3 (#140), `vite` 8.3.2 (#141), `vinext` 1.0.1
  (#143) — et **`next` 16.3.8**, correctif de sécurité (sept avis, dont une
  SSRF haute dans l'optimisation d'images), PR #147 de Dependabot ; PR #148
  fusionnée et déployée le soir même. Aucun code du logiciel modifié ;
  contrôles complets, parcours compris. **Constaté à la fusion** : douze
  alertes `next` fermées, treize alertes de développement restantes ;
  Dependabot a fermé seul ses cinq PR.

### Modifié (tests)

- **Les invariants de la ferme de test du moteur** (9 octobre 2026, avec le
  point 36) : l'espacement ne compte que les planches qui commandent le
  matériel, comme le contrat (D-025), l'invariant étant plus strict ; un
  invariant de budget vérifie que la somme des volumes d'une chaîne ne dépasse
  jamais son budget (D-037) ; la ferme accepte des planches de bord arrosées
  sous la part R13 (`edges`).
- **La ferme de test du moteur de planning vit dans
  `tests/support/planning-fixtures.ts`** (9 octobre 2026) : constantes, ferme
  aux chiffres de la ferme réelle, aides de lecture d'un plan et invariants du
  contrat sortent de `tests/planning-engine.test.ts`, à 594 lignes comptées
  pour une limite de 600, exportés tels quels ; le fichier de tests garde ses
  tests et le budget de temps du calcul. Aucune ligne de test ni de code du
  logiciel modifiée ; restructuration seule, avant le correctif du point 36,
  dont les tests iront dans un fichier neuf.
- **Le test de performance du planning tolère deux secondes** (décision
  D-027, point ouvert 23 tranché, 4 octobre 2026) : la limite de 1 000 ms de
  temps réel a rougi quatre fois en deux jours sur les machines de GitHub,
  1 004 à 1 022 ms, deux fois sur `main` avec déploiement sauté. Le calcul
  dure 580 à 650 ms sur le poste du porteur, environ 1,6 fois plus sur la
  CI ; l'échauffement n'y change que 8 %. Limite portée à 2 000 ms, constante
  nommée, le test étant une garde contre une régression de complexité et non
  une mesure de confort. Roadmap et contrat du planning portent la nouvelle
  preuve de fin ; l'allègement de `minimumLevel` devient le point ouvert 28.
  Aucun code du logiciel modifié.

### Corrigé (persistance)

- **L'ordre des journaux et des révisions dépendait d'un identifiant tiré au
  sort** (point ouvert 27, 4 octobre 2026) : les lectures où la dernière
  révision fait foi, journal des réglages du planning, objectifs hydriques
  de la semaine et leur histoire rejouée, limites journalières, limites de
  prélèvement des ressources, départageaient deux lignes de même
  `created_at`, posé à la milliseconde, par `id`, un UUID ; le domaine des
  besoins faisait de même en remettant les révisions en ordre. Deux
  enregistrements dans la même milliseconde sortaient dans un ordre
  aléatoire : le run de `main` lancé par la fusion de la PR #130 a rougi
  ainsi sur un test juste, déploiement sauté. Le départage se fait par
  `rowid`, l'ordre d'insertion, et le domaine trie de façon stable sans
  l'identifiant (`docs/revision-order-contract.md`). Cinq tests posent
  l'égalité de milliseconde, tous rouges avant la correction. Schéma,
  migrations et écritures inchangés. **Constaté**, non corrigé : les ordres
  d'affichage départagés par l'identifiant, placements, liaisons,
  historique, où rien ne fait foi.

### Corrigé (irrigations)

- **L'historique compte un objectif à partir de son jour de pose** (point
  ouvert 40, décision D-039 du 9 octobre 2026) : le résumé « Par périmètre »
  et les cumuls par série relisaient les objectifs par semaine, un objectif
  posé un mercredi valant pour toute sa semaine dès le lundi, quand le tableau
  des besoins ne le compte, depuis D-034, qu'à partir de son jour civil :
  35 mm lus là où la 3.3 lit 25. La règle vit désormais en un seul endroit,
  `goalRevisionFirstDate` dans `lib/domain/hydric-goal-revisions.ts`, appelée
  par les besoins et par l'historique : un objectif compte dans sa semaine à
  partir de son jour de pose en heure de Paris, dès le lundi s'il reprend
  automatiquement la semaine précédente, jamais pour une semaine déjà passée ;
  les semaines suivantes le comptent dès le lundi. L'historique ne départage
  plus deux révisions de la même milliseconde par l'identifiant (contrat de
  l'ordre des révisions). Règle au contrat des séries, test rouge d'abord. PR
  #159 fusionnée et déployée le 9 octobre 2026.
- **Modifier une irrigation planifiée ne compte plus son ancien volume dans la
  limite journalière** (point ouvert 13) : à la modification d'une irrigation
  planifiée et non démarrée, la garde de la limite journalière (2.8) comptait
  l'ancien volume planifié en plus du nouveau et pouvait refuser une
  modification qui tenait dans la limite ; la validation hydraulique, elle,
  excluait déjà l'irrigation modifiée. La modification est jugée comme une
  création, son propre volume planifié retiré du journal du jour : seul le
  volume modifié est comparé à la limite. Règle au modèle de données, trois
  tests de persistance rouges d'abord. PR #155 fusionnée et déployée le 9
  octobre 2026.
- **L'objectif d'une période se somme sur les journées-planche couvertes**
  (point ouvert 39, décision D-036 du 9 octobre 2026) : le résumé « Par
  périmètre » et les cumuls par série ne calculaient l'objectif, donc l'écart,
  que si un objectif couvrait chaque jour de chaque planche ; une période
  commencée avant le premier objectif de la ferme lisait « objectif
  indisponible ». L'objectif se somme désormais sur les journées-planche
  couvertes, pondéré par la surface ; une journée-planche sans objectif compte
  zéro, sans être une donnée manquante ; seule une période sans aucune
  journée-planche couverte est sans objectif ni écart. La carte « Objectif »
  affiche le nombre de journées-planche couvertes ; l'avertissement
  « incomplet, l'écart n'est pas calculé » est retiré. Règle au contrat des
  séries, tests rouges d'abord. PR #154 fusionnée et déployée le 9 octobre
  2026.
- **Sous abri, la pluie du périmètre vaut zéro dans l'historique** (point
  ouvert 11, décision D-032 du 9 octobre 2026) : le résumé « Par périmètre »,
  écrit avant que l'abri n'existe, comptait la pluie extérieure sur toute
  surface, à l'inverse du tableau des besoins, du planning et de la vue « Par
  série ». La pluie réelle d'un périmètre est pondérée par la surface de ses
  planches, zéro sur celles d'un jardin sous abri : un périmètre entièrement
  sous abri lit 0 mm, explicite et complet ; un périmètre mixte lit la pluie
  extérieure au prorata de sa surface de plein champ ; l'écart suit. Règle au
  contrat des séries, test rouge d'abord. PR #153 fusionnée et déployée le 9
  octobre 2026.
- **Un objectif posé en cours de semaine vaut pour ses jours restants** (point
  ouvert 16, décision D-034 du 9 octobre 2026) : la 3.3 ne tenait l'objectif
  d'une semaine pour applicable que s'il couvrait ses sept jours ; un premier
  objectif posé un mercredi laissait la semaine « sans objectif » et le
  planning sans proposition. La demande de la semaine est la somme des
  septièmes de l'objectif sur les jours qu'il couvre ; seule une semaine sans
  aucun jour couvert est sans objectif, et les jours sans objectif ne sont pas
  une donnée manquante. Règle au contrat des besoins, test rouge d'abord. PR
  #153 fusionnée et déployée le 9 octobre 2026.
- **La limite de prélèvement d'une ressource compte aussi ses apports à une
  réserve** (point ouvert 38, décision D-035 du 9 octobre 2026) : la
  vérification de disponibilité d'une origine de pompe ne comptait dans la
  limite du jour que les prélèvements directs, quand le planning y compte
  aussi ce que la ressource verse dans une réserve ; elle appelle désormais la
  même fonction du domaine. Règle au contrat hydraulique, test rouge d'abord.
  PR #153 fusionnée et déployée le 9 octobre 2026.
- **La limite de prélèvement d'une ressource se juge au jour de la ferme**
  (point ouvert 14, 9 octobre 2026) : `resolvePumpOriginAvailability` prenait
  le jour d'un créneau et des prélèvements déjà faits en UTC ; un créneau de
  0 h 30 heure de Paris était compté la veille pour la période de
  disponibilité, la limite en vigueur et les prélèvements du jour, à l'inverse
  du planning (D-004). Règle écrite au contrat hydraulique, test du domaine
  rouge d'abord, jour pris dans le fuseau de la ferme ; appelants inchangés.
  PR #152 fusionnée et déployée le 9 octobre 2026.
- **Le démarrage et la reprise refusent un volume invérifiable sous une
  limite** (point ouvert 24, 9 octobre 2026) : la garde du démarrage ne
  jugeait que le volume connu, nul quand toutes les planches sont inconnues ;
  une aspersion planifiée avant la limite, dont une planche n'a pas de
  passe-pied renseigné, démarrait sous une limite activée entre-temps. Règle
  précisée au contrat de la surface mouillée, tests de la garde rouges
  d'abord, le jour limité cherché en un seul endroit du domaine
  (`firstLimitedDay`), que la garde à la création appelle aussi sans changer
  de comportement. PR #151 fusionnée et déployée le 9 octobre 2026.
- **Une irrigation planifiée ou démarrée au volume invérifiable sous une
  limite journalière n'était pas refusée** (point ouvert 12, 4 octobre
  2026) : la garde de la création rendait le texte du refus au lieu de le
  lancer, et « Planifier » enregistrait l'irrigation en l'affichant en
  avertissement ; la validation d'une proposition du planning, elle, lisait
  le message et refusait. La garde lève désormais
  `IrrigationDailyLimitExceededError`, rendue en échec par l'action et en
  refus par la validation, qui n'a plus à écouter un message. Contrat
  précisé ; quatre tests de persistance, le premier en échec avant la
  correction. Rien ne change dans l'interface ni dans `db/`. **Constaté** :
  la garde du démarrage ignore encore le volume inconnu (point ouvert 24),
  et le parcours P10 à 390 px manquait d'eau un dimanche soir dans la suite
  complète des parcours (point 25, corrigé le soir même par la PR #130).

### Corrigé (planning)

- **La part réservée en pénurie et la note du manque d'eau** (9 octobre 2026,
  point ouvert 36, D-037 et D-038) : en pénurie, la fraction attribuée à une
  planche lui est réservée — un registre des parts par chaîne d'eau
  (`lib/domain/planning/shares.ts`), le créneau borné à ce que ses parts
  paient, son débordement pris sur l'eau non attribuée puis sur les parts de
  ses propres planches, ce qu'une planche ne peut pas recevoir libéré en fin
  de tour et redistribué par la conduite ; la dernière planche examinée reçoit
  sa part comme la première. Motif de dose « la part de la semaine réservée à
  ses planches », contrainte « part de la semaine atteinte, le reste est
  réservé aux autres planches » ; la ligne du budget dit « part réservée ».
  Sous les cartes, une note chiffre l'écart entre demandé, placé et manque
  d'eau — l'eau placée sans couvrir de besoin compté, le manque pour une autre
  raison que l'eau —, le calcul du manque ne changeant pas. Contrat d'abord,
  tests rouges d'abord. PR #158 fusionnée et déployée le 9 octobre 2026.
- **La pompe nomme ce qui la tenait, et l'espacement l'emporte sur la pluie
  dans le motif du moment** (point ouvert 33) : le motif « pompe saturée avant
  21:47 : aucun » lisait les occupants de la pompe une milliseconde avant le
  départ, dans le creux d'une minute entre deux vagues ; un créneau repoussé
  au samedi par l'espacement R7 disait « après la pluie prévue ». La
  contrainte limitante nomme désormais les matériels qui tenaient la pompe au
  départ voulu, ou ceux qui la prennent à l'heure de fin, lus au moment du
  conflit ; le motif du moment reste celui qui a fixé le jour, « plage
  horaire » ne se disant que si rien d'autre n'a contraint. Contrat précisé,
  deux tests rouges d'abord. PR #156 fusionnée et déployée le 9 octobre 2026.
- **La coupe sous limite journalière porte son nom** (point ouvert 35,
  scénario 4 du contrat) : la pénurie bornait le budget au reste de limite
  journalière des seuls jours limités et nommait la coupe « stock et
  ressources insuffisants ». Le motif est « limite journalière » quand c'est
  elle qui laisse moins que l'eau, le résumé du plan le dit (« Ce que la
  limite journalière ne laisse pas placer »), et dès qu'un jour de l'horizon
  est sans limite, la limite ne borne plus le budget de la semaine, ce jour
  prenant ce que ses plages et la pompe permettent, la limite restant vérifiée
  créneau par créneau. Contrat précisé, deux tests rouges d'abord ; un test du
  point 26 aligné. Même PR.
- **Un besoin fixé à la main rend la planche planifiable sans objectif**
  (point ouvert 15, décision D-033 du 9 octobre 2026) : le moteur testait
  l'objectif avant le remplacement manuel et disait « non planifiable : aucun
  objectif applicable » une planche que la faisabilité 3.4 sert déjà. Le
  remplacement manuel tient lieu d'objectif ; seule une planche sans objectif
  ni besoin manuel reste non planifiable. Contrat du planning aligné, test
  rouge d'abord. PR #153 fusionnée et déployée le 9 octobre 2026.
- **Un arbitrage vide ne s'impose plus au moteur** (point ouvert 26, 9 octobre
  2026) : quand une décision d'arbitrage existait encore sans qu'aucun niveau
  soit validé, le service transmettait une liste vide que `applyShortage`
  tenait pour un arbitrage, sautant la conduite en pénurie R9 ; les budgets
  des réserves et des ressources ne bornaient plus les cibles. Règle écrite au
  contrat du planning, test du moteur rouge d'abord, correction dans le
  domaine ; service inchangé. PR #150 fusionnée et déployée le 9 octobre 2026.
- **Budget du test de performance du planning ramené à 500 ms** le 8 octobre
  2026 (D-031, point ouvert 28) : après la correction du 5 octobre, le job
  « Application » mesure 101 ms sur les machines de GitHub et le poste du
  porteur 209 à 237 ms ; la limite, cinq fois la mesure de la CI, reste une
  garde de complexité et non une mesure de confort. Constante du test, contrat
  du planning et roadmap ; PR #144 fusionnée et déployée le soir même.
- **Calcul du planning quatre fois plus rapide** le 5 octobre 2026 au soir
  (point ouvert 28) : le profil montrait 73 % du temps dans la projection de
  la réserve, à construire un formateur de fuseau horaire neuf à chaque
  rupture ; `lib/domain/water-management.ts` en construit un par fuseau et par
  usage, une fois. La grande ferme de test passe de 788 à 1 052 ms à 209 à
  237 ms sur le poste du porteur, pour le même plan ; un test garde que deux
  fuseaux restent deux fuseaux. Aucune règle métier touchée, budget D-027
  inchangé ; 101 ms sur la machine de la CI le soir même. PR #138 fusionnée et
  déployée le 8 octobre 2026, point 28 fermé.
- **Réglage R1 « heure du recalcul quotidien » retiré** le 5 octobre 2026 au
  soir (D-029, point ouvert 32) : il affichait « recalcul à 06:30 » sans agir,
  le recalcul du matin suivant la synchronisation météo à 06 h 15. Retiré du
  contrat, des réglages, de la présentation et du formulaire ; le pli
  « Réglages du planning » dit que le recalcul du matin suit la météo et ne se
  règle pas, la numérotation R2 à R13 est conservée ; un enregistrement qui
  porte encore l'heure se lit sans elle, prouvé par un test de persistance ;
  aucune migration. PR #136 fusionnée et déployée le 8 octobre 2026 ; recette
  faite le soir même sur la version déployée, sur ordinateur et à 390 px : pli
  ouvert d'un clic, aucun champ R1, note affichée, aucun débordement ; point
  32 fermé.
- **La garde de la réserve était inopérante avec un minimum de sécurité à 0**
  (point ouvert 19, seconde recette du 29 septembre 2026) : la projection qui
  juge un créneau n'est plus bornée par zéro, seulement par la capacité, et
  court du début du créneau à la fin de l'horizon ; un créneau qu'attendre
  l'apport ne sauve pas est raccourci par bissection à la plus longue durée
  que la réserve accepte, sinon refusé « réserve au minimum » ; le niveau
  affiché reste le niveau physique, borné par zéro. Test sur les chiffres de
  la ferme — 30 m³, 0,511 m³/h, minimum 0 — qui échouait avant la correction
  (48,51 m³ tirés la première nuit pour 39,78 disponibles) ; l'invariant de
  la réserve lit la projection non bornée et peut échouer. Règle précisée
  dans `docs/planning-contract.md` (point 5 « L'eau », note « La garde de la
  réserve »). **Attendu sur la ferme** : les vagues des blocs décalées aux
  nuits suivantes au rythme du forage ; une irrigation déjà planifiée qui
  dépasse le stock fait refuser les créneaux qui précèdent ce manque,
  « réserve au minimum de sécurité au moment voulu ». **Constaté** en jouant
  les parcours à 23 h 06 : P10 dépend de l'heure entre 23 h 00 et 23 h 41,
  sans rapport avec la correction (point ouvert 22). Troisième recette
  après fusion et déploiement.
- **Deux cartes pouvaient porter le même nom** (« Proposition p-12 » du
  calcul refusé et du nouveau calcul, les numéros repartant de p-1 à chaque
  calcul) : une carte validée ou refusée relue avec un calcul plus récent
  porte la date de son calcul, dans son nom et sous le matériel —
  « Proposition p-12 du calcul du 29/09/2026 19:51, gag11 ». Date lue par
  jointure (`calculatedAt`), règle pure `earlierCalculationDate` testée,
  parcours P10 étendu d'un recalcul.

### Corrigé (parcours navigateur)

- **P9 cliquait l'onglet « Par série » avant que la page n'ait repris la main
  après son rechargement** (point ouvert 37, 5 octobre 2026) : une fois sur
  vingt-quatre dans la suite complète sur le poste du porteur, jamais sur la
  CI, la trace montrant les modules de la page encore en chargement 0,3 s
  après le clic. Corrigé le 8 octobre 2026 : le clic passe par `ouvrirParClic`
  jusqu'à ce que l'onglet soit sélectionné ; l'aide et le contrat des parcours
  disent qu'un rechargement remet le parcours dans la situation du premier
  clic. Les parcours P1, P4 et P6, qui rechargent aussi la page, ont été
  vérifiés : P1 attend que son minuteur avance avant de cliquer, preuve
  équivalente ; P6 ne fait que lire ; P4, dont le premier geste pouvait être
  de feuilleter l'historique, ouvre et ferme d'abord la bulle d'aide, comme P7
  à son départ, corrigé dans la même PR. Suite complète 24 sur 24 réussis en
  local ; PR #145 fusionnée et déployée le soir même.
- **P10 à 390 px manquait d'eau un dimanche soir dans la suite complète des
  parcours, sans changement du logiciel** (point ouvert 25 : en local et en
  CI le 4 octobre 2026) : P7 laissait dans la base partagée une décision
  d'arbitrage — servir N01 seule parmi les sept planches, l'objectif que P10
  avait laissé sur la semaine courante leur donnant à toutes un besoin — que
  le recalcul de la faisabilité n'invalide que si l'eau suffit ; un dimanche
  soir, l'eau mobilisable d'ici minuit ne suffisant plus, la planche de P10
  restait « Non retenue lors de l'arbitrage manuel » et le plan n'avait rien
  à proposer. P10 pose et retire désormais son objectif sur les deux
  semaines ; P7 fait recalculer la faisabilité après sa remise en état et
  vérifie que son arbitrage est déclaré « plus applicable ». Règle ajoutée à
  `docs/browser-journeys-contract.md`. Aucun code du logiciel modifié.
  **Constaté** en relisant le moteur : une décision existante mais plus
  validée est passée au moteur comme un arbitrage vide, qui saute la conduite
  de pénurie (point ouvert 26).
- **P10 échouait de 23 h 00 à 23 h 41, sans changement du logiciel** (point
  ouvert 22 : en local le 2 octobre 2026, en CI le 3) : à moins d'une heure de
  la fin de la plage ouverte jusqu'à 23 h 59, le moteur propose un créneau du
  jour raccourci à la plage, et la première carte n'était plus celle des 10 mm
  attendus. Le parcours lit désormais la première carte à la dose entière, ou
  la carte raccourcie avec son motif quand le calendrier n'en offre pas
  d'autre. Règle ajoutée à `docs/browser-journeys-contract.md`. Aucun code du
  logiciel modifié.
- **P4 et P5 échouaient à 390 px depuis le 1er octobre 2026, sans changement
  du logiciel** : P4 ne regardait que la première page de l'historique alors
  que les parcours précédents laissent seize irrigations dans la semaine,
  douze par page, et que son irrigation commence à la même minute que celle
  de P3 ; P5 lisait l'horloge à chaque saisie, et une minute écoulée
  changeait le débit attendu (1,059 devenu 1,057 m³/h). Les parcours
  relèvent désormais un seul « maintenant » (P2, P3, P4, P5, P9) et P4
  feuillette l'historique jusqu'à sa fiche (`trouverLaFiche`). Deux règles
  ajoutées à `docs/browser-journeys-contract.md`. Aucun code du logiciel
  modifié.

### Vérifié

- **Quatrième recette réelle du planning, 5 octobre 2026 au soir, la pénurie
  fabriquée** (`docs/recette-planning.md`) sur le mot du porteur, données
  expérimentales remises en état : forage indisponible, minimum de sécurité
  à 20 puis 40 m³, limites de prélèvement et journalière à 10 m³/jour, R2 à
  0 %. La garde de la réserve tient sur la ferme — jamais sous le minimum,
  0,001 m³ quand il vaut 0, 20,00 et 40,00 exactement quand il est relevé —,
  le stock est consommé au litre près, les vagues sont décalées au rythme du
  forage, aucun jour limité ne dépasse 10 m³ : point ouvert 19 fermé.
  **Révélé** (points ouverts 34 à 36) : le temps de calcul sur le site varie
  de 3 s à plus de 45 s pour le même état ; sous limite journalière, la
  coupe est nommée « stock et ressources insuffisants » et la cible ignore
  le lundi sans limite ; la part égale est une cible, la dernière planche
  examinée reçoit 0 %, et « Manque d'eau » ne vaut pas « demandés moins
  placé ». Aucun code modifié.
- **Troisième recette réelle du planning, 5 octobre 2026, sur la version
  déployée** (`docs/recette-planning.md`) : recalcul du matin et lundi
  d'une nouvelle semaine constatés, recalcul à la demande en 2 s, refus et
  carte datée vérifiés, 37 créneaux rejoués à la main sur la réserve,
  jamais sous 0, « Manque d'eau 0,00 » vrai. La pénurie reste hors
  d'atteinte cette semaine : la garde (point ouvert 19) n'est prouvée que
  par le test des chiffres de la ferme. **Révélé**, au jugement du porteur
  (points ouverts 29 à 33) : le seuil de planification efface le plein
  champ du plan sans trace après 1,5 mm de pluie prévue en plus ; la
  réserve part de l'observation telle quelle, sans l'apport des jours
  écoulés ; une proposition refusée revient à l'identique ; le réglage R1
  n'agit pas ; deux motifs inexacts. Aucun code modifié.
- **Seconde recette réelle du planning, 29 septembre 2026 à 21 h 20, après
  la portée (R13, PR #114)** : un créneau de 2 h par bloc, 69,243 m³ pour
  92,661 mobilisables au lieu de 130,956, blocs 3, 8 et fleurs 3 servis,
  motifs « portée » et « sous la dose minimale », temps de pompage manquant à
  zéro, calcul en 3 s. **Révélé** : la garde de la réserve est inopérante avec
  un minimum de sécurité à 0 — 21,12 m³ tirés d'une réserve à sec la nuit de
  mercredi, « manque d'eau 0,00 » (point ouvert 19) ; corrigée le 2 octobre
  2026, troisième recette après fusion. Aucun code modifié.

- **Interface du planning 3.6 close le 29 septembre 2026** : recette réelle
  sur la ferme (`docs/recette-planning.md`) — calcul en 4 s, ajustement
  validé jusque dans les irrigations à venir, refus, annulation, 390 px sans
  débordement. **Le moteur 3.5 attendait une décision**, tranchée le soir
  même (D-025) : sur les rampes de
  bloc à profil, la règle R11 sur-arrose le centre, vide la réserve et
  laisse trois blocs sans créneau ; question R13 posée au porteur, deux
  défauts d'explication consignés (points ouverts 17 et 18). Aucun code
  modifié.

- **Extension séries 5.1 close le 29 septembre 2026** : recette réelle passée
  sur trois séries de la ferme (`docs/recette-series.md`), périodes égales
  à celles d'Ouvre ta ferme, cumuls égaux à ceux des planches. Corrigé le jour
  même : la ligne d'une planche affichait une pluie partielle comme un total ;
  elle ne montre plus la pluie que complète.

- **Étape 5.0 close le 29 septembre 2026** : recette réelle passée sur la
  ferme après la mise en ligne de la seconde PR — une aspersion d'une heure
  sur le tunnel 1 à 1,28 m³ sur 128 m² mouillés, un goutte-à-goutte d'une
  heure sur gag1 à 0,924 m³ sur 66 m², les deux recalculés à la main, et les
  vingt-deux irrigations antérieures au même volume qu'avant, et la lecture à
  390 px faite dans un cadre de cette largeur : aucun débordement, détail des
  irrigations en une colonne avec sa ligne « Surface mouillée ».

### Ajouté (portée du matériel, moteur de planning)

- **R13, la portée d'un matériel** (D-025). Une planche arrosée à moins de
  50 % du débit le plus fort d'un matériel ne commande pas son arrosage : ni
  référence de dose, ni « un arrosage par jour », ni espacement, pour les
  propositions comme pour les irrigations réelles ; son eau reste comptée,
  son reste est affiché « portée du matériel insuffisante ». La planche la
  mieux arrosée fixe la dose : une rampe à profil tourne une fois pour son
  centre et ne revient pas pour ses bords. Réglable à l'écran.

### Corrigé

- Le motif d'un reste sans cause dit désormais la vraie cause — portée du
  matériel, dose sous le minimum qui attend, espacement, plus de plage —
  et non « temps de pompage » par défaut ; le niveau projeté de la réserve
  sur une proposition est celui du plan fini, et l'accesseur du niveau à un
  instant rendait l'heure du minimum au lieu du niveau.

### Ajouté (interface du planning, en cours)

- **L'écran « Planning de la semaine »** (3.6). Le dernier calcul avec son
  déclencheur et ses hypothèses, six cartes de résumé, le budget d'eau par
  chaîne, les sept jours avec leurs propositions : créneau, matériel, dose,
  volume ou « volume inconnu », pompe ou « non vérifiée », statut, et d'un
  clic la justification et les planches avec leur besoin avant et après.
  « Valider », « Ajuster » — déplacer le début, réduire ou augmenter la dose,
  la durée suit — et « Refuser » par proposition ; « Valider les N
  propositions du jour » ; « Valider toute la semaine » ; « Ajouter un
  créneau à la main » qui ouvre le formulaire « Planifier ». La liste « Non
  placé » donne chaque planche non servie avec son motif. Les réglages R1 à
  R12 se règlent à l'écran, avec leur historique. Parcours navigateur P10 aux
  deux largeurs. Le moteur (3.5) attend encore sa recette réelle avec cet
  écran.

### Ajouté (moteur de planning, en cours)

- **Valider une proposition, refuser, calculer, régler, et le recalcul
  quotidien** (3.5, troisième PR). Une proposition validée devient une
  irrigation planifiée ordinaire par le circuit de « Planifier » : pompe
  vérifiée, limite journalière vérifiée, matériel et position tels qu'ils
  sont à cet instant — sinon « recalculez le plan » ; le registre retient
  l'irrigation créée. Les actions serveur valident une, plusieurs ou toutes
  les propositions données, chacune avec sa réponse. Le planning se
  recalcule chaque matin après la météo, exploitation par exploitation.
  Aucun écran ne les appelle encore : c'est l'interface du planning (3.6).

- **Le registre du planning et son service** (3.5, seconde PR, migration
  `0017`) : réglages avec leur journal, calculs, propositions avec leurs cinq
  statuts. Un calcul remplace les propositions non décidées du précédent et
  garde les décidées ; une proposition se décide une fois. Le service
  assemble les irrigations de la semaine, la météo, l'eau, les pompes, le
  matériel, les limites, les réglages et l'arbitrage validé, et fait tourner
  le moteur. Rien n'est encore affiché ni validable à l'écran.

### Corrigé

- Le fournisseur météo configuré utilisait une propriété de paramètre
  TypeScript que Node ne sait pas retirer : tout service lisant le tableau de
  bord de l'eau était intestable sous Node. Champ explicite, sans changement
  de comportement.

- **Le domaine du moteur de planning hebdomadaire** (3.5, première PR,
  `lib/domain/planning/`) : réglages R1 à R12 avec leurs valeurs de départ,
  plages horaires, demande par planche et par matériel, réserve et pompe dans
  le temps, limite journalière, pénurie selon les trois conduites et
  l'arbitrage 3.4, placement des créneaux avec justification et motif de
  chaque manque. Fonction pure et déterministe ; treize tests dont deux cents
  semaines d'invariants et une semaine de 138 planches en 330 ms. Rien n'est
  encore enregistré ni affiché.

### Ajouté (cadrage du planning)

- **Contrat du planning hebdomadaire** (`docs/planning-contract.md`, cadrage
  3.5.0, sans code), écrit le 29 septembre 2026 pour le porteur avec les
  chiffres de la ferme : ce que le planning propose, à partir de quoi, dans
  quel ordre, sous quelles contraintes opposables, comment il se conduit en
  pénurie, ce qu'il explique, ce qu'il ne fait jamais ; douze réglages, onze
  scénarios chiffrés, douze questions à trancher. Les douze tranchées par le
  porteur le jour même (D-024) : le cadrage est validé, le moteur commence.

### Ajouté (extension séries)

- **La vue « Séries » des cumuls** (5.1, troisième PR) : un commutateur « Par
  périmètre / Par série » dans « Cumuls et historique » ; une carte par série
  en cours ou terminée avec implantation, dernière récolte, planches, période
  observée, irrigation, pluie, objectif, écart et ET0, et son détail par
  planche ; les séries à venir à part ; les séries en bloc et sans
  implantation absentes mais comptées ; un message quand le plan de culture
  n'a pas été lu. L'export CSV gagne la colonne « Séries ». Le parcours P9
  joue le tout aux deux largeurs.

- **Les périodes d'occupation et les cumuls par série se calculent** (5.1,
  seconde PR) : implantation à la plus précoce des tâches de semis direct ou
  de plantation, réalisée si cochée sinon planifiée ; fin à la dernière
  récolte, réalisée sinon attendue ; à venir, en cours, terminée ; en bloc et
  sans implantation ignorées et comptées. Chaque série reçoit la totalité des
  millimètres de ses planches sur sa seule période ; les millimètres se
  pondèrent par la surface de planche occupée, les volumes s'additionnent sur
  la surface mouillée de chaque irrigation au prorata du linéaire ; pluie au
  pluviomètre sinon réanalyse, zéro sous abri, absente signalée ; objectif
  proratisé par jour, écart, ET0 à côté. Le service lit les irrigations par
  instants toutes saisons confondues et les objectifs de la saison et de la
  précédente. Rien n'est stocké, rien n'est encore affiché.

- **Le connecteur lit le plan de culture** (5.1, première PR,
  `docs/series-contract.md`) : cinq routes `GET` de plus dans la liste
  blanche — interventions, espèces, séries avec leurs mises en culture,
  emplacements, tâches —, mêmes règles de rythme et de pages, jamais de
  paramètre non écrit dans le code, refus d'une lecture au-delà du plafond de
  pages. L'instantané de la saison porte désormais `cropPlan` : séries et
  espèces nommées, emplacements en mètres, tâches de semis direct et de
  plantation réduites aux champs utiles, compteurs de ce qui a été écarté.
  Les semaines ISO `AAAA-Wss` ont leur module. Les données de démonstration
  portent une succession, une série à venir, une série sans implantation et
  une série en bloc. Rien n'est encore calculé ni affiché.

### Ajouté

- **Chaque irrigation enregistre la surface mouillée de son matériel**, et ses
  volumes s'en déduisent (étape 5.0, seconde PR). La migration additive 0016
  ajoute `wetted_area_square_meters` aux applications d'irrigation et remplit
  les lignes existantes avec leur surface de planche : les volumes déjà
  enregistrés ne bougent pas (D-023). Débit demandé à la pompe, volumes des
  cartes, du journal d'eau, des cumuls et de l'historique, limite journalière
  et eau planifiée des projections lisent désormais cette surface. Une planche
  sans passe-pied renseigné donne un volume inconnu et signalé — jamais un
  volume sur la planche seule — et une irrigation planifiée ou démarrée est
  refusée quand une limite journalière s'applique à ses jours. Le détail d'une
  irrigation montre la surface mouillée retenue et la nature du matériel.

- **Surface mouillée en aspersion, première partie : les projections**
  (étape 5.0, `docs/wetted-surface-contract.md`, D-022). La règle vit en un
  seul endroit du domaine : planche seule en goutte-à-goutte, planche et
  passe-pied en aspersion, inconnue — jamais zéro — sans passe-pied renseigné.
  Le panneau « Apport calculé par heure » compte désormais le passe-pied pour
  une aspersion et signale les planches qu'il ne peut pas compter ; le volume
  du besoin d'une planche se calcule sur la surface du matériel positionné, la
  plus grande quand les deux y sont, la planche seule quand rien n'y est posé ;
  la dose de la faisabilité fait l'aller-retour sur la même surface ; « Voir le
  calcul » et le « Pourquoi ? » montrent la surface retenue et sa provenance ;
  le tableau des besoins se recalcule quand un placement change. Les
  millimètres et leur pondération par la surface de la planche ne bougent pas.
  Les irrigations enregistrées ne bougent pas non plus : leur surface mouillée
  est la seconde partie.

- **Contrat de l'étape 5.0, surface mouillée en aspersion**
  (`docs/wetted-surface-contract.md`), écrit le 28 septembre 2026 : la
  surface de la planche pondère les millimètres, la surface mouillée — planche
  et passe-pied en aspersion, planche seule en goutte-à-goutte — convertit en
  volumes et en débits ; une fonction unique du domaine, une colonne additive
  sur les applications d'irrigation. Les volumes déjà enregistrés restent tels
  quels (D-023). Validé par le porteur le jour même ; aucun code encore.

- **Contrat des séries validé par le porteur le 28 septembre 2026** (D-022) :
  fin de période à la dernière récolte ; surface mouillée selon le matériel,
  planche et passe-pied en aspersion, planche seule en goutte-à-goutte ;
  séries sans implantation et en bloc ignorées sans affichage ; tâches lues
  en une passe sous les quatre appels par seconde. La règle de surface vaut
  aussi pour les planches : un chantier préalable, roadmap 5.0, alignera les
  volumes d'aspersion, qui comptent aujourd'hui la planche seule.

- **Recette 3.4, ligne A5, vérifiée le 28 septembre 2026** sur la version
  déployée : les 5 mm saisis au pluviomètre le 21 septembre sont toujours
  retenus, marqués « mesurée », après l'arrivée de la réanalyse du même jour,
  qui vaut 0 mm. La règle « une mesure de pluviomètre n'est jamais écrasée »
  est éprouvée sur les données réelles ; plus rien n'est en attente dans la
  partie A.

- **Contrat de l'extension « suivi par série culturale »**
  (`docs/series-contract.md`), écrit le 26 septembre 2026 après le déblocage
  de l'API d'Ouvre ta ferme et une reconnaissance sur la ferme du porteur.
  Routes ajoutées à la liste blanche, période d'occupation recalculée depuis
  les tâches (D-021), totalité des millimètres de la planche à chaque série,
  pondération par surface occupée, cas limites rencontrés. Aucun code : le
  contrat précède, et attend la validation du porteur.

- **Un relevé de compteur se corrige depuis l'écran.** Chaque ligne du tableau
  porte « Corriger » à côté de « Supprimer ». Le relevé revient dans le
  formulaire avec son index **non arrondi** — le tableau n'en montre qu'une
  décimale, et recopier ce qu'il affiche perdait des litres — le formulaire
  annonce quel relevé il corrige et offre d'abandonner. La décision de débit
  déjà prise ne bouge pas ; si la correction la rend fausse, le bouton de mise à
  jour reste disponible sur la mesure.

  Le contrat le promettait depuis le 21 septembre 2026 et la persistance savait
  le faire, avec deux tests à l'appui ; seuls manquaient l'identifiant du relevé
  dans l'action de l'écran et le bouton dans le tableau. L'écart a été trouvé en
  ressaisissant les quatre relevés du forage, faute de pouvoir les corriger.

### Corrigé

- **L'heure d'un relevé de compteur était lue en UTC, pas à l'heure de la
  ferme.** Le champ « date et heure » ne porte aucun fuseau, et l'action qui
  enregistre le relevé tourne dans le Worker, dont le fuseau est UTC : « 06:00 »
  y devenait six heures UTC, soit huit heures à la ferme. L'été, un relevé fait
  à l'instant était donc refusé comme **daté dans le futur** — le geste normal
  au forage ne passait pas — et un relevé plus ancien était enregistré deux
  heures trop tard. Les débits restent justes, le décalage étant le même sur
  tous les relevés.

  La saisie est désormais lue à l'heure de la ferme par
  `instantFromIrrigationDateTimeInput`, exact inverse du pré-remplissage. La
  conversion « heure d'horloge de la ferme → instant » n'existe qu'en un seul
  endroit, `localDateTimeUtc`, où elle servait déjà à minuit. Un test la rejoue
  dans un processus forcé en UTC, c'est-à-dire dans les conditions du Worker.

  Constaté par la recette réelle du forage, 3.1 bis, le 25 septembre 2026.
  Aucun test ni parcours ne pouvait le voir : ils tournent tous sur une machine
  à l'heure de la ferme, où serveur et navigateur partagent le fuseau.

- **Un relevé refusé ne disait pas qu'il l'était.** La réponse de l'écran
  s'affiche en haut de la section « Ressources en eau », six cents pixels
  au-dessus du bouton sur ordinateur et bien plus loin sur téléphone ; et le
  formulaire vidait l'index dans tous les cas, succès ou refus. Le relevé
  semblait avoir été pris, puis perdu. La réponse est désormais reprise sous le
  bouton, et les champs ne se vident qu'une fois le relevé accepté. Le parcours
  P5 enregistre un relevé refusé et vérifie les deux.

- **Deux formats de date mêlés dans l'en-tête de la faisabilité.** La semaine
  s'affichait en format brut, `2026-09-21 au 2026-09-27`, à côté d'une date de
  calcul déjà à la française. Les deux le sont désormais, à midi UTC pour que la
  date métier ne glisse pas d'un jour selon le fuseau. Le parcours P7 le
  vérifie.

- **Les matériels archivés ne comptent plus comme « positionnés ».** Un matériel
  archivé garde sa position, et l'inventaire annonçait donc plus de positions
  que de matériels actifs — « 34 matériels actifs … 37 positionnés ». Le
  parcours P8 le vérifie en archivant un matériel encore posé.

- **Une écriture réussie pouvait être annoncée comme un échec.** Archiver un
  matériel affichait « Ce matériel est introuvable », retirer la position d'une
  aspersion répondait « Aucune position enregistrée » — dans les deux cas
  l'opération avait bien eu lieu en base. Les dépôts décidaient du succès en
  lisant `meta.changes`, que le D1 réel ne renseigne pas toujours là où
  l'adaptateur SQLite des tests le fait : aucun test de persistance ne pouvait
  le voir, l'adaptateur étant plus complaisant que le vrai moteur.

  `db/write-result.ts` nomme le piège et le désamorce : `aEcritUneLigne`
  consulte `changes` **et** `rows_written`. Les cinq endroits concernés
  l'utilisent — archivage et renommage d'un matériel, suppression d'un
  matériel, d'un réglage, d'une position et d'un groupe de jardins. Le même
  contournement existait déjà dans `weatherRefreshClaimed`, écrit sans être
  nommé ; il a maintenant un nom et une raison écrite.

### Ajouté

- **Huitième parcours navigateur : poser, déplacer et retirer une aspersion**
  (`e2e/p8-placer-une-aspersion.spec.ts`). Le placement était le dernier écran
  sans filet. Il éprouve l'ancrage entre deux planches et la portée qui décide
  seule des planches atteintes — le profil s'arrête à 1 m, les voisines
  immédiates sont arrosées, la troisième non —, le déplacement qui libère les
  anciennes planches, et le retrait de la position. C'est lui qui a révélé le
  défaut corrigé ci-dessus.

### Vérifié

- **La recette réelle du forage, sous-tranche 3.1 bis, est close**, le
  25 septembre 2026. Le porteur a relevé son compteur quatre fois entre le 11 et
  le 24 septembre et appliqué la mesure du 24 comme référence ; les vingt-six
  lignes ont été relues sur la version déployée, chaque chiffre recalculé. Trois
  défauts y ont été trouvés, tous corrigés le même jour, et les deux lignes
  qu'ils tenaient en échec revérifiées après déploiement. C'est la première fois
  qu'une recette rapporte un défaut qu'aucun test ni parcours ne pouvait voir.

- **La recette utilisateur de la sous-tranche 3.4 est close**, le 25 septembre
  2026, entièrement passée en quatre séances du 20 au 25 septembre et **sans un
  seul défaut bloquant**. Partie A le 21, parties B et C le 24, groupe B6 le 25.
  Deux lignes seulement, B2.2 et C2, n'avaient pas de cas à observer sur cette
  ferme à cette période.

  B6, la faisabilité à 390 px, a été partagée selon la règle qu'on s'est donnée :
  la part mesurable au parcours P7, qui la revérifie à chaque exécution, et le
  geste sur l'appareil au porteur, que rien n'émule. L'assistant a provoqué la
  pénurie sur la ferme réelle à sa demande — 1,00 m³ disponible pour 54,645 m³
  de besoins, 164 cases « Servir » —, le porteur a vérifié sur son téléphone,
  puis tout a été rétabli et revérifié.

  Le point ouvert 1 du registre d'état est fermé. Il ne reste, pour clore D-016
  et la sous-tranche Q0, que la suppression de l'ancien site OpenAI Sites à
  partir du 3 octobre.

### Ajouté

- **Septième parcours navigateur : l'écran d'arbitrage de la pénurie**
  (`e2e/p7-arbitrage-penurie.spec.ts`), le 25 septembre 2026. C'est l'écran où
  un clic engage de l'eau, et il n'avait aucun filet : la recette 3.4 l'avait
  constaté, et sa ligne B6 restait à faire à la main. Le parcours provoque la
  pénurie, la rend, et vérifie aux deux largeurs la phrase de disponibilité, les
  cases « Servir », la décision datée, l'absence de débordement horizontal à
  chaque étape et des cibles tactiles d'au moins 44 px. B6 passe de « à faire »
  à « partiel » : la mise en page est tenue par la CI, le geste sur l'appareil
  reste au porteur, les parcours envoyant des clics et non des touchers.

  Trois leçons écrites au contrat des parcours : un parcours crée sa propre
  situation au lieu d'hériter de celle du voisin — celui-ci coupe ses propres
  ressources puis les rétablit, le besoin manuel étant plafonné à 500 mm ; son
  premier geste doit viser un élément qui ne répond que sous React, un
  `<details>` natif s'ouvrant même avant l'hydratation et déclenchant alors un
  avertissement qui fait échouer le contrôle de console ; et la seconde largeur
  hérite de la décision de la première, ce que l'assertion doit admettre.

### Fonctionnalité

- **Changer le réglage appliqué à un matériel sans passer par « Déplacer »**,
  demandé par le porteur : « en général, une rampe d'aspersion n'est pas
  déplacée lorsqu'on modifie le réglage. Ça doit être deux actions distinctes. »
  Une liste « Réglage appliqué » sur la fiche d'un matériel posé qui possède au
  moins deux réglages ; le choix s'applique aussitôt et la faisabilité se
  recalcule. Contrat écrit avant le code
  (`docs/equipment-setting-change-contract.md`).

  Le point qui aurait pu tout compliquer ne se pose pas : les planches couvertes
  ne sont pas recopiées au placement. Une aspersion les déduit de l'ancrage et
  du profil, un goutte-à-goutte les tient de sa sélection, que le réglage ne
  touche pas. Changer le seul `setting_id` suffit donc, et la couverture suit.

  Deux tests de persistance — seul le réglage bouge, et les refus tiennent :
  réglage étranger au matériel, matériel sans position, autre propriétaire,
  autre saison. Et un sixième parcours navigateur, `p6-changer-le-reglage`, qui
  a immédiatement servi : il a révélé que la liste faisait déborder la page à
  390 px, la fiche étant une grille à colonnes fixes. Corrigé avant la fusion.

### Données

- Couverture hydraulique de la ferme portée à **100 %** le 24 septembre 2026,
  à la demande du porteur, après le constat de la recette 3.4 : 139 planches
  sur 164 n'avaient ni pompe, ni origine, ni liaison. Le matériel réel a été
  saisi **avec le seul outil existant**, sans une ligne de code ni aucune
  requête ad hoc — douze rampes d'aspersion mobiles (une par jardin de plein
  champ non encore couvert), quinze goutte-à-goutte mobiles à 14 mm/h, et
  quatre goutte-à-goutte fixes à 10 mm/h, un par tunnel. Trente-quatre
  matériels actifs, tous positionnés et rattachés à la pompe ; « Dont chaîne
  connue » égale désormais la totalité du besoin. Le moteur de planning 3.5
  travaillera sur une ferme entièrement raccordée.

- Correction le même soir, sur relecture du porteur : **l'irrigation sous serre
  est de l'aspersion, non du goutte-à-goutte**. Son matériel « Rampe de serre »
  (aspersion, fixe, portée 8 m) est posé sur le tunnel 1 et dupliqué pour les
  trois autres ; mes quatre goutte-à-goutte de tunnel sont retirés. Inventaire
  final : 34 matériels actifs, 18 en aspersion, 16 en goutte-à-goutte,
  couverture confirmée toujours 100 %.

### Ajouté

- Test de persistance : **modifier le réglage d'un matériel ne réécrit pas une
  irrigation déjà enregistrée** (D-006). Une irrigation réalisée sous un
  goutte-à-goutte à 10 mm/h, puis le même réglage porté à 25 mm/h : les
  millimètres apportés ne bougent pas, chaque planche garde son débit d'origine,
  et la copie du réglage archivée avec l'événement vaut toujours 10 mm/h.
  Demandé par le porteur, qui a voulu que la règle soit éprouvée et non
  seulement affirmée sur la foi d'un commentaire. Ligne M7 de
  `docs/recette-materiel-reglages.md`.

### Constaté

- **Les réglages d'un matériel sont modifiables après sa pose**, et la
  modification se propage au plan sans nouvelle position : vérifié le
  24 septembre 2026 sur une rampe positionnée. La crainte du porteur était
  infondée, mais elle a révélé que ni recette ni parcours navigateur
  n'éprouvaient cette capacité. Nouveau protocole
  `docs/recette-materiel-reglages.md` ; la vérification décisive reste à faire —
  qu'une modification de réglage ne réécrive pas une irrigation déjà
  enregistrée (D-006).
- Deux défauts mineurs, non bloquants, consignés en D de la recette 3.4 :
  archiver un matériel affiche « Ce matériel est introuvable » alors que
  l'archivage réussit ; et les matériels archivés restent comptés dans
  « positionnés », d'où plus de positions que de matériels actifs.
- Le chevauchement d'aspersion sur une planche à la frontière de deux jardins
  n'est **pas** un défaut : il découle des groupes de jardins alignés, et
  l'écran l'explique matériel par matériel.

### Vérifié

- Recette 3.4, parties B et C, le 24 septembre 2026 sur le site privé et les
  données réelles de la ferme : **vingt vérifications sur vingt-deux passent,
  aucun défaut**. L'arbitrage manuel de la pénurie tient sur tous ses points
  délicats — même fraction du besoin pour chaque planche retenue, reliquat
  redescendu aux priorités inférieures quand rien n'est retenu, décision
  conservée après rechargement, allocations remises à zéro dès qu'un changement
  de priorité rend la décision caduque. B2.2 et C2 n'ont pas de cas à observer
  sur cette ferme cette semaine ; la ligne B6, à 390 px sur un vrai téléphone,
  reste au porteur et ferme le point ouvert 1.

  Les constats ont été relevés par l'assistant dans le navigateur du porteur,
  qui lui en avait donné l'accès et l'autorisation de modifier les données, le
  logiciel n'étant pas en service opérationnel. La recette nomme qui a constaté
  quoi : l'assistant prend le constat, le porteur garde le jugement.

  Deux écarts au protocole y sont motivés : la pénurie a dû être créée en
  vidant la réserve et en rendant le forage indisponible, des planches de 24 m²
  ne pouvant pas produire de pénurie par un besoin manuel réaliste ; et les deux
  planches ont été montées en priorité haute, faute de priorité inférieure
  observable. Tout a été remis en état et revérifié.

  Trois constats annexes non bloquants : 139 planches sur 164 sans chaîne
  hydraulique définie, deux formats de date mêlés dans l'en-tête de la section,
  et aucun parcours navigateur sur l'écran d'arbitrage.

### Ajouté

- 3.1 bis, sixième PR le 22 septembre 2026 : le suivi des consommations, ajouté
  à la demande du porteur. Sous le graphique, le volume réellement sorti de la
  ressource est cumulé par mois civil, avec un total sur la période affichée et,
  quand une limite de prélèvement est active, la part qu'il occupe dans le
  volume autorisé. Le volume d'une mesure est porté au mois de son relevé
  d'arrivée sans répartition au prorata : répartir supposerait un débit constant
  sur l'intervalle, ce qui est faux. La part de l'autorisé est présentée comme
  une enveloppe et non comme une preuve de conformité, une limite journalière
  pouvant être dépassée un jour sans que le total du mois le montre. Quatre
  tests, quatre lignes de recette, et le cinquième parcours navigateur étendu.

- 3.1 bis, cinquième PR le 22 septembre 2026 : protocole de recette réelle
  (`docs/recette-3.1bis.md`), vingt-deux vérifications sur le forage de la
  ferme en deux passages. C'est la seule partie de la preuve de fin que ni les
  tests ni les parcours ne peuvent faire à la place du porteur. Cinq
  vérifications portent sur le tableau des relevés lui-même, ajoutées à la
  demande du porteur : la première version se contentait de constater qu'un
  relevé apparaissait. Une sixième PR ajoutera le suivi des consommations,
  également à sa demande.

- 3.1 bis, quatrième PR le 22 septembre 2026 : l'écran de saisie et son
  parcours navigateur. Panneau « Relevés de débit » ouvert depuis la fiche
  d'une ressource : saisie pensée pour le forage, résultat de la mesure, bouton
  « Mettre à jour le débit de la ressource » portant l'écart en clair,
  graphique du débit au fil du temps et historique des relevés. Le débit
  appliqué est recalculé côté serveur à partir des deux relevés désignés,
  jamais repris du navigateur. Le cinquième parcours navigateur rejoue
  l'exemple du cahier des charges dans un vrai navigateur, aux deux largeurs ;
  il est livré avec l'écran plutôt que dans la PR suivante, et il a révélé deux
  défauts avant toute relecture.

- 3.1 bis, troisième PR le 22 septembre 2026 : la persistance des relevés.
  Migration additive `0015_resource_meter_readings.sql` (deux tables),
  `db/schema.ts` mis à jour et test de dérive vert, dépôt
  `db/water-resource-flow-repository.ts` et ses treize tests d'exécution sur
  SQLite. Un relevé se corrige et se supprime ;
  une révision de débit, qui est une décision, ne se réécrit pas. Deux
  vérifications d'isolation : les relevés d'un propriétaire restent invisibles
  aux autres, et appliquer un débit sur la ressource d'un tiers est refusé.

- 3.1 bis, deuxième PR le 22 septembre 2026 : le module de calcul du débit
  (`lib/domain/resource-flow.ts`) et ses quatorze tests. Domaine pur, sans base
  ni écran. L'exemple du cahier des charges est figé par un test : 9 m³ en huit
  heures de marche sur vingt-quatre écoulées donnent 1,125 m³/h en
  fonctionnement et 0,375 m³/h en moyenne sur la période. Précision ajoutée au
  contrat : un relevé rattrapé après coup est vérifié des deux côtés, parce
  qu'en s'intercalant il raccourcit l'intervalle du relevé suivant.

- Sous-tranche 3.1 bis engagée le 21 septembre 2026, première PR : contrat de
  mesure du débit des ressources (`docs/resource-flow-contract.md`), écrit
  avant le code. Il fixe ce qu'on relève, les calculs, les cas refusés, le
  débit de référence, l'historique sur douze mois ou plus et son graphique, la
  persistance et la preuve de fin. Quatre décisions du porteur y sont
  consignées, dont la plus structurante porte sur la place de la décision :
  une mesure ne change jamais le débit de référence toute seule, et un bouton
  « Mettre à jour le débit de la ressource » placé sous le résultat l'applique.
  Une validation dans un écran séparé s'oublierait et laisserait la faisabilité
  tourner sur un chiffre périmé ; au moment de la mesure, elle ne s'oublie pas.

- Recette 3.4, partie A close le 21 septembre 2026 : la synchronisation météo
  automatique est confirmée en conditions réelles, deux matins consécutifs à
  06:15 sans aucune action du porteur. La date trompeuse de la ligne A2 est
  revérifiée et corrigée. La règle D-019 est éprouvée sur les données réelles
  de la ferme : un besoin chiffré remplace « Non calculable ». Le point ouvert
  2 du registre d'état est fermé. Reste en attente, vers le 26 septembre : la
  conservation d'une pluie saisie au pluviomètre à l'arrivée de la réanalyse.

- Sous-tranche Q6 close le 21 septembre 2026, en neuf PR : la règle des 600
  lignes passe en erreur, avec un test qui lit le dépôt réel et non un extrait.
  Sept fichiers ont été découpés en soixante et un modules, plus quatre modules
  de types descendus dans le domaine. Aucune ligne de code modifiée.
  **Le socle qualité est entier, de Q0 à Q6** : tout le code écrit à partir de
  maintenant est protégé dès sa première ligne par les tests de persistance,
  les frontières outillées, les parcours navigateur et la limite de taille.

- Q6, huitième PR le 21 septembre 2026 : la feuille de style, 5 137 lignes,
  devient dix-huit fichiers dans `app/irrigation/styles/`, un par composant.
  Aucune déclaration modifiée, aucune règle déplacée : le point d'entrée ne
  garde que la liste des `@import`, dans l'ordre d'origine. La feuille produite
  par la compilation est identique octet pour octet, empreinte du fichier
  comprise — le navigateur reçoit exactement les mêmes octets qu'avant. Deux
  tests gardent le découpage : la liste des imports couvre exactement les
  fichiers présents, et aucun ne dépasse 600 lignes.

- Q6, septième PR le 21 septembre 2026 : l'explorateur du plan passe de 1 409 à
  454 lignes. Six modules dans `app/irrigation/hierarchy/` : le hook de
  placement, la carte du plan avec son glisser-déposer et son menu, le bandeau
  de placement, la vue de couverture, le détail d'une planche et les formats.
  Plus aucun fichier du projet ne dépasse la limite de 600 lignes. Aucune ligne
  de l'original n'a disparu ; les seuls ajouts sont le raccordement du hook.

- Q6, sixième PR le 21 septembre 2026 : le composant d'irrigation passe de
  1 459 à 545 lignes. Neuf modules dans `app/irrigation/irrigation-manager/` :
  trois hooks (horloge de la ferme, notifications, calculs du formulaire), les
  formats d'affichage, le signal de fin, et quatre fichiers de composants.
  L'état reste la propriété du composant principal ; les hooks reprennent les
  noms d'origine à la déstructuration, si bien que ni les calculs ni l'affichage
  ne changent d'une ligne. Aucune ligne de l'original n'a disparu ; les seuls
  ajouts sont le raccordement des hooks. Un changement consigné et sans effet
  observable : deux effets indépendants s'exécutent désormais dans l'ordre
  inverse, l'écoute du retour à l'écran avant l'enregistrement du service
  worker.

- Q6, cinquième PR le 21 septembre 2026 : les actions d'irrigation allégées de
  cinq modules extraits dans `app/irrigation/irrigation-event/` — vocabulaire,
  validation, horaires, limites, messages. La directive `'use server'` reste
  sur le seul fichier d'actions ; les modules extraits sont des modules
  ordinaires, ce qui permet d'y garder des fonctions non asynchrones. Aucune
  ligne de code modifiée, vérifié par comparaison ligne à ligne. La
  sous-tranche passe à neuf PR : le composant d'irrigation prend la sienne,
  une PR de deux mille lignes déplacées n'étant pas relisible.

- Q6, quatrième PR le 21 septembre 2026 : le dépôt des matériels devient sept
  modules dans `db/equipment/` (lecture, matériel, réglages, duplication,
  propriété, lignes, erreurs) et le module d'historique six modules dans
  `lib/domain/irrigation-history/` (vocabulaire, dates, période, portée,
  cumuls, lignes). Aucune ligne de code modifiée, vérifié par comparaison
  ligne à ligne. Neuf fonctions devenues inutilement publiques redeviennent
  locales, `knip` les ayant signalées. Les trois fichiers restants sont tous
  dans l'interface.

- Q6, troisième PR le 21 septembre 2026 : le dépôt des irrigations, 1 284
  lignes, devient dix modules dans `db/irrigation-event/`, rangés selon le
  cycle de vie d'une irrigation : lignes SQL, propriété, conflits, journal,
  alarmes Push, lecture, création, minuteur, fin. Aucune ligne de code
  modifiée, vérifié par comparaison ligne à ligne entre l'ancien fichier et la
  réunion des nouveaux.

- Q6, deuxième PR le 21 septembre 2026 : les types d'enregistrement descendent
  de `db/` vers `lib/domain` (décision D-020). Quatre modules de types créés
  dans le domaine, trente et un fichiers réécrivant leurs imports, aucun champ
  modifié. La tolérance ESLint qui autorisait le domaine à lire `db/` en type
  est retirée et le test de frontières devient un cas de refus ; les dépôts
  perdent 119 lignes nettes de déclarations.

- Q6, première PR le 21 septembre 2026 : contrat de découpage des fichiers
  concentrateurs (`docs/file-splitting-contract.md`), rédigé avant le code.
  Il fixe ce qu'un découpage ne change jamais, la méthode propre à chaque
  famille de fichier (dépôts, composants React, domaine, feuille de style), la
  preuve exigée à chaque PR et l'ordre des huit PR de la sous-tranche.
  Décision D-020 : les types d'enregistrement descendent de `db/` vers
  `lib/domain`, ce qui ferme l'exception laissée par Q3.

- Sous-tranche Q5 close le 20 septembre 2026 : les quatre parcours navigateur
  du contrat sont écrits et joués à chaque PR, aux deux largeurs, avec remise à
  zéro de la base locale, météo de démonstration et conservation des traces en
  cas d'échec. Dernier parcours ajouté : cumuls, changement de période, détail
  et export CSV vérifié jusqu'à son encodage.

- Q5, troisième PR le 20 septembre 2026 : parcours navigateur « planifier puis
  annuler » et « saisir une irrigation déjà réalisée », avec le cas refusé
  d'une fin antérieure au début.

- Q5, deuxième PR le 20 septembre 2026 : premier parcours navigateur métier,
  irriguer maintenant avec minuteur, de la création du matériel jusqu'à
  l'irrigation terminée, en passant par un rechargement de page qui vérifie que
  le minuteur survit.

- Q5, première PR le 20 septembre 2026 : socle des parcours navigateur.
  Contrat `docs/browser-journeys-contract.md`, mode déterministe avec le
  fournisseur météo de démonstration derrière `WEATHER_DATA_SOURCE=mock`,
  remise à zéro scriptée de la base locale (`pnpm e2e:reset`), harnais
  Playwright à 1 280 px et 390 px avec contrôle du débordement horizontal et
  des erreurs de console, job d'intégration continue séparé conservant traces
  et captures.

- Ordre d'exécution modifié le 20 septembre 2026, à la demande du porteur : Q5
  et Q6 passent devant 3.1 bis et 3.5.0, afin que le socle soit entier avant
  qu'une ligne de code nouvelle ne s'écrive.

- Sous-tranche Q4 close le 20 septembre 2026 : Tailwind retiré, migrations et
  Drizzle tranchés (D-018), types Workers, chaîne Vite et Vinext, React et Web
  Push montés par lots, serveur de développement local réparé, six PR
  Dependabot fermées. Le socle qualité est acquis de Q0 à Q4 ; restent Q5 et
  Q6.

- Q4, sixième PR le 20 septembre 2026 : `@block65/webcrypto-web-push` `2.0.0`
  dans le Worker Push, sans changement de code, et deux tests appelant le vrai
  chiffrement, jusque-là remplacé par un leurre. PR Dependabot #6 fermée.

- Q4, cinquième PR le 20 septembre 2026 : lot React. `react`, `react-dom`,
  `react-server-dom-webpack`, `@types/react` et `@types/react-dom` en `19.3.0`.
  Rendu vérifié identique avant et après, 1 575 éléments à 1 280 px et à
  390 px. Deux alertes de vulnérabilité levées. PR Dependabot #4 et #43 fermées.

- Q4, quatrième PR le 20 septembre 2026 : lot Vite. `vite` `8.3.0`, `vinext`
  `1.0.0-beta.10`, `@cloudflare/vite-plugin` `1.56.0`, `@vitejs/plugin-rsc`
  `0.5.35`, `wrangler` `4.135.0` partout et types Workers `5.20260918.1`. Le
  serveur de développement local redémarre sans contournement et quatre alertes
  de vulnérabilité sur `vite` sont levées. PR Dependabot #13 fermée.

- Roadmap le 20 septembre 2026 : colonne « Modèle · effort » revue à la demande
  du porteur. Quatre critères écrits décident du modèle et de l'effort, chaque
  sous-tranche à venir porte sa justification, et dix d'entre elles passent de
  Fable 5.1 à Opus 5. Les règles agronomiques, l'isolation des données et
  l'identité restent en Fable 5.1.

- Q4, troisième PR le 20 septembre 2026 : types Cloudflare Workers
  `4.20260515.1` vers `5.20260916.1`, sans changement de code. PR Dependabot
  #12 fermée au profit de cette branche.

- Recette 3.4, décision D-019 du 20 septembre 2026 : un besoin est toujours
  chiffré. La pluie d’un jour écoulé est la mesure du pluviomètre, sinon la
  réanalyse, sinon la prévision enregistrée pour ce jour, sinon zéro ; celle
  d’un jour à venir est sa prévision, sinon zéro. Les jours sans pluie réelle
  sont listés, ceux repris de la prévision étant distingués, et l’interface
  affiche « partiel » avec ces dates. Seul un objectif absent laisse un besoin
  non calculable.

- Q4, deuxième PR le 19 septembre 2026 : contrat des migrations
  `docs/migrations-contract.md` (D-018) ; `drizzle-orm` en dépendance de
  développement ; interdit « migration fusionnée modifiée ou destructive »
  dans `AGENTS.md`.

- Q3, quatrième PR le 19 septembre 2026 : journaliseur unique
  `lib/adapters/log.ts`, `knip` en dépendance de développement et en CI
  (fichiers, exports et dépendances inutilisés bloquants). Q3 close.
- Q3, troisième PR le 19 septembre 2026 : module unique de conversion
  d'unités `lib/domain/units.ts`, soixante-deux facteurs remplacés sans
  changement de résultat, règle interdisant les facteurs d'unités hors du
  module avec ses tests.
- Q3, deuxième PR le 19 septembre 2026 : règles ESLint d'import par zone
  avec message renvoyant au contrat, `max-lines` à 600 en avertissement,
  huit tests exécutant ESLint sur des cas négatifs et positifs ; erreur d'API
  OTF, journée du tableau de bord, export d'historique et contrat de
  synchronisation météo rapatriés dans le domaine.
- Q3, première PR le 19 septembre 2026 : contrat des frontières
  (`docs/boundaries-contract.md`) et `lib/` réparti en trois zones,
  `lib/domain` (règles pures), `lib/services` (orchestration) et
  `lib/adapters` (OTF, météo, démonstration), par déplacement des modules et
  réécriture des chemins d'import, sans changement de comportement.

- Registre de reprise (`ETAT_DU_PROJET.md`), roadmap Markdown et décisions
  d'architecture versionnées.
- Consignes `AGENTS.md` pour reprendre une tâche après interruption sans
  rejouer le travail terminé.
- Contrôles continus GitHub pour le lint, le typage, les tests, la compilation
  et les deux Workers Cloudflare.
- Miroir GitHub privé publié avec l'historique complet ; première exécution de
  la CI réussie sur `main`.
- Dépôt interne et miroir GitHub resynchronisés sur la même branche `main`.
- Audit complet du dépôt du 18 septembre 2026
  (`docs/audit-depot-2026-09-18.md`) : contrôles reproduits, écarts classés
  R1 à R7, socle qualité recommandé.
- Roadmap réécrite et validée le 18 septembre 2026 : socle qualité Q1 à Q6,
  sous-tranches 3.3.1, 3.5.0 et 4.7, règle de clôture avec preuves,
  correspondance avec la roadmap Word.
- Roadmap : colonne « Modèle · effort » indiquant, pour chaque sous-tranche, le
  modèle Claude et le niveau d'effort recommandés.
- Q2, sixième PR le 19 septembre 2026 : douze tests d'exécution sur les
  groupes de jardins (copie de saison en saison), les ressources en eau
  (ressources, réserves, limites, corrections de volume, liaisons sans cycle,
  alimentation par défaut) et les pompes (origines, archivage, pompe par
  défaut, usages). Les quinze dépôts sont couverts : Q2 close. Défaut révélé,
  corrigé séparément : retrait de la pompe par défaut d'un matériel refusé par
  une clé étrangère.
- Q2, cinquième PR le 19 septembre 2026 : dix tests d'exécution sur le
  matériel (création, réglages et courbes, modification, archivage,
  duplication, suppressions protégées par l'historique) et les positions (une
  par matériel et saison, règles de type, suppression protégée).
- Q2, quatrième PR le 19 septembre 2026 : douze tests d'exécution sur les
  besoins par planche, les arbitrages (révision de faisabilité, relecture
  idempotente, invalidation), l'historique par période et périmètre, et la
  synchronisation météo nocturne (cibles, verrou, résultat par espace).
- Q2, troisième PR le 19 septembre 2026 : quatorze tests d'exécution sur
  `water-management-repository` (seize fonctions : objectifs hydriques et
  récurrence, préférence et verrou météo, géocodage, valeurs quotidiennes,
  pluie manuelle, limite journalière) et `snapshot-cache` (isolation par
  clé, remplacement, cache illisible ignoré).
- Q2, deuxième PR le 19 septembre 2026 : seize tests d'exécution sur
  `irrigation-event-repository` (treize fonctions exportées) : cycle complet
  au minuteur avec horloge simulée, immuabilité, isolation entre
  propriétaires, révisions optimistes rejetées par les déclencheurs SQL,
  alarmes Push, avertissements ; fixtures créées par les dépôts de matériel.
- Q2, première PR le 19 septembre 2026 : tests d'exécution de la persistance.
  Point d'accès unique à D1 `db/binding.ts` remplaçant `env.DB` dans les
  dépôts, résolveur de modules pour exécuter le code applicatif sous Node,
  adaptateur D1 sur `node:sqlite` rejouant les migrations, tests de
  l'adaptateur, de `workspace-repository` et de dérive de schéma. Contrat
  `docs/persistence-tests-contract.md`.
- Q1 le 19 septembre 2026 : `AGENTS.md` complété avec les règles métier
  invariantes du cahier des charges, les interdits, la définition de
  « terminé » exigeant les preuves, les règles de sécurité et de PR ; modèle
  de PR aligné ; `.nvmrc` (22.13.0) et `.gitattributes` (LF) ; tag
  `v0.1.0` ; branches fusionnées supprimées et suppression automatique
  activée.
- Q0 phase 3, suite du 19 septembre 2026 : premier déploiement automatique
  réussi à la fusion de la PR #27 ; première écriture réelle sur la nouvelle
  base ; plan Workers payant souscrit après une erreur 1102 de limite de
  calcul du plan gratuit (D-017).
- Q0 phase 3 le 19 septembre 2026 : Workers Push et planificateur météo
  repointés sur l'hébergement Cloudflare, jetons partagés et paire VAPID
  régénérés, liaisons de service entre Workers (`IRRIGATION_SITE`,
  `IRRIGATION_PUSH`) car un Worker ne joint pas un autre Worker du même
  compte par son adresse publique, job GitHub Actions « Déploiement
  Cloudflare » après les contrôles sur `main`, procédure de publication
  réécrite. Le site OpenAI Sites n'est plus utilisé.
- Q0 phase 2 exécutée le 19 septembre 2026 : 375 lignes importées de Sites
  vers la base D1 Cloudflare, comptages identiques sur 38 tables, identité du
  propriétaire remappée. Script d'import : tables de plateforme (`__…`)
  ignorées, lots d'insertion bornés à 64 Ko pour respecter la limite D1 de
  100 000 octets par instruction, comptage en sous-requêtes scalaires,
  option `--verify-only`.
- Q0 phase 2 : route temporaire `GET /api/export` réservée au propriétaire
  authentifié (toutes les tables, ou les comptages avec `?mode=counts`),
  module pur `lib/d1-export-import.ts` (format d'échange, ordre d'import par
  clés étrangères, SQL par lots, remappage du propriétaire, comparaison des
  comptages, huit tests dont un aller-retour sur le vrai schéma) et script
  `scripts/import-d1-export.ts` exécutant l'import par Wrangler avec
  vérification des comptages.
- Q0 phase 1 : cible de déploiement Cloudflare à côté de Sites,
  `wrangler.jsonc`, scripts `build:cloudflare`, `deploy:cloudflare`,
  `dev:cloudflare`, `db:migrate:remote` et `db:migrate:local`, fichier
  `.dev.vars.example` ; authentification par Cloudflare Access
  (`app/access-auth.ts`, vérification du jeton dans `lib/access-jwt.ts`,
  quatorze tests), les en-têtes Sites restant acceptés uniquement dans la
  compilation Sites ; Wrangler racine aligné en 4.127.1, version requise pour
  appliquer les migrations comportant des déclencheurs.
- Contrat de la sous-tranche Q0, hébergement pilotable sur Cloudflare
  (`docs/hosting-migration-contract.md`) et décision D-016 : Worker et D1 dans
  le compte du porteur, Cloudflare Access, déploiement par GitHub Actions,
  migration des données et décommission d'OpenAI Sites en quatre phases.
- Procédure de publication (`docs/publication.md`) : fusion GitHub, publication
  manuelle du site sur OpenAI Sites en mode `live`, redéploiement Wrangler des
  Workers uniquement lorsqu'ils changent ; le site en ligne est signalé en
  retard sur `main` dans le registre d'état.
- Protocole de recette utilisateur de la sous-tranche 3.4
  (`docs/recette-3.4.md`) : synchronisation météo automatique, faisabilité,
  arbitrage, revalidation, seuil, smartphone et vérification de la 3.3.1.
- Décisions D-010 à D-015 : ET0 hors du besoin, GitHub source de vérité
  unique, retrait de Tailwind, protection de `main`, validation agronomique
  par le porteur, risque Vinext accepté.
- Protection de la branche `main` activée après passage du compte en GitHub
  Pro ; la CI est désormais bloquante.

### Retiré

- Q4, deuxième PR le 19 septembre 2026 : `drizzle-kit`, le script
  `db:generate`, `drizzle.config.ts` et les instantanés `drizzle/meta/`. La
  génération reposait sur des instantanés incomplets et périmés ; une sonde a
  montré qu'elle proposerait une migration destructive fausse. Les fichiers
  SQL de `drizzle/` restent la vérité du schéma.

- Q4, première PR le 19 septembre 2026 : Tailwind (D-012), soit `tailwindcss`,
  `@tailwindcss/postcss` et la configuration PostCSS de Vite ; la remise à
  zéro des styles du navigateur est recopiée, figée, dans `app/preflight.css` ;
  trois noms de classes sans règle retirés du balisage. Rendu vérifié
  identique avant et après (1 561 éléments à 1 280 px et à 390 px).

- Q3 le 19 septembre 2026 : `db/index.ts` (accès ORM jamais appelé), neuf
  symboles que plus rien n'utilisait et 69 exports jamais importés
  ailleurs, ramenés à des déclarations locales ; cinq copies du journaliseur
  météo.

- Q0 phase 4 le 19 septembre 2026 : code propre à l'hébergement OpenAI Sites
  retiré (`@openai/sites-vite-plugin`, `.openai/hosting.json`, fournisseur
  d'identité par en-têtes Sites, constante `__AUTH_PROVIDER__`, script
  `build:cloudflare`) et route temporaire `GET /api/export` supprimée.
  `vite.config.ts` ne connaît plus qu'une cible, Cloudflare ; scripts
  `build`, `dev`, `deploy`.

### Corrigé

- Quota Ouvre ta ferme le 20 septembre 2026 : le régulateur de débit vivait
  dans chaque client, reconstruit à chaque lecture, si bien que deux lectures
  simultanées cumulaient leurs quotas et dépassaient les quatre appels par
  seconde. Le régulateur est désormais unique pour le module, et une réponse
  `429` impose une seconde de silence sans nouvel essai.

- Recette 3.4, ligne A2, le 20 septembre 2026 : la ligne « Dernière mise à
  jour » du panneau météo comptait les prévisions figées de jours passés et
  annonçait « données anciennes » le matin même d’une synchronisation réussie.
  Elle ne retient plus que les lectures encore utilisées, réanalyses et
  prévisions des jours à venir ; règle précisée dans `docs/weather-contract.md`
  et portée par le domaine.

- Dates des textes Q2 (corrections) et Q3 : les fusions GitHub datent du
  19 septembre 2026, non du 20.

- Retirer la pompe par défaut d'un matériel échouait : le journal des pompes
  recevait « none » comme identifiant, refusé par sa clé étrangère ; il reçoit
  désormais l'absence de pompe. Défaut révélé par les tests de persistance
  (Q2), corrigé le 19 septembre 2026.
- La contrainte `chk_irrigation_bed_need_override` laissait passer un besoin
  calculé mémorisé sans remplacement (comparaison avec NULL indéterminée) :
  migration `0014_bed_need_override_guard`, déclencheurs refusant cet état à
  l'insertion et à la mise à jour.

- Cadence des lectures OTF : au moins 250 ms entre deux départs de requêtes,
  soit quatre appels par seconde au plus, la limite annoncée par l'API, au lieu
  de 200 ms qui en autorisaient cinq.
- Le besoin hebdomadaire par planche repart de l'objectif seul : le
  plafonnement par l'ET0 introduit par la sous-tranche 3.3 est retiré
  (décision D-010, sous-tranche 3.3.1). L'ET0 reste affichée pour information,
  avec sa part réanalysée, sa part prévue et ses jours manquants, et une ET0
  incomplète ne rend plus le besoin incalculable.
- Mise à jour coordonnée de `next` et `eslint-config-next` de `16.2.6` vers
  `16.3.5`, validée avec Vinext par la recette complète et les affichages
  ordinateur et mobile.
- Maintien de `@types/node` sur la génération 22 : Dependabot continue de
  proposer les correctifs et versions mineures compatibles, mais diffère les
  changements de version majeure.
- Alignement de `tailwindcss` et `@tailwindcss/postcss` en version `4.3.3`
  afin d'éviter un compilateur CSS et un module PostCSS de versions
  différentes.
- Sérialisation fiable des départs de requêtes OTF : l'intervalle minimal de
  200 ms est désormais respecté même si le minuteur se réveille une
  milliseconde trop tôt ou si plusieurs lectures sont lancées simultanément.
- Synchronisation des formulaires de besoins et des placements sans
  déclencher les alertes React de mise à jour synchrone dans un effet.
- Expiration du délai d'actualisation météo sans mise à jour synchrone d'effet.
- Exclusion du fichier de types Cloudflare généré du lint.

### Ajouté (documentation : charte graphique d'Ouvre ta ferme)

- **`docs/charte-otf.md`** (6 novembre 2026) : relevé, en lecture seule, de la
  charte graphique des pages de production d'Ouvre ta ferme (ordinateur et
  téléphone), comparé au style actuel du module, avec onze recommandations
  d'harmonisation. Aucun code modifié ; rien n'est encore planifié.

## 2026-09 — Tranche 3 en cours

- Ressources en eau et réserves tampon.
- Pompes, origines et contraintes hydrauliques.
- Besoins hebdomadaires par planche et priorités.
- Faisabilité hydrique et arbitrage manuel des pénuries.
- Synchronisation météo automatique côté serveur et cohérence de la semaine
  sélectionnée.

## 2026-09 — Tranche 2 clôturée

- Inventaire, réglages, placements et calculs d'apport.
- Enregistrement, planification et minuteur persistant.
- Notifications Web Push, objectifs, météo, limites, historique et export.
- Recette de sécurité et de non-régression.

## 2026-08 — Tranche 1 clôturée

- Lecture sécurisée GET-only du plan OTF, cache, saisons et dimensions.
- Navigation hiérarchique et représentation graphique du plan de ferme.
