# Roadmap du module Irrigation OTF

Dernière mise à jour : 30 novembre 2026. Validée par le porteur de projet le
18 septembre 2026 ; elle remplace la roadmap du 16 septembre et la roadmap Word.

Elle est construite à partir de trois sources : l'audit du dépôt du
18 septembre 2026 (`docs/audit-depot-2026-09-18.md`), le cahier des charges
simplifié et la roadmap Word du même jour. Quand ces sources divergent, l'état
réel du code l'emporte et l'écart est signalé.

Légende des états : ✅ terminé et contrôlé · 🟡 développé, recette ou
stabilisation en cours · ⛔ bloqué par une dépendance externe · ⬜ à faire ·
🔶 décision du porteur de projet requise.

Colonne « Modèle · effort » : le modèle Claude recommandé pour réaliser la
sous-tranche et le niveau d'effort à régler dans la session. Modèles, du plus
capable au plus léger : Opus 5.5, Sonnet 5.5. Le modèle Fable est interdit dans
ce projet depuis le 1er novembre 2026 (D-055). Niveaux d'effort :
Faible, Moyen, Élevé, Très élevé, Max, qui correspondent dans Claude Code à
low, medium, high, xhigh et max.

Grille révisée le 20 septembre 2026, à la demande du porteur de projet. La
version du 18 septembre plaçait Fable 5.1 sur presque toutes les lignes, faute
de recul : c'était une prudence par défaut, pas une allocation réfléchie.
Quatre critères décident désormais, et seuls ceux-là.

1. **Qui juge le résultat.** Quand les tests, le typage et la CI tranchent, une
   erreur est rattrapée dans l'heure. Quand seul le jugement agronomique du
   porteur peut trancher, une erreur passe inaperçue et fausse des conseils
   d'arrosage pendant une saison entière.
2. **Ce que coûte une erreur non vue.** Une compilation cassée est bruyante et
   sans gravité. Une règle d'arrosage fausse, ou la donnée d'une ferme visible
   par une autre, sont discrètes et graves.
3. **La liberté de conception.** Écrire un moteur depuis une page blanche
   demande plus qu'appliquer une règle déjà écrite dans un contrat.
4. **L'étendue du contexte.** Tenir cinquante modules à la fois demande plus
   que corriger un fichier sous contrat.

Le volume de modifications mécaniques n'entre pas dans la décision : des
scripts s'en chargent et les tests les vérifient. La longueur d'un document non
plus.

Il en résulte cinq cas.

- **Opus 5.5 · Max** : règle agronomique nouvelle, moteur métier, scénarios de
  pénurie. Le porteur est le seul juge et l'erreur est silencieuse.
- **Opus 5.5 · Max** : règle métier sensible, isolation des données
  entre fermes, identité. Les tests ne suffisent pas à prouver l'absence de
  défaut.
- **Opus 5.5 · Très élevé** : outillage transverse, découpage ou refonte
  large. Vérifiable par les tests, mais à contexte étendu.
- **Opus 5.5 · Élevé** : fonctionnalité délimitée sous contrat écrit,
  dépendances, corrections, configuration. Les tests et la CI jugent.
- **Sonnet 5.5 · Moyen** : documentation, registres et roadmap sans code.

Les lignes déjà terminées gardent le modèle et l'effort réellement employés :
elles sont un relevé, pas une consigne. Le 10 octobre 2026, à la demande du
porteur, Opus 5.5 et Sonnet 5.5 remplacent Opus 5 et Sonnet 5 sur les lignes à
venir ; les lignes terminées gardent le nom du modèle employé.

## 1. Où en est le projet

| Tranche | État | Constat de l'audit |
| --- | --- | --- |
| 1 · Plan physique OTF | ✅ | lecture GET-only, cache, saisons, plan ; 404 tests verts au total le 19 septembre 2026 |
| 2 · Matériels, apports et suivi | ✅ | 2.1 à 2.10 terminées, recette dans `docs/recette-tranche-2.md` ; **extension séries débloquée le 26 septembre 2026, contrat `docs/series-contract.md` validé par le porteur le 28 (D-022)** ; **prérequis 5.0 ✅ close le 29 septembre 2026, surface mouillée en aspersion alignée sur les planches, recette réelle passée sur la ferme** ; **5.1 ✅ close le 29 septembre 2026 : trois PR fusionnées et déployées le jour même, recette réelle passée sur trois séries de la ferme sans écart, un défaut de présentation corrigé (docs/recette-series.md)** |
| 3 · Ressource, faisabilité, planification | ✅ | **close le 13 novembre 2026 à 19 h 28 sur le mot de clôture du porteur, avec la 3.9 (tag `v0.2.0`)** ; **la 3.8 ter et la 3.8 quater closes par lui le même soir, à 21 h 48** ; 3.1, 3.2, 3.3 ✅ ; **3.4 ✅ close le 25 septembre 2026, recette utilisateur entièrement passée sans défaut bloquant** ; **3.1 bis ✅ close le 25 septembre 2026, recette réelle du forage entièrement passée, trois défauts trouvés et corrigés le même jour** ; **cadrage 3.5.0 ✅ écrit et validé en entier par le porteur le 29 septembre 2026** (`docs/planning-contract.md`, D-024) ; **moteur 3.5 ✅ close par le porteur le 10 octobre 2026, développé en trois PR fusionnées le 29 septembre 2026** (#109, #110, #111) ; recette réelle faite le soir même sur la ferme (docs/recette-planning.md) : goutte-à-goutte et rampes de serre justes, pompe, réserve, plages et espacement respectés, quatre secondes de calcul ; mais sur les rampes de bloc à profil, la règle R11 sur-arrose le centre, vide la réserve et laisse trois blocs secs — **R13 tranchée le soir même (D-025) et PR de la portée ouverte** : la planche la mieux arrosée fixe la dose, une planche sous 50 % du débit ne commande pas, motifs « portée insuffisante » et « espacement », niveaux de réserve relus sur le plan fini ; PR #114 fusionnée et déployée ; **seconde recette réelle le soir même à 21 h 20** : la portée tient — un créneau de 2 h par bloc, 69 m³ pour 93 mobilisables, blocs 3, 8 et fleurs 3 servis — mais la garde de la réserve est inopérante avec un minimum de sécurité à 0 : 21 m³ tirés d'une réserve à sec la nuit de mercredi, « manque d'eau 0,00 » ; correction faite le 2 octobre 2026, PR #125 fusionnée et déployée le 3 octobre — projection non bornée par zéro jusqu'à la fin de l'horizon, raccourcissement par bissection, test des chiffres de la ferme qui échouait d'abord, carte d'un calcul antérieur datée — ; **troisième recette réelle le 5 octobre 2026** : recalcul du matin et semaine nouvelle constatés, recalcul à la demande en 2 s, refus et carte datée vérifiés, niveaux de réserve retrouvés à la main, jamais sous 0 ; la pénurie reste hors d'atteinte cette semaine, la garde n'est prouvée que par le test des chiffres de la ferme ; cinq constats au jugement du porteur (points 29 à 33) ; **quatrième recette le soir même, pénurie fabriquée** sur le mot du porteur : la garde tient sur la ferme — jamais sous le minimum, 0,001 m³ quand il vaut 0, 20,00 et 40,00 exactement quand il est relevé —, vagues décalées au rythme du forage, limite de prélèvement et limite journalière tenues, point 19 fermé ; points 29, 30 et 32 tranchés par le porteur (D-028, D-029), R1 retiré par une PR ouverte le soir même, trois constats nouveaux (points 34 à 36) ; **le 8 octobre 2026**, les quatre PR du 5 octobre fusionnées et déployées, recette du retrait de R1 faite sur ordinateur et à 390 px (point 32 fermé), point 28 fermé (101 ms sur la CI, budget du test à 500 ms, D-031, PR #144 fusionnée et déployée le soir même) ; **le 9 octobre 2026, points 33 et 35 corrigés sur le mot du porteur (PR #156 fusionnée et déployée le jour même) : la pompe nomme ce qui la tenait, l'espacement l'emporte sur la pluie, la coupe sous limite journalière porte son nom ; point 36 tranché (D-037, D-038) et corrigé le jour même, PR #158 fusionnée et déployée le jour même : chaque planche reçoit sa part en pénurie, la note du manque d'eau explique l'écart ; clôture par le porteur après sa recette du point 36 sur le site ; point 34 instrumenté le jour même sur son mot, journaux de durée du recalcul côté serveur, PR #160 fusionnée et déployée le jour même, journaux lus le soir même par l'assistant dans le Chrome du porteur sur son mot : 2,3 s par recalcul vu du navigateur, 1,0 s de serveur chronométré, aucune phase longue ni variable, le 3 s à 45 s non reproduit, cause encore à nommer, le porteur tranche le soir même d'attendre une occurrence ; recette 3.3.1 du point 4 faite le soir même sur le site par l'assistant dans le Chrome du porteur : sous abri, besoin à l'objectif seul, ET0 informative, jugement au porteur ; le 10 octobre 2026, recette du point 36 faite sur le site par l'assistant dans le Chrome du porteur, pénurie fabriquée : chaque planche reçoit sa part réservée, la dernière examinée comprise, la note du manque d'eau se trompe de cause sur un résidu d'arrondi de 0,002 m³ (point 41) ; point 41 tranché par le porteur le jour même (D-040) et corrigé, la note tolérant le résidu que le moteur tolère déjà, PR #164 fusionnée et déployée le jour même, recette sur le site faite le jour même par l'assistant dans le Chrome du porteur, la note absente ; points 4, 36 et 41 fermés par le porteur le jour même, point 34 laissé en veille, non bloquant ; 3.5 close par le porteur le 10 octobre 2026** ; **interface 3.6 ✅ close le 29 septembre 2026 : PR #112 fusionnée et déployée, recette réelle passée sur la ferme, 390 px sans débordement** ; **cadrage 3.7 : contrat écrit et validé par le porteur le 30 octobre 2026** (`docs/replanning-contract.md`, D-051), six questions tranchées d'un mot (« Je suis d'accord avec toutes tes suggestions »), **code commencé le 31 octobre 2026 en Fable 5.1 · Très élevé** : PR 0, le déplacement sans changement de la description de la contrainte limitante hors du moteur, qui touchait la limite de 600 lignes (#208, fusionnée et déployée à 02 h 02) ; PR 1 sur 5, la lecture des refus (D-030, point ouvert 31) — le service passe au moteur les créneaux refusés de la semaine, le placement les évite comme une plage horaire, le motif « créneau refusé », le cas du tunnel 4 rejoué en test —, fusionnée et déployée à 02 h 17 (#209), le point 31 se fermant après recette sur le site ; PR 2 sur 5, le recalcul sur événement (règles 4 à 10 : liste fermée des événements, calcul après la réponse, déclencheur nommé dans l'en-tête, identité des propositions reproduites, deux calculs croisés), fusionnée et déployée à 02 h 34 (#210) ; PR 3 sur 5, les suggestions sur les arrosages validés (règles 11 à 17 : dose utile, « Annuler », « Réduire à X mm », jamais allonger, matériel retiré, limite posée après coup, « Garder »), domaine et persistance, sans écran, fusionnée et déployée à 03 h 01 (#211) ; PR 3 bis, « Ce qui a changé » depuis le calcul précédent (règle 25 : propositions apparues, retirées, déplacées ou de dose changée, suggestions nouvelles, planches entrées dans « Non placé » ou sorties, écart du manque d'eau), enregistré avec le calcul, sans écran ni migration, fusionnée et déployée à 03 h 20 (#212) ; PR 4a, le retard d'une irrigation planifiée et le réglage R14 (règles 18 à 20 : « en retard » une tolérance après l'heure prévue, « non faite » le créneau passé, son eau ne change pas, jamais annulée par le logiciel ; R14 à 30 min au départ, dans le pli « Réglages du planning »), sans libellé sur la carte encore, fusionnée et déployée à 03 h 38 (#213) ; PR 4b, les deux notifications (règles 21 à 24 : l'alarme « en retard » programmée pour le début plus R14, la notification du calcul du matin sur les suggestions des prochaines 24 heures, une par calcul, jamais après un geste à l'écran, Worker inchangé), migration 0021 additive, fusionnée et déployée à 06 h 17 (#214) ; PR 5 sur 5, l'écran et le parcours P12 (le pli « Ce qui a changé », les suggestions avec leur raison et leurs deux boutons « Appliquer » et « Garder », le signal « En retard » ou « Non faite » sur la carte avec « Recalculer le plan » ; P12 aux deux largeurs : une pluie saisie et le plan recalculé seul, un refus et le besoin replacé, une limite posée après coup et la suggestion « Annuler » appliquée, remise en état ; 28 parcours), fusionnée et déployée à 06 h 39 (#215) ; **recette réelle faite le jour même sur la ferme**, dans le Chrome du porteur, sur son « vas-y » (`docs/recette-3.7.md`) : conforme au contrat, le point 31 prouvé sur le site ; trois défauts et une trace de données à son jugement — cartes « Validée » fantômes après annulation (défaut antérieur à la 3.7), message « Suggestion appliquée » fugace, « déplacée » à l'identique à la minute, pluie saisie qui ne se retire pas —, **les quatre corrigés le jour même sur son mot (« Oui, les quatre », PR #220)** : la carte d'un arrosage annulé lit « Annulée », hors du compte des validées et de leur volume, le message de la suggestion appliquée dans le bandeau de la section, « déplacée » à la minute, « Retirer la mesure » dans « Pluie mesurée » ; PR #220 fusionnée sur son mot et déployée à 12 h 14, vérification sur la ferme de 12 h 15 à 12 h 17 dans le Chrome du porteur : les deux cartes des arrosages annulés lisent « Annulée » et sortent du compte (« 0 validée », 39,52 m³ au lieu de 45,504 m³), les 3 mm fabriqués du 31 octobre retirés par « Retirer la mesure » (semaine revenue à 0,9 mm, plan recalculé à 12 h 16 « après la pluie saisie au pluviomètre »), plus aucune ligne « déplacée » à heures identiques, rien d'autre changé ; **3.7 ✅ close par le porteur le 31 octobre 2026 à 12 h 23, point 31 fermé** ; **contrat de la 3.9 ✅ écrit et validé par le porteur le 30 octobre 2026** (`docs/shortage-contract.md`, D-052) : vingt-huit scénarios de pénurie chiffrés sur la ferme de test, trois jeux de données, non-régression complète, revue de sécurité des frontières et de l'isolation, recette finale en pénurie fabriquée sur la ferme, publication et tag `v0.2.0` ; huit questions tranchées par lui le jour même (« d'accord avec tout. ») ; **code commencé le 8 novembre 2026 au soir** sur le dépôt public, une PR `fix/` par règle tranchée : correction 1 sur 4 en ligne (#11), l'arbitrage validé en parts réservées (D-077) ; correction 2 en ligne (#12), le budget net du manque sous le minimum et la part placée à côté de la part visée (D-079) ; correction 3 en ligne (#13), le report sans bascule d'un calcul à l'autre (D-080) ; correction 4 en ligne (#14), la part du dernier jour (D-081) ; l'écran d'arbitrage présenté comme un plan d'assolement, décidé par le porteur le 8 novembre 2026 à 20 h 40 (D-078), sa maquette validée par lui le 9 novembre 2026 à 11 h 40, en ligne le 12 novembre 2026 (#17, D-083) ; **3.8 commencée le 7 novembre 2026 sur le « vas-y » du porteur** : plus de mode simple ou complet, un seul mode et des fonctionnalités à la carte (D-067), **contrat écrit le jour même** (`docs/feature-selection-contract.md`) sur ses douze réponses, les autres précisions tranchées par la recommandation sur sa consigne ; codée en sept PR (#271 à #276, puis #278 pour le premier lot de ses retours en ligne) ; **3.8 close par le porteur le 8 novembre 2026**, des modifications restant possibles plus tard ; **3.8 bis, calculateur d'irrigation, codée la nuit du 7 au 8 novembre 2026** sur le mandat du porteur (D-070) : onzième case, « Calculer depuis le matériel » dans le formulaire d'un réglage, quatre exemples sourcés, étiquette de provenance (migration additive 0029), parcours P25 ; **validée par le porteur le 8 novembre 2026 à 11 h 25 en ligne (« Ok, ça me paraît réaliste. Je valide comme ça. ») ; les ajouts de réalisme proposés (pertes, sol, pompe, hydraulique) écartés par lui** ; deux défauts d'affichage corrigés ; **3.8 ter, créneaux protégés nommés, code commencé la nuit du 7 au 8 novembre 2026** sur le même mandat (D-071), en cinq PR : PR 1, le module de domaine (`lib/domain/planning/protected-slots.ts`, #282, déployée) ; PR 2, le placement, qui évite les créneaux et nomme le motif « créneau protégé » (#283, déployée) ; PR 3, la persistance (migration 0030, historique de chaque version), le service relisant les créneaux à chaque calcul (#284, déployée) ; PR 4, « Réduire » ou « Annuler » suggéré sur un arrosage validé qui tombe dans un créneau protégé, et le signal sur l'irrigation réelle faite pendant l'un d'eux (#285, déployée avec le correctif qui suit) ; le correctif du journal (#286, déployée) : une suppression refusée dans la même milliseconde que la précédente n'y écrit plus rien, défaut de la PR 3 que la CI de `main` a montré ; PR 5, l'écran : la section « Créneaux protégés » du pli « Réglages du planning », leur journal, l'avertissement de « Planifier » et le parcours P26 (#287, déployée) ; code terminé ; relu en ligne par le porteur le 8 novembre 2026 ; **3.8 ter close par lui le 13 novembre 2026 à 21 h 48** |
| Q · Socle qualité | ✅ | Q0 hébergement Cloudflare (**close formellement le 3 octobre 2026, site Sites supprimé, D-016 close**), Q1 gouvernance, Q2 tests de persistance, Q3 frontières outillées et Q4 dépendances ✅ (18, 19 et 20 septembre 2026) ; Q5 parcours navigateur ✅ (20 septembre 2026) ; Q6 découpage ✅ (21 septembre 2026, neuf PR). Le socle est entier : tout le code écrit à partir de maintenant est protégé dès sa première ligne ; un aléa du parcours P9 noté le 5 octobre 2026 (point 37 de l'état), clic après rechargement parti avant l'hydratation, corrigé le 8 octobre 2026, PR #145 fusionnée et déployée le soir même ; **lot eslint 10 codé et en ligne le 22 novembre 2026** (D-292, section Q4, #174) : l'alerte minimatch de l'outil de lint fermée, sur le « vas-y » du porteur ; sept alertes modérées de `next` restent, pour un lot à part ; **lot `next` 16.4.6 codé le 22 novembre 2026** (D-296, section Q4) : `next` et `eslint-config-next` 16.4.3 → 16.4.6, `pnpm audit` ne signale plus rien, **en ligne le 22 novembre 2026 à 15 h 21** (#179) ; **icône de l'onglet déclarée le 22 novembre 2026** (D-298, parcours P0) : plus d'erreur 404 sur `/favicon.ico` dans un navigateur ordinaire ; **module installable sur le téléphone, avec son logo, corrigé le 24 novembre 2026** (D-302, parcours P0) : manifeste demandé avec la session Access, icônes PNG 192 et 512, logo « planches dans la goutte » choisi par le porteur, partout (onglet, application, iPhone, notification, site public) ; **parcours à cheval sur minuit corrigés le 27 novembre 2026** (D-355, section Q5, point ouvert 71) : P63, P12 et P37 ne dépendent plus d'une suite qui passe minuit, **en ligne le 28 novembre 2026 à 15 h 28** (#259) ; **horloge fixée des parcours codée le 30 novembre 2026** (D-362, section Q5, point ouvert 72) : P67 et la hauteur de « Semaine » de P40 ne dépendent plus du jour où la suite tourne, budgets inchangés |
| 4 · Généralisation et intégration OTF | ⬜ | espaces isolés et `otf_farm_id` existent ; le reste est à cadrer avec OTF. **Elle s'ouvrira par la démo guidée (4.0)** : contrat `docs/demo-guided-contract.md` **validé par le porteur le 8 novembre 2026** (D-096), code D1 à D4 après la 3.9, D4 (Cloudflare) sur accord exprès ; **D1 (garde-fous du mode démo) codée le 13 novembre 2026** sur sa branche (D-103), PR après le tag `v0.2.0` ; **D2 (fermes fictives et date simulée) codée la même nuit** sur la sienne (D-104), PR après celle de D1 ; **D3 (visite guidée) codée la même nuit** sur la sienne (D-105), PR après celle de D2 ; **4.8 (site public, confidentialité, adresse de retour d'OTF) codée le 17 novembre 2026** sur le « vas-y » exprès du porteur, avant la fin de la fusion des moteurs (D-153) : **en ligne le 17 novembre 2026 à 21 h 59** (#86) ; adresse de contact posée, textes validés et **formulaire d'OTF envoyé par le porteur le 18 novembre 2026 à 20 h 13, en attente chez OTF : 4.8 close** (#90, **en ligne le 18 novembre 2026 à 21 h 38**) ; **la Tranche 4 se code désormais sans attendre la fin de la fusion des moteurs** (D-154) ; **4.1 et 4.2 (identité de la ferme et isolation) commencées ensemble le 17 novembre 2026 au soir, en Opus 5.5 · Max, sur le choix du porteur** (D-155) : règles écrites (section 5 bis du contrat), trois PR ; PR 1 sur 3, la clé d'espace dans chaque requête, **en ligne le 18 novembre 2026 à 0 h 35** (#87) ; PR 2 sur 3, l'identité lue chez OTF et le rattachement automatique (D-156), **en ligne le 18 novembre 2026 à 10 h 41** (#88), sur le « vas-y » exprès du porteur ; PR 3 sur 3, le régulateur des appels par ferme (D-157), **en ligne le 18 novembre 2026 à 11 h 25** (#89) ; **contrat de la 4.3 écrit le 18 novembre 2026** (D-158, F349 à F370, section 6.3 du contrat ; #91, **en ligne le 18 novembre 2026 à 22 h 21**), avant le code : chaque ferme reliée par OAuth, jetons chiffrés, un seul renouvellement à la fois, régulateur partagé entre les instances du serveur, budget du jour mesuré d'abord, ce que la revue de l'isolation lui confie ; code sur le « vas-y » du porteur, essai de bout en bout à l'accès d'OTF ; **revue de l'isolation par un second fil faite le 18 novembre 2026** : un défaut à corriger avant la 4.6 (un appareil partagé reçoit les notifications de deux espaces), le reste repris au contrat de la 4.3 ; **ce défaut corrigé le 18 novembre 2026 au soir** (D-159, F371 à F378, section 5 quater du contrat : un appareil, une personne ; #92, **en ligne le 18 novembre 2026 à 22 h 52**) ; **preuves C1 et C2 de la revue écrites la même nuit** (D-160, F379 et F380, section 5 quinquies du contrat : passage « rattachement », contrôle de cohérence des espaces ; #93, **en ligne le 19 novembre 2026 à 0 h 49**) ; **4.3, PR 1 sur 5 codée la nuit du 18 au 19 novembre 2026, sous le mandat de nuit du porteur** (D-161, F381 à F390, section 6.3 bis du contrat) : le compteur partagé des appels à OTF, une lecture complète à la fois par ferme, le compte du jour, **en ligne le 19 novembre 2026 à 1 h 33** (#94) ; **PR 2, le coffre des jetons, en ligne le 19 novembre 2026 à 8 h 17** (#96, D-163, fusionnée à 7 h 55, run 44475742993 vérifié job par job : « Application », « Workers Cloudflare », « Parcours navigateur », « Déploiement Cloudflare » et « Déploiement de la démonstration », verts) ; **PR 5, les tests de contrat des routes, codée la même nuit, avant la PR 2** (D-162, F391 à F396, section 6.3 ter du contrat) : chaque route vérifiée dès sa réponse, un écart arrête la lecture sans rien ranger, `GET /me` à plusieurs structures refusé partout, **en ligne le 19 novembre 2026 à 2 h 10** (#95) ; **PR 2, le coffre des jetons, codée la même nuit** (D-163, F397 à F403, section 6.3 quater du contrat) : jetons chiffrés liés à leur ferme et à leur rôle, rotation de la clé maîtresse, table du raccordement, endormi sans clé ; PR ouverte, **fusion après la relecture, par le porteur, des lignes changées de la politique de confidentialité** (F367) ; **4.4, code commencé le 20 novembre 2026** sur le « vas-y » du porteur, en Opus 5.5 · Élevé : PR 1 sur 5 (D-222, F581), l'état de l'accueil et l'espace existant marqué « accueil fait avant la 4.4 », valeurs inchangées ; la bascule des défauts et le bandeau « À finir » passent aux PR des étapes ; PR 2 en trois (2a, 2b, 2c ; D-223, F582) : **PR 2a**, la commune choisie par la personne, le siège seulement d'un geste, en dernier recours, sans commune ni météo, ni gel, ni ET0, et le bandeau « À finir : commune de la ferme. » ; **PR 2b** (D-224, F583), parcelles et abris classés par la personne, « à classer » sinon, sans besoin calculé (migration 0035) ; **PR 3** (D-225, F584), le sol : ni TEW ni REW préremplis pour une ferme neuve, la texture (FAO-56, tableau 19) les propose, l'étape « Sol » confirmée par le sol de chaque parcelle (migration 0036) ; la texture d'OTF à l'accès d'OTF ; **PR 4a** (D-226, F585), les racines : une ferme neuve n'hérite plus du plafond de 0,60 m de l'asperge et du melon, elle part de la FAO ; **PR 4b** (D-227, F586), la région d'origine des cultures dite sur chaque fiche, une ferme neuve d'une autre région avertie sur les cultures du CRIIAM ; **PR 4c** (D-228, F587), l'étape « Rattachez vos espèces » : les propositions cochées, rattachées d'un geste, l'étape « Cultures » confirmée ; **PR 4d** (D-231, F590), le modèle des 40 rattachements du porteur ; **PR 5a** (D-229, F588), « Réglages à relire » : chaque groupe avec sa source, validé ou passé, aucun planning avant la validation du groupe « Planning » ; **PR 5b** (D-230, F589), la vérification finale : groupes confirmés ou passés, ce qui reste inconnu avec son lien ; **4.5, PR 1 sur 5 codée le 20 novembre 2026** (D-240, F600 à F607, section 10 bis.11 du contrat) : le registre des tâches attendues, quatre tâches du matin, un test qui échoue pour tout déclencheur planifié absent du registre ; PR ouverte, fusion après la chaîne de la 4.4 et le lot K ; **PR 2, première partie, codée le même jour** (D-241, F608 à F613, section 10 bis.12) : la veille de 9 h qui prévient l'exploitant, et la page « État du module » ; PR ouverte, fusion après la PR 1 ; **PR 2, seconde partie, codée le même jour** (D-242, F614 à F618, section 10 bis.13) : chaque ferme sur la page d'état, les appels à OTF comptés par ferme, et un garde qui fait échouer les essais pour tout journal sensible ; PR ouverte, fusion après la première partie ; **PR 4, première partie, codée le même jour** (D-243, F620 à F626, section 10 bis.14) : l'export hebdomadaire chiffré de la base, fait par le porteur sur son ordinateur (`pnpm backup:export`), reçu en mémoire et contrôlé avant d'être chiffré, au registre des tâches avec le geste « J'ai fait l'export du … » ; PR ouverte, fusion après la PR 2 ; **PR 4, seconde partie, codée le même jour** (D-244, F627 à F635, section 10 bis.15) : l'essai de restauration S1 à S3 (`pnpm backup:rehearse`), joué en simulation, et la restauration d'une base perdue depuis un export (`pnpm backup:restore`) ; PR ouverte ; **essai chez Cloudflare réussi le 20 novembre 2026**, sur le « vas-y » du porteur (S1 à S3, bases d'essai détruites), fusion après la première partie ; **PR 4, troisième partie, codée le même jour** (D-245, F636 et F637, section 10 bis.16) : l'essai de restauration au registre des tâches, une fois par trimestre, et son geste « J'ai fait l'essai du … » sur la page d'état ; PR ouverte, fusion après la seconde partie ; **PR 3, première partie, codée le même jour** (D-246, F640 à F648, section 10 bis.17) : le moteur de l'effacement d'une ferme (demande, sept jours d'attente, effacement par lots bornés repris au passage suivant, tâche « farm-erasure » du matin, ligne « Effacements » de la page d'état), migration 0040 ; PR ouverte, fusion après la troisième partie de la PR 4 ; le geste dans « Réglages » viendra avec la seconde partie, après la fusion de la 4.4 ; **PR 5, première partie, codée le même jour** (D-247, F649 à F653, section 10 bis.18) : la conservation table par table (chaque table de la base a sa durée et qui l'efface, en code et au contrat) et la tâche « Purges de conservation » du matin, sans migration ; PR ouverte, fusion après la première partie de la PR 3 ; **PR 3, deuxième partie, codée le même jour** (D-248, F654 à F656, section 10 bis.19) : le Worker de notification oublie les appareils d'une ferme effacée avant que l'effacement soit noté fait, et les abonnements sans réponse depuis 90 jours ; PR ouverte, fusion après la première partie de la PR 5 ; la demande dans « Réglages » en troisième partie, après la 4.4 ; **PR 5, deuxième partie, codée le même jour** (D-249, F657 à F659, section 10 bis.20) : la page de confidentialité dit chaque durée tenue par le code, avec la phrase des 30 jours telle qu'approuvée, **texte relu par le porteur avant la fusion** ; les exports gardés cinq semaines au plus ; « Que faire quand… » pour l'exploitant ; PR ouverte, fusion après la deuxième partie de la PR 3 ; **PR 5, troisième partie, codée le même jour** (D-250, F660 à F664, section 10 bis.21) : le journal d'accès du support (12 mois, effacé avec la ferme) et les coûts du mois sur la page d'état, comparés à l'offre de Cloudflare, sans appel à Cloudflare ; migration 0041 ; PR ouverte, fusion après la deuxième partie ; **PR 3, troisième partie, codée le même jour, après la fusion de la 4.4** (D-251, F665 à F669, section 10 bis.22) : « Supprimer ma ferme et mes données » dans Réglages, après le nom de la ferme tapé ; l'espace figé sur chaque page, sans appel à OTF ni saisie, annulable jusqu'à l'effacement ; l'effacement sans attendre sur la page d'état, sur demande écrite ; sans migration ; PR ouverte, fusion après la troisième partie de la PR 5 ; **revue de l'isolation de la 4.3 à la 4.5 (condition E8 du pilote) faite le 22 novembre 2026** par un fil à part (Opus 5.5 · Max, `main` à `ba8cbde`, rapport `/mnt/project-files/tranche-4/revue-isolation-fermes-2026-11-22.md`) : aucune fuite de données entre fermes ; un défaut à corriger avant l'essai E2 et le pilote, le message du matin et le rappel du soir partagent leur identifiant d'alarme d'une ferme à l'autre (un message perdu, noté parti), correctif retenu, dans un fil de code à part ; D2 et D5 fermés, D3 à la 4.3 PR 4, D4 avec ce correctif ; correctif et D4 fusionnés le même jour (#176, D-293) ; E8 pas encore cochable (D3, relecture de la 4.3 PR 3 et PR 4); **condition E6 (relecture juridique) levée par le porteur le 22 novembre 2026 à 17 h 50** (D-299 : aucun relecteur trouvé, il en prend la responsabilité) ; **la page publique de confidentialité ne promet plus de relecture** (D-300, 22 novembre 2026) |
| Extension · Alertes météo paramétrables | ✅ | demandée par le porteur le 9 octobre 2026, consignée en section 5 bis ; **contrat écrit le 30 octobre 2026** (`docs/weather-alerts-contract.md`, D-050) **et validé par le porteur le jour même** (« D'accord pour tout ») : température minimale, température maximale et pluie prévues, horizon de 1 à 7 jours, une alerte par critère et par jour visé, information seulement ; **code commencé le 31 octobre 2026 sur son « vas-y »**, en Opus 5.5 · Élevé : PR 1, le domaine (#224), PR 2a, la route d'envoi immédiat du Worker Web Push (#225), et PR 2b, l'enregistrement et l'envoi (#226, migration 0022), fusionnées et déployées ; PR 3, l'encart « Alertes météo » et le parcours P13 (#227), fusionnée et déployée le 31 octobre 2026 ; **recette réelle sur la ferme validée par le porteur le 6 novembre 2026** (« Oui, c'est bon, ça marche », 09 h 18) : 5 bis ✅ ; place confirmée par lui le 9 octobre 2026 après la 3.7 et avant la 3.8 ; 18 depuis le 27 octobre 2026, la 5 ter passant devant elle, puis 19 le même jour, la 2.11 passant devant la 3.7 ; 20 depuis le 30 octobre 2026, la 5 quater et la 5 ter passant devant elle |
| Extension · Alertes météo par culture (5 quinquies) | ✅ | **close le 14 novembre 2026 à 22 h 30 sur le mot du porteur** (« on peut marquer clos, mais on maintient le second audit ergonomique », D-118) ; **demandée le 6 novembre 2026** (idées A1 et A2 de la comparaison avec Tlaloc, aspersions à reconsidérer ajoutées le jour même) ; **contrat écrit et relu par le porteur le 6 novembre 2026** (`docs/weather-crop-alerts-contract.md`, D-058) : gel selon la culture (un seul seuil par espèce, marge de 3 ou 2 °C, curseur de microclimat), arrêt d'arrosage avant récolte, aspersions de jour sous abri à reconsidérer ; **code commencé le 6 novembre 2026 sur le mandat du porteur** (D-060), en Opus 5.5 : PR 1, le domaine (`lib/domain/crop-alerts/`, dix-neuf des vingt scénarios du contrat en tests, huit précisions consignées dans le contrat), codée le jour même ; PR 2, la persistance et l'envoi (migration additive 0026, `db/crop-alerts/`, `lib/services/crop-alerts-service.ts`, le scénario 13 en test, huit précisions consignées dans le contrat), codée le jour même ; PR 3, l'écran (l'encart « Alertes cultures » sous les alertes météo, parcours P21, huit précisions consignées dans le contrat), codée le jour même ; ces trois PR fusionnées et déployées le 6 novembre 2026 (#252 à #254) ; **recette réelle faite les 6 et 7 novembre 2026 sur son « vas-y »** (`docs/recette-5-quinquies.md`) : ses 24 légumes rattachés au jeu commun, la vraie alerte de gel du dimanche 8 novembre produite mais refusée par le service d'envoi, défaut corrigé le soir même (#258) ; l'alerte reçue ensuite sur son téléphone, mais seulement à son réveil, et le toucher n'ouvrant rien, deux défauts corrigés le soir même (#260, priorité haute, premier plan d'abord) ; à l'essai final du 7 novembre 2026, l'alerte arrive à l'heure sur son téléphone verrouillé et sonne, et le toucher ouvre le module ; jugement au porteur (D-014). Place : après la 5 ter, avant la refonte ergonomique et la 3.8 |
| Extension · Refonte ergonomique (charte du module) | ✅ | **close le 14 novembre 2026 à 22 h 30 sur le mot du porteur** (« on peut marquer clos, mais on maintient le second audit ergonomique », D-118) ; charte du module **validée par le porteur le 6 novembre 2026** (`docs/charte-module.md`, maquettes dans `/mnt/project-files/charte-module/`), polices sous licence SIL OFL 1.1, hébergées avec leur `OFL.txt` ; **code commencé le 6 novembre 2026 sur le mandat du porteur** (D-060), en Opus 5.5, CSS seul, en trois temps : R1, les jetons, les polices hébergées, le fond, les blocs et les rayons (neuf précisions consignées dans la charte), codé le jour même, fusionné et déployé le 7 novembre 2026 (#257) ; R2, les boutons, les onglets, les tableaux et les tuiles de totaux (cinq précisions consignées dans la charte), codé le jour même, fusionné et déployé le 7 novembre 2026 (#263) ; R3, les couleurs d'état, le bleu eau et les icônes au trait (cinq précisions consignées dans la charte ; la navigation de la charte revient à la 3.8), codé le jour même, fusionné et déployé le 7 novembre 2026 (#264) ; un défaut de R3 trouvé le 7 novembre 2026 au contrôle de départ de la 3.8 et corrigé (le composant des icônes, nommé `icon.tsx`, pris par le cadre pour l'image de l'onglet de la page, que chaque page demandait en vain, erreur 404 ; renommé `line-icon.tsx`) ; **relecture visuelle du porteur le 7 novembre 2026** : lisible, mais trop proche d'avant et pas assez « OTF » (captures avant, après et aujourd'hui dans `/mnt/project-files/refonte-avant-apres/`) ; **deuxième passe, R4, décidée le jour même sur une maquette validée par lui** (D-068) : plan sans bandeau vert foncé, moins de cadres, étiquettes écrites normalement, titre de page à la taille de la charte, barre anthracite au téléphone ; CSS et habillage seulement, en Opus 5.5 · Élevé ; **R4 codée le 7 novembre 2026 au soir, juste après le déploiement de la PR 7 de la 3.8** : barre du haut commune (blanche à l'ordinateur, anthracite avec la cloche au téléphone), menu en colonne collée au bord gauche, titre à la taille de la charte avec son « ? » au trait, état des données d'OTF en une ligne, plan et planche choisie en blocs blancs, étiquettes écrites normalement, cadres dans les blocs remplacés par des fonds alternés ; chaque page comparée à la maquette aux deux largeurs ; relecture du porteur à venir. Place : après la 5 quinquies, avant la 3.8 ; R4 juste après la 3.8, avant la 3.8 bis |
| Extension · Audit ergonomique (3.8 quater) | ✅ | **audit du 7 novembre 2026** (`/mnt/project-files/audit-ergonomie/audit-ergonomie-module-2026-11-07.md`, quatorze propositions classées) **retenu en entier par le porteur le jour même** (D-069) : les quatorze points sont décidés, pas facultatifs ; consigné en section 3.8 quater ; après la 3.8 bis et la 3.8 ter, avant la 3.9, en trois lots, le premier étant les petits points 7, 4, 9 et 11 ; **lot 1 codé la nuit du 7 au 8 novembre 2026** sur le mandat du porteur (D-072, parcours P27, #288 en ligne le 8 novembre à 04 h 29) : titre d'onglet par page et page introuvable en français, ordre naturel des listes et périmètre d'un objectif cherché et rangé par jardin, saison et commune là où elles servent, historique ouvert sur les irrigations réalisées ; **relu et validé par le porteur le 8 novembre 2026** (E4 compris : au téléphone aussi, le périmètre d'un objectif garde ses groupes par jardin et sa recherche) ; **lot 2 : contrat écrit le 8 novembre 2026** (`docs/audit-ergonomie-lot2-contract.md`, D-073, #289 en ligne) ; **PR 1 du lot 2, le téléphone, codée le 8 novembre 2026** (parcours P28, précisions F15 à F22, #290 en ligne) : barre du bas à quatre entrées et « Plus », saison dans la ligne du titre, bandeau des alertes système replié sur la cloche, planning replié, tuiles sur deux colonnes, pastilles d'aide à 44 px ; **PR 2 du lot 2, le domaine « Aujourd'hui » et « Fiabilité du calcul », codée le 8 novembre 2026** (`lib/domain/today/`, `lib/services/today-service.ts`, précisions F23 à F30, #291 en ligne), sans écran ; **PR 3 du lot 2, les écrans, codée le 8 novembre 2026** (parcours P29, précisions F31 à F42) : la page « Aujourd'hui », première du menu et page d'arrivée, ses cinq blocs et la zone « Fiabilité du calcul » avec le geste de chaque ligne, la pastille du menu en ambre ; relecture en ligne du porteur à son retour ; **retours du porteur du 8 novembre 2026** : « Non placé » replié et l'ordre de « Matériel et placement » (#295), « Besoin par culture » (#296) ; **« Aujourd'hui » en tableau de bord** (D-074, `docs/aujourdhui-tableau-de-bord-contract.md`) : maquette validée par le porteur le 8 novembre 2026, entrée de menu détachée, « Tout est fait » tel que prévu (son choix), trois PR (contrat et domaine, écrans, « Tout est fait »), la PR 1 en ligne (#297), la PR 2 (les écrans, P30) en ligne (#298), la PR 3 (« Tout est fait ») en ligne (#299) ; légende de la frise corrigée après le retour du porteur (T19 : « Non faite » en rouge, seulement les couleurs présentes) ; **lot 3 : contrat validé par le porteur le 8 novembre 2026** (`docs/audit-ergonomie-lot3-contract.md`, D-076), trois PR ; **PR 1 du lot 3, le planning et les arrosages (points 5 et 6), codée le 8 novembre 2026** (parcours P31a, précisions F52 à F61) : cartes de tête « À valider », « Faites », « En retard », planches non servies rangées par motif avec l'action vers « Matériel », formulaire sans présélection, faisabilité en phrase d'action, « À traiter » en tête puis une ligne par irrigation et par jour, « Annuler » dans le menu « … », « Fait comme prévu » (#301 en ligne) ; **PR 2 du lot 3, les PR 2 et 3 réunies (points 12, 13, 10, 8 et 14), en ligne le 8 novembre 2026** (#303 de l'archive, parcours P31b et P31c, précisions F62 à F71) : espèces à rattacher en tête avec « Rattacher comme… » confirmé, « Observer » sur une jauge inconnue et les jardins pareils en une phrase, trois modèles d'alerte et l'état de cet appareil, « Besoin en eau par culture » et les replis « Pour les experts », un seul tableau des K_abri, « Aller au contenu », cibles de 44 px au téléphone et contraste mesuré ; **lot 3 complet, validé par le porteur le 8 novembre 2026 à 19 h 20** ; **3.8 quater close par le porteur le 13 novembre 2026 à 21 h 48** | Opus 5.5 · Élevé pour le lot 1, Très élevé pour les lots 2 et 3 et le tableau de bord (voir le bloc 3.8 quater) |
| Extension · Finitions, graphique des réserves et vue satellite | 🔶 | **trois chantiers de code inscrits le 13 novembre 2026** (D-107, section 5 sexies), **après le tag v0.2.0 de la 3.9 et avant l'audit ergonomique final**, dans cet ordre, un seul chantier de code à la fois : **style « un peu plus joli »** (cinq touches de la maquette validée, patch R5 à refaire sur le dépôt public, habillage seulement), **graphique des réserves du sol** (variante B choisie par le porteur : une barre par jardin, planches en points, aucun calcul nouveau), **vue satellite** (le gratuit choisi par le porteur le 8 novembre 2026 : MapLibre et orthophotos IGN, contour des parcelles et des jardins lu dans OTF) ; **S1, le style, refait sur le dépôt public la nuit du 13 au 14 novembre 2026** sur le mandat d'autonomie du porteur (D-108), habillage seulement, aucune migration, **en ligne** (#39, déployée le 14 novembre 2026 à 3 h 27), relecture visuelle du porteur à venir ; les correctifs des points ouverts 67 et 68 en ligne (#40, #41) ; **S2, le graphique des réserves du sol, codé la même nuit** (D-109, précisions F194 à F200) : une barre par jardin ou abri au % du plein de maintenant, les planches en points, orange sous leur seuil, le prévu de dimanche en pointillé, « inconnue » jamais zéro, toucher une barre ouvre le pli ; aucun calcul nouveau, parcours P33 ; **en ligne** (#42, le 14 novembre 2026 à 5 h 12) ; relecture du porteur sur la version déployée ; **S3, la vue satellite : contrat écrit** (D-110, F201 à F213, sans migration SQL), **en ligne** (#43, le 14 novembre 2026 à 5 h 53), **validé par le porteur le 14 novembre 2026 à 15 h 41** ; **PR 1, le domaine, codée le jour même** (D-111, F214 à F223) : les contours d'OTF gardés dans l'instantané, cadrage, « en France », fonds, style, dessin de secours, sans interface, **en ligne** (#44, le 14 novembre 2026 à 16 h 51) ; conditions A, B et C levées le jour même, A et B dans le Chrome du porteur ; **PR 2, l'onglet « Vue satellite », codée le jour même** (D-113, F224 à F231) : MapLibre 6.16.0 chargé à l'ouverture, liste des jardins, bascule « Satellite / Dessin » mémorisée, dessin SVG sans WebGL, parcours P34, **en ligne** (#47, fusionnée le 14 novembre 2026 à 19 h 16, déployée à 19 h 34, run 43625642370) ; relecture du porteur sur sa ferme ; **ses premières remarques, le soir même** (D-115, F232 à F235) : la démonstration dessinée, la liste des jardins à la hauteur de la carte avec son ascenseur (#49) ; **S3 relue et validée par le porteur le 14 novembre 2026 à 21 h 11 : close** | Opus 5.5 · Élevé (style), Opus 5.5 · Élevé (graphique), Opus 5.5 · Très élevé (vue satellite) |
| Extension · Connexions matériel (capteurs météo, tensiomètres, électrovannes) | 🔶 | **demandée par le porteur le 7 novembre 2026**, consignée en section 6 bis (D-063) : brancher au module une station météo locale, des tensiomètres, puis piloter des électrovannes ; **trois recherches documentaires sans code** (une par fonction) ; **C3 (électrovannes) : contrat écrit le 7 novembre 2026** (`docs/valve-control-contract.md`, D-064), le module doit piloter, confirmation du porteur à chaque ouverture, rien de codé ni acheté ; C1 et C2 : aucun réglage ni aucune méthode décidés ; l'électrovanne touche la ferme réelle : rien n'est exécuté, documents seulement. Place : après la 3.9, avant la tranche 4 |
| Extension · Banc commun de saisons rejouées avec Tlaloc, et idées sans engagement | 🔶 | **décidé par le porteur le 7 novembre 2026** (D-065, section 6 ter) : le rejeu de saisons avec Tlaloc se place **après la 3.9, en recherche** : un contrat écrit d'abord, **aucun code sans son accord** ; quatre idées rangées sans engagement (archivage des prévisions J+1, formule du tensiomètre pour C2, heures de silence des notifications, ET0 horaire). **Archivage des prévisions J+1 à J+7 codé le 22 novembre 2026** sur le « vas-y pour tout » du porteur du même jour (D-297, `docs/forecast-archive-contract.md`, migration 0046, F748 à F754) : une photographie par jour et par exploitation, jamais écrasée, 24 mois, aucun appel externe de plus, aucun écran. **Code du banc lancé le 24 novembre 2026** en Opus 5.5 · Élevé, après réception des données du développeur de Tlaloc le 22 novembre 2026 : PR 1 = PR n° 17 du dépôt commun (fusionnée le 24 novembre 2026). **PR 2, le rejeu et les indicateurs, passe 1, fusionnée le 28 novembre 2026 à 22 h 45** (PR n° 18 du dépôt commun, approuvée par Nicolas, `0ee7e24` ; D-361) : les saisons 2009 (sèche), 2013 (humide) et 2019 (moyenne) rejouées, chaque côté jugé par le moteur commun ; côté OTF, l'objectif du lundi = l'ETM de la semaine + le rattrapage du manque (choix du porteur du 28 novembre 2026) ; côté Tlaloc, le plan rejoué tel quel ; la serre 62, sans débit, hors des indicateurs de la ferme ; sous abri, départ au 1er janvier à Dr = ½ × RAW. Eau apportée (juge OTF) : OTF 382, 289 et 416 mm contre 723, 595 et 738 mm pour Tlaloc ; jours de stress : 42,1, 32,6 et 41,0 contre 0, 0 et 0 ; l'eau d'été de Tlaloc est nommée « conduite du plan », non corrigée. **PR n° 20 à 23 fusionnées le 29 novembre** (heures réelles, eau sans créneau, passe 2 omise et dite). **Reste** : la lecture agronomique et la réponse de Nicolas sur les compléments d'été de Tlaloc. Rien d'autre n'est codé ni promis à Tlaloc | contrat : Sonnet 5.5 · Moyen ; code du banc : Opus 5.5 · Élevé, confirmé par le porteur le 22 novembre 2026 (10 h 46), avec relecture séparée du classement et du seuil de 50 % ; archivage des prévisions : Opus 5.5 · Élevé (fixé par son contrat) |
| Chantier · Partage des rôles avec Tlaloc et fusion des deux moteurs | 🔶 | **accord du porteur avec le développeur de Tlaloc le 7 novembre 2026** (D-066, section 6 quater) : le porteur termine la Tranche 3 (mode solo) ; Tlaloc prend l'automatisation (capteurs, électrovannes : C1 à C3 **confiés à Tlaloc**, recherches conservées) ; **avant la Tranche 4**, un chantier « fusion des deux moteurs » (comparaison fine puis synthèse en un logiciel commun, à partir du code de Tlaloc), qui absorbe le banc commun ; ergonomie : Tlaloc garde la sienne, chez nous les fonctionnalités se cochent à la connexion (intention rattachée à la 3.8). Rien n'est codé ni cadré ; **le 17 novembre 2026 (D-154), la Tranche 4 n'attend plus la fin de la fusion** (le moteur commun se branchera dessous), le banc commun est allégé à deux ou trois saisons sous réserve de l'accord de Nicolas, après la Tranche 4 s'il traîne, et deux chantiers de code peuvent avancer ensemble s'ils touchent deux dépôts différents ; **étape 2, le moteur commun, codée le 20 novembre 2026** dans son dépôt (v0.1.0 à v0.3.0, PR n° 11 à 14 du dépôt commun, approuvées par Nicolas et fusionnées le soir même) ; **étape 3, PR 1 sur 3, la jauge branchée sur le moteur derrière un interrupteur, codée le même soir** (D-270, section 6 quater) : rien ne change en ligne, chaque matin compare les deux calculs au journal ; PR recalée le soir même sur le moteur fusionné (v0.3.0, commit `a36ca0d`), **en ligne le 22 novembre 2026 à 3 h 39** (#158, fusionnée à 3 h 09, run 44974783445 vérifié job par job : les cinq jobs verts), après sa PR de découpage (#157, en ligne à 2 h 39) ; **étape 3, PR 2 sur 3, la jauge sur le moteur commun, faite le 24 novembre 2026** (D-301) après trois matins sans écart (22 à 24 novembre 2026, lus au journal) ; **étape 3, PR 3 sur 3, l'ancien calcul retiré, faite le 1er décembre 2026** (D-363) après une semaine sans écart (25 novembre au 1er décembre 2026, lue au journal) : la jauge rend les mêmes jours au bit près ; **l'étape 3 est faite** | contrat : Sonnet 5.5 · Moyen ; code : Opus 5.5 · Max (MC-26) |
| Chantier · Fusion des moteurs, étape 1 : script des cas de test (24 sexies) | 🔶 | **inscrit le 14 novembre 2026 sur le mot du porteur** (D-114, section 6 quater) : un programme qui fait tourner le code OTF actuel de la jauge sur les dix cas O01 à O10 du dépôt commun (calculés à la main, jamais exécutés) et sur les cas limites du contrat de fusion, et compare aux valeurs écrites ; il mesure, il ne modifie ni le module ni ses tests ; **après la vue satellite (S3, en ligne), avant l'audit ergonomique final** ; contrat de fusion : brouillon v0.1.1 avec les onze décisions du porteur du 14 novembre 2026 (MC-16 à MC-26), pas encore versé au dépôt commun ; **script écrit et lancé le soir même** (D-116, `docs/shared-engine-cases-contract.md`, `scripts/shared-engine-cases.ts`), sans rien changer au module ni à ses tests : **17 cas conformes, un écart** (O07 : le drainage du jour de remplissage, 0,7 mm dans le code, « inconnu » dans le cas, qui se trompe), deux valeurs non jouées (variante de Tlaloc) ; la correction du contrat commun (O07, et O08 : statut périmé, entrées incomplètes) attend l'accord du porteur ; rien n'est envoyé à Nicolas | Opus 5.5 · Élevé |
| Chantier · Audit ergonomique final (24 septies) | 🔶 | **inscrit le 14 novembre 2026 sur le mot du porteur** (« oui », 21 h 52), à la place que lui donnait D-107 : **après les finitions** (S1 à S3, la vue satellite close) **et le script des cas de test** (24 sexies, en ligne), avant tout nouveau chantier ; toutes les pages du module, sur plusieurs fermes, à l'ordinateur et au téléphone ; il reprend les remarques de la recette 3.9 et de la recette de la démonstration ; un rapport classé, que le porteur retient avant toute correction, chacune par sa PR ; **captures lancées le soir même, analyse rendue la nuit du 14 novembre 2026** (232 prises, 12 des 14 points du premier audit tiennent) ; **six lots de correction inscrits** (24 octies à 24 terdecies, D-117), **les six choix confirmés par le porteur le 15 novembre 2026** (D-137) | Captures en Sonnet 5.5 · Moyen, analyse en Opus 5.5 · Élevé |
| Chantier · Audit ergonomique final, lot C · Gestes sûrs (24 octies) | 🔶 | **inscrit le 14 novembre 2026** (D-117) d'après le rapport `audit-ergonomie-final-2026-11-14.md` : R6 (« Retirer la mesure » en style secondaire, « Valider les 3 propositions du jour » écarté de « Replier le jour », « Valider » seul en grand sur chaque proposition), A3 (boutons pâles, contraste mesuré 2,4 pour 1) et J10 (le bouton « i » qui recouvre le texte, cause à établir) ; **pourquoi ici** : petit, sans risque, et la demande la plus constante du porteur : l'empêcher de faire une erreur ; **premier lot**, premier à coder ; un contrat avant le code, une PR par point ; **commencé le 14 novembre 2026 au soir** : contrat court `docs/audit-ergonomie-final-lot-c-contract.md` (D-119, F236 à F242, P35), causes établies dans le code ; **R6 en ligne** (PR 1 sur 3, #53) ; **A3 en ligne** (PR 2 sur 3, #54) ; **J10 en ligne** (PR 3 sur 3, #55, D-121) : le lot est codé et en ligne en entier, reste sa recette ; **recette faite le 26 novembre 2026 sur la démonstration (ordinateur), conforme** : R6, A3 et J10 vus (« Valider » seul en grand, « Ajuster » et « Refuser » côte à côte ; « Retirer la mesure » en contour rouge, écarté de 32 px ; boutons indisponibles gris foncé sur gris clair ; « i » sans recouvrement) ; au téléphone (390 px, rejoué le même jour) : « Valider » 512 px de large, cases de planche à 90 × 100 px | Opus 5.5 · Élevé |
| Chantier · Audit ergonomique final, lot A · Le matin, l'essentiel (24 nonies) | 🔶 | **inscrit le 14 novembre 2026** (D-117) d'après le rapport `audit-ergonomie-final-2026-11-14.md` : R1 (« Aujourd'hui » annonce les arrosages de demain à valider et le manque d'eau de la semaine, **change le contrat de la page validé le 8 novembre 2026**, choix n° 2), R2 (un seul objectif d'une page à l'autre, **cause à établir dans le code d'abord**), J14 (gel annoncé sans alerte posée) et J13 ; **pourquoi ici** : la question n° 1 de l'audit ; choix n° 2 **confirmé par le porteur le 15 novembre 2026** (D-137) ; si la cause de R2 est dans le calcul de l'objectif, le coordinateur est prévenu avant de coder ; un contrat avant le code, une PR par point ; **commencé le 15 novembre 2026 l'après-midi** : contrat court `docs/audit-ergonomie-final-lot-a-contract.md` (D-138, F274 et suivantes), quatre PR (R1, R2, J14, J13) ; **R1 en ligne** (PR 1 sur 4, #71, D-138) ; **R2 en ligne** (PR 2 sur 4, #72, D-139) : cause dans l'affichage, pas dans le calcul de l'objectif ; **J14 en ligne** (PR 3 sur 4, #73, D-140) ; **J13 en ligne** (PR 4 sur 4, #74, D-141) : **le lot est codé et en ligne en entier**, reste sa recette ; **recette faite le 26 novembre 2026 sur la démonstration (ordinateur), conforme** : R1 (« L'eau manque », « Répartir l'eau » sur « Aujourd'hui »), R2 (26,7 mm et « 5 planches sur 10 ont un objectif » identiques sur « Aujourd'hui », « Objectifs et besoins » et l'historique), J14 (gel annoncé, alerte posée) vus ; J13 non rejoué ; au téléphone, la journée avant les tuiles (L6) | Opus 5.5 · Élevé |
| Chantier · Audit ergonomique final, lot B · Pénurie lisible (24 decies) | 🔶 | **inscrit le 14 novembre 2026** (D-117) d'après le rapport `audit-ergonomie-final-2026-11-14.md` : R3 (une phrase d'action, le détail du calcul dans un repli, quatre tuiles), R4 (un bouton « Répartir l'eau » depuis « Aujourd'hui » et le planning, l'écran de répartition en tête de « Ressources »), R5 (le nom de la culture sur la frise à toutes les largeurs), J7 (« Manque d'eau » compté seul en rouge) puis les remarques 2, 4 et 5 de la recette 3.9, rejouées sur un jeu de parcours qui les reproduit ; **pourquoi ici** : le cas où le module sert le plus est celui qui se lit le moins bien ; affichage seul, aucun calcul de pénurie ne change ; un contrat avant le code, une PR par point ; **commencé le 15 novembre 2026, la nuit** : contrat court `docs/audit-ergonomie-final-lot-b-contract.md` (D-122, F243 à F256), causes établies dans le code, sept PR ; le bouton « Répartir l'eau » sur « Aujourd'hui » attend le lot A ; **R3 en ligne** (PR 1 sur 7, #56, D-122) ; **R4 en ligne** (PR 2 sur 7, #57, D-123) ; correctif de l'écran de répartition qui se relisait lui-même en ligne (#58, D-129) ; **R5 en ligne** (PR 3 sur 7, #59, D-124) ; **J7 en ligne** (PR 4 sur 7, #60, D-125) ; **remarque 2 en ligne** (PR 5 sur 7, #61, D-126) ; **remarque 4 en ligne** (PR 6 sur 7, #62, D-127) ; **remarque 5 en ligne** (PR 7 sur 7, #63, D-128) : lot codé et en ligne en entier, reste la recette ; **recette faite le 26 novembre 2026 sur la démonstration (ordinateur), conforme** : R3 (phrase d'action, « Le détail du calcul » fermé, quatre tuiles), R4 (la répartition avant les ressources sur « Ressources »), R5 (« C02 · Poireau »), J7 (« Manque d'eau (5) » et « 5 sans objectif, pour information ») vus ; remarque 5 de la recette 3.9 rejouée (limite journalière posée à 0,05 m³ par jour : « Limite journalière atteinte (5) » et le motif dit dans la colonne), remarques 2 et 4 non reproductibles sur la démonstration (une seule semaine, aucun report) | Opus 5.5 · Élevé |
| Chantier · Audit ergonomique final, lot F · Démonstration (24 undecies) | 🔶 | **inscrit le 14 novembre 2026** (D-117) d'après le rapport `audit-ergonomie-final-2026-11-14.md` : J1 (la barre de la démonstration en une ligne au téléphone), J16 (seulement les moments qui ont un sens pour chaque ferme), le jeu de données (un objectif « ferme entière », une alerte de gel déjà posée sur la ferme « matériel et alertes », choix n° 4) et J9 côté démonstration (un seul nom pour la ferme) ; **pourquoi ici** : avant de montrer la démonstration à d'autres fermes (Tranche 4) ; un contrat avant le code, une PR par point ; **commencé le 15 novembre 2026 au soir**, sur le « vas-y » exprès du porteur (D-137) : contrat court `docs/audit-ergonomie-final-lot-f-contract.md` (D-143, F288 et suivantes), trois PR (J1 ; J9 et J16 ; le jeu de données) ; **J1 en ligne** (PR 1 sur 3, #76, D-143) : la barre de la démonstration tient en une ligne de 44 px au téléphone ; **J9 et J16 en ligne** (PR 2 sur 3, #77, D-144) : un seul nom pour la ferme, celui de l'exploitation ; chaque profil ne propose que les moments qui ont un sens pour lui ; **jeu de données codé** (PR 3 sur 3, D-145) : le gel posé d'avance sur la ferme « matériel et alertes », aucun objectif « ferme entière » inventé (choix du porteur) : **le lot est codé en entier**, reste sa recette ; **recette faite le 26 novembre 2026 sur la démonstration (ordinateur), conforme** : J16 (deux moments seulement pour la petite exploitation et pour « Matériel et alertes »), J14 (gel posé d'avance) vus ; J1 rejoué au téléphone (barre de 45 px) | Opus 5.5 · Élevé |
| Chantier · Audit ergonomique final, lot E · Mots et chiffres (24 duodecies) | 🔶 | **inscrit le 14 novembre 2026** (D-117) d'après le rapport `audit-ergonomie-final-2026-11-14.md` : J8 (m³ à deux décimales, litres sous 1 m³, mm à une décimale), J9 (mêmes mots d'une page à l'autre), J11 (le bandeau « non cochée » dit laquelle et où la cocher), J12, J15 (vue satellite, repli), A1 (lien « Aller au contenu » sur les deux pages qui l'ont perdu) et A2 (cibles de moins de 44 px) ; **pourquoi ici** : beaucoup de petites PR rapides ; l'arrondi n'est qu'un affichage, jamais le calcul ; un contrat avant le code, une PR par point ; **commencé le 15 novembre 2026 au matin** : contrat court `docs/audit-ergonomie-final-lot-e-contract.md` (D-130, F257 à F273), causes établies dans le code, sept PR (A1, J8, J9, J11, J12, J15, A2) ; **A1 en ligne** (#64, D-130), **J8 en ligne** (#65, D-131), **J9 en ligne** (#66, D-132), **J11 en ligne** (#67, D-133), **J12 en ligne** (#68, D-134), **J15 en ligne** (#69, D-135), **A2 codé** (PR 7 sur 7, D-136) : lot codé en entier, reste la recette ; **recette faite le 26 novembre 2026 sur la démonstration (ordinateur), conforme** : A1 (lien « Aller au contenu » sur la page introuvable et sur « Choisissez vos fonctionnalités »), J8 (aucun volume à trois décimales ; 728 L, 3,14 m³), J9 (« Noter la pluie » partout), J11 (« La page « Arrosages » n'est pas cochée pour votre ferme. La cocher dans Réglages »), J12, J15 vus ; A2 rejoué à 390 px (une seule cible de moins de 44 px par page, l'avatar de 24 px ; cases à cocher à 44 px par leur étiquette ; « Besoin par culture » : 1 au lieu de 143) | Opus 5.5 · Élevé |
| Chantier · Audit ergonomique final, lot D · Pages allégées (24 terdecies) | 🔶 | **inscrit le 14 novembre 2026** (D-117) d'après le rapport `audit-ergonomie-final-2026-11-14.md` : J2 (un pli « Réglages de cette page », fermé, en bas, **touche des pages déjà validées**, choix n° 3), J3, J4 (« Réserve du sol » : **la cause et le bon premier geste, « Observer » ou « Renseigner la réserve de la parcelle », sont à établir dans le code d'abord**), J5 et J6 (codes R2 à R14 retirés des libellés visibles) ; **pourquoi ici** : le plus gros lot ; choix n° 3 **confirmé par le porteur le 15 novembre 2026** (D-137), et J4 touche la réserve du sol (D-041, D-047) : le coordinateur est prévenu avant tout contrat ; un contrat avant le code, une PR par point ; **commencé le 15 novembre 2026 au soir** : contrat court `docs/audit-ergonomie-final-lot-d-contract.md` (D-146, F297 à F316), sept PR (J6, J3, J5, J2, J4, puis M1 et N1 ajoutés par le porteur le 15 novembre 2026) ; J4 « RFU d'abord », sur l'accord du porteur ; **J6 codé** (PR 1 sur 7, D-146) : les réglages du planning en mots simples, les numéros dans une bulle pour les experts ; **J3 codé** (PR 2 sur 7, D-147) : au téléphone, un jour de la semaine en une ligne sur « Objectifs et besoins » ; **J5 codé** (PR 3 sur 7, D-148) : « Besoin par culture » montre vos cultures d'abord, les autres repliées ; **J2 codé** (PR 4 sur 7, D-149) : un pli « Réglages de cette page », fermé, en bas d'« Arrosages », d'« Objectifs et besoins », de « Ressources et pompes » et de « Matériel » ; **J4 codé** (PR 5 sur 7, D-150) : sans RFU, « Renseigner la réserve de la parcelle » au lieu d'« Observer », sur « Réserve du sol » comme sur « Aujourd'hui » ; les planches pareilles en une phrase ; **M1 codé** (PR 6 sur 7, D-151) : au téléphone, les cases de planche de « Matériel » à 44 px de large, à la ligne quand elles sont trop nombreuses ; **N1 codé** (PR 7 sur 7, D-152) : sur « Ressources », chaque « Non calculable » de la faisabilité dit pourquoi ; **recette faite le 26 novembre 2026 sur la démonstration (ordinateur), conforme** : J2 (pli « Réglages de cette page » fermé sur les quatre pages), J3 (un tableau, une ligne par jour), J4 (« Renseigner la réserve de la parcelle », page de 2 009 px au lieu de 18 383), J5 (« Vos cultures cette saison (8) », page de 1 258 px), J6 (plus de codes R2 à R14) vus ; M1 rejoué (cases de planche à 90 × 100 px), N1 non rejoué | Opus 5.5 · Élevé |
| Correctif · Mise à jour automatique de la météo (24 quaterdecies) | 🟡 | **demandé par le coordinateur le 19 novembre 2026, avant le lot G** (D-164) : sur la ferme réelle, la pluie estimée après coup (réanalyse d'Open-Meteo) échoue chaque matin depuis le 14 novembre 2026, sans réponse ni statut, et la date de la dernière réussite reste affichée en vert ; trois PR, une à la fois : **PR 1**, l'appel réseau des adaptateurs météo (cause la plus probable, reproduite par un test) et la vraie erreur journalisée ; **PR 2**, une alerte quand la mise à jour automatique a plus de 36 heures ; **PR 3**, plus de seconde exécution chaque matin ; **PR 1 en ligne le 19 novembre 2026 à 12 h 41** (#97, fusionnée à 12 h 16, run 44513290890 vérifié job par job : « Application », « Workers Cloudflare », « Parcours navigateur », « Déploiement Cloudflare » et « Déploiement de la démonstration », verts), sa preuve sur le site attend la synchronisation du matin qui suit son déploiement ; **PR 2 en ligne le 19 novembre 2026 à 13 h 26** (#98, fusionnée à 13 h 05, run 44520651772 vérifié job par job : « Application », « Workers Cloudflare », « Parcours navigateur », « Déploiement Cloudflare » et « Déploiement de la démonstration », verts) (D-165) : au-delà de 36 heures, la date verte devient un avertissement avec la dernière erreur ; **PR 3 en ligne le 19 novembre 2026 à 14 h 18** (#99, fusionnée à 14 h 01, run 44529337449 vérifié job par job : « Application », « Workers Cloudflare », « Parcours navigateur », « Déploiement Cloudflare » et « Déploiement de la démonstration », verts) (D-166) : 90 secondes laissées à la route, jamais de relance après un délai dépassé ; **la météo du lundi dans « Aujourd'hui », le week-end, corrigée le 28 novembre 2026** (D-357, point ouvert 70) : la lecture de la semaine en cours va jusqu'au troisième jour d'« Aujourd'hui », P29 n'échoue plus le samedi ni le dimanche, **en ligne le 28 novembre 2026 à 6 h 17** (#262) | Opus 5.5 · Élevé |
| Chantier · Audit ergonomique du 19 novembre, lot G · Le module vous répond (24 quindecies) | ✅ | **commencé le 19 novembre 2026** : contrat court `docs/audit-ergonomie-2026-11-19-lot-g-contract.md` (F404 à F416, parcours P37), cinq PR ; **PR 1, le message à côté du bouton, le formulaire vidé, la confirmation d'un créneau déjà planifié** (D-167, F404 à F408), **en ligne le 19 novembre 2026 à 15 h 21** (#100, fusionnée à 14 h 36, run 44535127926 vérifié job par job : « Application », « Workers Cloudflare », « Parcours navigateur » et « Déploiement Cloudflare » verts, « Déploiement de la démonstration » annulé par la fusion de #101 puis refait vert par le run 44538682844) ; **PR 2, la dose du jour, sinon vide, et la confirmation au-delà de l'objectif de la semaine** (D-169, F409 et F410), **en ligne le 19 novembre 2026 à 16 h 14** (#103, fusionnée à 15 h 58, run 44549609124 vérifié job par job : « Application », « Workers Cloudflare », « Parcours navigateur », « Déploiement Cloudflare » et « Déploiement de la démonstration » verts) ; **PR 3, « Refuser » confirmé et le message qui dit où le besoin est replacé** (D-170, F411 et F412), **en ligne le 19 novembre 2026 à 16 h 58** (#104, fusionnée à 16 h 38, run 44557056131 vérifié job par job : les cinq jobs verts) ; **PR 4, une seule fenêtre de confirmation, le rouge pour ce qui efface** (D-171, F413 à F415), **en ligne le 19 novembre 2026 à 17 h 35** (#105, fusionnée à 17 h 16, run 44564244171 vérifié job par job : les cinq jobs verts) ; **PR 5, l'initiale ouvre le menu du compte, ligne de la charte changée** (D-172, F416), **en ligne le 19 novembre 2026 à 18 h 12** (#106, fusionnée à 17 h 51, run 44570863024 vérifié job par job : les cinq jobs verts) : **lot G en ligne en entier** ; **inscrit le 19 novembre 2026** (D-164) d'après le rapport `audit-ergonomie-2026-11-19.md`, lots **retenus par le porteur le jour même à 11 h 39** : n° 1 (au téléphone, le message à côté du bouton appuyé, le formulaire vidé, pas de seconde irrigation identique sans confirmation), n° 9 (quantité proposée : la dose de la proposition du jour pour ce matériel, sinon vide, **réponse du porteur à 11 h 37** ; au-delà de l'objectif de la semaine de la planche, une confirmation, **réponse du porteur à 11 h 42**), n° 7 (« Refuser » confirmé, et le message dit où le besoin est replacé ; D-030 inchangée), n° 8 (une seule fenêtre de confirmation, celle du module, le rouge pour ce qui efface) et n° 6 (l'initiale ouvre un menu au lieu de déconnecter, **change une ligne de la charte**, validé par le choix du porteur) ; **pourquoi ici** : petit, sans risque, la demande la plus constante du porteur : l'empêcher de faire une erreur ; un contrat avant le code, une PR par point, après le correctif météo | Opus 5.5 · Élevé |
| Chantier · Audit ergonomique du 19 novembre, lot H · Aujourd'hui dit vrai (24 sexdecies) | ✅ | **commencé le 19 novembre 2026** : contrat court `docs/audit-ergonomie-2026-11-19-lot-h-contract.md` (F429 à F444, parcours P38), cinq PR ; **PR 1, la pluie dit d'où elle vient** (D-173, F429), **en ligne le 19 novembre 2026 à 18 h 56** (#107, fusionnée à 18 h 34, run 44578718992 vérifié job par job : les cinq jobs verts) ; **PR 2, les jardins qui comptent d'abord** (D-174, F430 à F432), **en ligne le 19 novembre 2026 à 19 h 39** (#108, fusionnée à 19 h 17, run 44586171609 vérifié job par job : les cinq jobs verts) ; **PR 3, l'arrosage en cours et le reliquat sur « Aujourd'hui », contrat de la page changé** (D-175, F433 à F435), **en ligne le 19 novembre 2026 à 21 h 28** (#109, fusionnée à 21 h 09, run 44605788491 vérifié job par job : les cinq jobs verts) ; **PR 4, l'ordre naturel partout et la liste « Matériel » par jardin** (D-176, F436 et F437), **en ligne le 19 novembre 2026 à 22 h 08** (#110, fusionnée à 21 h 49, run 44612663306 vérifié job par job : les cinq jobs verts) ; **PR 5, les petits défauts de lecture** (D-177, F438 à F444), **en ligne le 19 novembre 2026 à 23 h 36** (#113, fusionnée à 23 h 14, run 44626690539 vérifié job par job : les cinq jobs verts) : **lot H en ligne en entier** ; **inscrit le 19 novembre 2026** (D-164) : n° 2 (« Aujourd'hui » montre l'arrosage en cours et le reliquat, **change le contrat de la page validé le 8 novembre 2026**, validé par le choix du porteur), n° 3 (« pluie prévue, non mesurée » quand elle l'est ; le calcul D-019 ne change pas), n° 4 (les jardins qui comptent d'abord), n° 13 et n° 14 (rangement naturel) ; un contrat avant le code, une PR par point | Opus 5.5 · Élevé |
| Chantier · Audit ergonomique du 19 novembre, lot I · Pénurie et démonstration (24 septendecies) | ✅ | **commencé le 19 novembre 2026** : contrat court `docs/audit-ergonomie-2026-11-19-lot-i-contract.md` (F445 et suivantes, parcours P39), cinq PR ; **PR 1, le manque dit d'où il vient** (D-178, F445 à F448), **en ligne le 20 novembre 2026 à 1 h 32** (#114, fusionnée à 1 h 08, run 44643451511 vérifié job par job : les cinq jobs verts) ; **PR 2, la démonstration à son jour** (D-179, F449), **en ligne le 20 novembre 2026 à 2 h 14** (#115, fusionnée à 1 h 51, run 44649217228 vérifié job par job : les cinq jobs verts) ; **PR 3, la démonstration se prépare jusqu'au bout** (D-180, F450), **en ligne le 20 novembre 2026 à 2 h 55** (#116, fusionnée à 2 h 33, run 44654506190 vérifié job par job : les cinq jobs verts) ; **PR 4, le bandeau sur tablette** (D-181, F451), **en ligne le 20 novembre 2026 à 4 h 10** (#117, fusionnée à 3 h 47, run 44663265596 vérifié job par job : les cinq jobs verts) ; **PR 5, petits défauts de la démonstration** (D-182, F452 à F455), **en ligne le 20 novembre 2026 à 4 h 54** (#118, fusionnée à 4 h 37, run 44668982532 vérifié job par job : les cinq jobs verts) : **lot I en ligne en entier** ; **inscrit le 19 novembre 2026** (D-164) : n° 5 (« Répartir l'eau » en pénurie, **cause à établir dans le code d'abord**), n° 10, n° 11, n° 12 et n° 25 ; avant de montrer la démonstration aux fermes du pilote ; un contrat avant le code, une PR par point | Opus 5.5 · Élevé |
| Chantier · Audit ergonomique du 19 novembre, lot J · Pages courtes au téléphone (24 duodevicies) | ✅ | **commencé le 19 novembre 2026** : contrat court `docs/audit-ergonomie-2026-11-19-lot-j-contract.md` (F456 et suivantes, parcours P40), sept PR, un budget de hauteur par page au téléphone ; **PR 1, un seul titre** (D-183, F456), **en ligne le 20 novembre 2026 à 5 h 41** (#119, fusionnée à 5 h 18, run 44673550080 vérifié job par job : les cinq jobs verts) ; **PR 2, « Réglages du calcul » de « Besoin par culture » dans le pli des réglages** (D-184, F457), **en ligne le 20 novembre 2026 à 6 h 31** (#120, fusionnée à 6 h 12, run 44679445509 vérifié job par job : les cinq jobs verts) ; **PR 3, « Réserve du sol » : les jardins pareils en une barre** (D-185, F458), **en ligne le 20 novembre 2026 à 7 h 32** (#122, fusionnée à 7 h 13, run 44686273727 vérifié job par job : les cinq jobs verts) ; **PR 4, « Réglages » : les espèces pliées, une seule liste** (D-186, F459), **en ligne le 20 novembre 2026 à 8 h 12** (#123, fusionnée à 7 h 56, run 44691338209 vérifié job par job : les cinq jobs verts) ; **PR 5, « Objectifs et besoins » court au téléphone** (D-187, F460), **en ligne le 20 novembre 2026 à 9 h 01** (#124, fusionnée à 8 h 37, run 44696399302 vérifié job par job : les cinq jobs verts) ; **PR 6, « Matériel » en trois onglets** (D-188, F461), **en ligne le 20 novembre 2026 à 9 h 38** (#125, fusionnée à 9 h 20, run 44701703829 vérifié job par job : les cinq jobs verts) ; **PR 7, « Arrosages » et « Historique », le premier geste plus haut** (D-189, F462), **en ligne le 20 novembre 2026 à 10 h 20** (#128, fusionnée à 9 h 58, run 44706780872 vérifié job par job : les cinq jobs verts) : **lot J en ligne en entier** ; **inscrit le 19 novembre 2026** (D-164) : n° 15 (une hauteur cible par page au téléphone), n° 18 (titres en double) et le reste du lot D (« Objectifs et besoins » au téléphone) ; le plus gros, il touche l'organisation de pages déjà validées ; un contrat avant le code, une PR par point | Opus 5.5 · Élevé |
| Chantier · Audit ergonomique du 19 novembre, lot K · Finitions de charte (24 undevicies) | ✅ | **commencé le 19 novembre 2026** : contrat court `docs/audit-ergonomie-2026-11-19-lot-k-contract.md` (F463 et suivantes, parcours P41), sept PR ; **PR 1, planning : le rouge pour le manque d'eau seul** (D-190, F463 à F467), **en ligne le 20 novembre 2026 à 11 h 08** (#130, fusionnée à 10 h 45, run 44713406262 vérifié job par job : les cinq jobs verts) ; **PR 2, vue satellite : des numéros quand les noms se chevauchent** (D-191, F468), **en ligne le 20 novembre 2026 à 11 h 53** (#136, fusionnée à 11 h 35, run 44720522951 vérifié job par job : les cinq jobs verts) ; **PR 3, un bouton plein par écran, un seul dessin de pli, plus de geste muet** (D-192, F469 à F473), **en ligne le 20 novembre 2026 à 12 h 37** (#139, fusionnée à 12 h 18, run 44726582192 vérifié job par job : les cinq jobs verts) ; **PR 4, mots et formats** (D-193, F474 à F476), **en ligne le 20 novembre 2026 à 13 h 23** (#142, fusionnée à 13 h 03, run 44732632542 vérifié job par job : les cinq jobs verts) ; **PR 5, une échelle de tailles de texte, rien sous 12 px** (D-194, F477, F478), **en ligne le 20 novembre 2026 à 14 h 02** (#144, fusionnée à 13 h 44, run 44738264610 vérifié job par job : les cinq jobs verts) ; **PR 6, rayons et couleurs de la charte** (D-195, F479), **en ligne le 20 novembre 2026 à 14 h 45** (#148, fusionnée à 14 h 23, run 44743952625 vérifié job par job : les cinq jobs verts) ; **PR 7, grand écran, tablette et 320 px** (D-196, F480 à F482), **en ligne le 20 novembre 2026 à 15 h 23 (#150, fusionnée à 15 h 05, run 44750080070 vérifié job par job : les cinq jobs verts)** ; lot K codé en entier et en ligne ; **inscrit le 19 novembre 2026** (D-164) : n° 16, n° 17 et n° 19 à n° 24 ; beaucoup de petites PR ; un contrat avant le code, une PR par point | Opus 5.5 · Élevé |
| Extension · Sept améliorations (6 septies) | 🔶 | **proposées par l'assistant le 6 novembre 2026, validées en bloc par le porteur le 21 novembre 2026** (« Ok, je valide tout », D-280), consignées en section 6 septies ; **vérifiées dans le code le 21 novembre 2026** (`main` à 5b42519) : n° 1 « Fait comme prévu » **existe déjà** (3.8 quater, lot 3, `lib/domain/done-as-planned.ts`), n° 3 résumé du matin **existe en écran** (page « Aujourd'hui », même lot) et en notification des suggestions du matin, n° 6 données manquantes **existe en partie** (zone « Fiabilité du calcul », cinq données) ; **restent à faire** : n° 2 rappel du soir, n° 3 (un seul message du matin), n° 6 (les données encore absentes), n° 7 journal des modifications ; **n° 4 (priorité selon le stade critique) et n° 5 (écart prévu/réel expliqué) sont réservées à l'avis agronomique du porteur**, aucun contrat avant ses réponses ; **avis donné le 21 novembre 2026 au soir** (`/mnt/project-files/ameliorations/avis-agronomique-4-et-5-2026-11-21.md`), contrat court `docs/ameliorations-4-5-contract.md` (deux PR de code, F730 à F735, P56 et P57) ; **démarrage avancé par le porteur le 21 novembre 2026 (D-281) : contrat court des n° 6, 2, 3 et 7 écrit (`docs/ameliorations-6-2-3-7-contract.md`, sept PR de code, fusion après la file en cours)**, dans l'ordre 6, 2 et 3, 7, puis 4 et 5 selon l'avis ; **« vas-y » de code donné pour 6, 2, 3 et 7, puis pour 4 et 5 le 21 novembre 2026 à 22 h 12** ; **n° 6 en ligne le 21 novembre 2026** (#163, D-282, F710, F711, P52) ; **n° 3 en ligne le 21 novembre 2026 à 23 h 27** (#164, D-283, F712, F713, F715, P53, fusionnée à 23 h 07, run 44955085109 vérifié job par job : les cinq jobs verts ; migration 0043 appliquée sur les deux bases) ; **n° 2 en ligne le 22 novembre 2026 à 0 h 03** (#165, D-284, F714, P54, déclencheur horaire `evening-reminder` ; fusionnée le 21 novembre à 23 h 35, run 44957510571 vérifié job par job : les cinq jobs verts ; planificateur redéployé avec le déclencheur « 5 * * * * ») ; **n° 7 codée** (#166 à #169, D-285 à D-288, F716 à F724, P55, migration 0044) : sa PR 4 (la table du journal) en ligne le 22 novembre 2026 à 0 h 32 (#166, fusionnée à 0 h 04, run 44959950487 vérifié job par job : les cinq jobs verts ; migration 0044 appliquée sur les deux bases), sa PR 5 (les objectifs et les réglages) en ligne le 22 novembre 2026 à 0 h 57 (#167, fusionnée à 0 h 33, run 44962375049 vérifié job par job : les cinq jobs verts), sa PR 6 (le matériel et les ressources) en ligne le 22 novembre 2026 à 1 h 23 (#168, fusionnée à 1 h 01, run 44964576478 vérifié job par job : les cinq jobs verts) ; sa PR 7 (l'écran) en ligne le 22 novembre 2026 à 1 h 53 (#169, fusionnée à 1 h 24, run 44966444472 vérifié job par job : les cinq jobs verts) et ses réglages restants (D-289, F725 à F729, confirmés par le porteur le 21 novembre 2026 à 23 h 13) en ligne le 22 novembre 2026 à 2 h 18 (#171, fusionnée à 1 h 54, run 44968875446 vérifié job par job : les cinq jobs verts) : **n° 7 en ligne en entier** ; **n° 4 en ligne le 22 novembre 2026 à 4 h 34** (#172, D-290, F736 à F739, P56, migration 0045 ; liste préremplie des stades sensibles validée telle quelle par le porteur à 22 h 51 ; fusionnée à 4 h 08, run 44979248732 vérifié job par job : les cinq jobs verts ; migration 0045 appliquée sur les deux bases) ; **n° 5 en ligne le 22 novembre 2026 à 5 h 00** (#173, D-291, F740 à F743, P57, sans migration ; fusionnée à 4 h 35, run 44981325097 vérifié job par job : les cinq jobs verts) : **les n° 2 à 7 sont en ligne** ; **n° 2 et 3 corrigées le 22 novembre 2026** (D-293, F744, F745 : une alarme par espace, un refus du Worker jamais compté comme parti ; constat A de la revue de l'isolation de la 4.3 à la 4.5), **en ligne le 22 novembre 2026 à 12 h 57** (#176, fusionnée à 12 h 22, run 45016969088 vérifié job par job : les cinq jobs verts); **écart E1 de la recette du 22 novembre 2026 corrigé** (#177, D-294, F746, Opus 5.5 · Très élevé) : le journal des modifications se relit sans recharger la page, sa ligne avec ; **n° 5 : le cas d'écart ajouté à la démonstration le 22 novembre 2026** (D-295, F747, parcours V11 : le clos de la « Ferme des Trois Noues », au début de l'été ; écart E2 de la recette), **en ligne le 22 novembre 2026 à 14 h 38** (#178, fusionnée à 14 h 14, run 45026416442 vérifié job par job : les cinq jobs verts) ; **E1 et E2 constatés corrigés sur la démonstration en ligne le 22 novembre 2026** (vers 14 h 50 et 14 h 45) ; reste non vérifié : la réception réelle des messages du matin et du soir sur le téléphone | contrats : Sonnet 5.5 · Moyen ; code : n° 2, 3 et 6 Opus 5.5 · Élevé, n° 7 Opus 5.5 · Très élevé (Max pour son éventuel retour en arrière), n° 4 et 5 Opus 5.5 · Max (voir la section 6 septies) |
| Correctif · Alertes sur le téléphone (6 octies) | 🔶 | **ouvert le 24 novembre 2026** sur le constat du porteur (une alerte de gel arrivée seulement à la réouverture du module, après une session Cloudflare Access expirée sur son téléphone) et sa délégation du jour (« Réalise les corrections que tu juges nécessaires », 9 h 36) ; diagnostic sans code (`/mnt/project-files/notifications/fiche-corrections-notifications-2026-11-24.md`) : la livraison ne dépend pas d'Access, mais les alertes météo et de gel ne s'évaluaient qu'à 6 h 15 et à l'ouverture du module ; cinq corrections, une PR chacune : **C1, la relecture des prévisions à 9 h 30, 12 h 30, 15 h 30, 18 h 30 et 21 h 30 pour les fermes qui ont une alerte active, codée le 24 novembre 2026** (D-303, déclencheur et tâche `weather-intraday`, coût chiffré : gratuit) ; **C2, les alertes non délivrées sur la carte de chaque ferme de la page d'état, codée le 24 novembre 2026** (D-304, F755) ; **C3, la veille de 9 h prévient l'exploitant des alertes non délivrées, codée le 24 novembre 2026** (D-305, F756) ; **C4, l'écran des alertes dit quand l'appareil n'est plus inscrit, avec « Réactiver les notifications », codée le 24 novembre 2026** (D-306) ; **C5, les pages d'alertes disent la dernière lecture de la météo et pourquoi une alerte peut tarder, codée le 24 novembre 2026** (D-307) ; les cinq corrections codées, fusions une à une | code : Opus 5.5 · Élevé (touche au planificateur, au quota du fournisseur météo et à l'isolation des fermes) |
| Extension · « Aujourd'hui » mène aux menus (6 nonies) | 🔶 | **demandée par le porteur le 24 novembre 2026** (13 h 24 : les tuiles du tableau de bord « Aujourd'hui » ne mènent nulle part ; vérifier toute la page) ; **diagnostic et contrat écrits le jour même, sans code** (`docs/aujourdhui-liens-contract.md`, D-308 ; diagnostic et captures dans `/mnt/project-files/aujourdhui-liens/`) : les quatre tuiles et neuf autres endroits sans lien, deux liens cachés sur le téléphone, la réponse d'un geste écrite hors de l'écran, l'heure qui chevauche le texte, des noms de jardins coupés, des blocs étirés ; **six PR de code, une à la fois, L1 à L6**, affichage seul, aucune migration ; L6 (le téléphone commence par « Votre journée ») change la précision T5 du contrat de la page, option recommandée que le porteur peut refuser ; **L1 codée le 24 novembre 2026** (PR 1 sur 6, D-310) : les quatre tuiles mènent à leur menu, mot d'action écrit ; **L2 codée le même jour** (PR 2 sur 6, D-311) : les lignes des jauges, les cuves et les ressources mènent à leur page, le lien d'en-tête de bloc reste au téléphone ; **L3 codée le même jour** (PR 3 sur 6, D-312) : jour en alerte, ligne à jour de la fiabilité, « Plan calculé … », état vide de la journée, « Valider au planning » ; **L4 codée le même jour** (PR 4 sur 6, D-313) : la réponse d'un geste s'écrit sous le bouton pressé ; **L5 codée le même jour** (PR 5 sur 6, D-314) : la mise en page ; **L6 codée le même jour** (PR 6 sur 6, D-315) : au téléphone, la journée avant les tuiles (change T5) ; **les six PR codées** ; **recette faite le 26 novembre 2026 sur la démonstration (ordinateur), conforme** pour L1 à L4 : les tuiles et les lignes mènent à leur page, « Validé : l'arrosage est planifié. » s'écrit sous la carte pressée ; L5 et L6 rejoués au téléphone (la journée avant les tuiles, aucun débord à droite) | diagnostic et contrat : Fable 5.2 · Élevé, par exception expresse du porteur pour ce seul fil (D-055 reste la règle) ; code : Opus 5.5 · Élevé (affichage seul, comme les lots de l'audit ergonomique) |
| Extension · Objectif automatique sur l'ET0 (6 decies) | 🟡 | **demandé par le porteur le 24 novembre 2026** (13 h 25 : régler par défaut les objectifs de la semaine sur l'ET0) ; **quatre choix du porteur le jour même, sur cartes de décision** (D-309) : l'objectif suit l'ET0 tout seul, mis à jour chaque matin, ET0 × K_abri sous abri, le besoin de la culture (ETM) quand il est connu ; deux garde-fous : éteint tant que la ferme ne l'allume pas, un objectif saisi passe toujours avant ; **contrat écrit le jour même, sans code** (`docs/objectif-automatique-contract.md`) ; **change D-010 et D-045 et revient sur D-054** (mode automatique écarté le 31 octobre « jusqu'après une saison de comparaison ») : la contradiction signalée au porteur (question 5, 13 h 43), **il maintient son choix le jour même à 18 h 46** (« Maintenir, éteint par défaut ») ; quatre PR de code, O1 à O4, après les six PR de la ligne 6 nonies ; **O1, la règle, codée le 24 novembre 2026** (D-316, F769 à F773) : composée par `objectiveForBed` ; **en ligne le 24 novembre 2026 à 20 h 15** (#198, fusionnée à 19 h 41, run 45462295779 vérifié job par job : les cinq jobs verts) ; **O2, le réglage par ferme et ses lecteurs, codée le 24 novembre 2026** (D-317, F774 à F781, migration 0047) : le réglage gardé geste par geste et écrit au journal des modifications, la source automatique passée par chaque lecteur de l'objectif (besoin, planning, faisabilité, « Aujourd'hui », aide du formulaire, fiches, écart, historique, séries), coût mesuré sur 300 planches ; **en ligne le 24 novembre 2026 à 21 h 15** (#199, fusionnée à 20 h 40, run 45472762765 vérifié job par job : les cinq jobs verts) ; **O3, les semaines closes, codée le 24 novembre 2026** (D-318, F782 à F788, migration 0048) : chaque matin, la tâche du matin enregistre l'objectif automatique de chaque semaine close, une ligne par planche, jamais réécrite ; relire la météo ou corriger un Kc ne change plus une semaine close ; une semaine close pas encore enregistrée se relit et se dit provisoire, rattrapée le matin suivant ; coût mesuré sur 300 planches ; **O3 en ligne le 24 novembre 2026 à 22 h 36** (#201, migration 0048 appliquée en production et sur la démonstration) ; **O4, les écrans, codée le 24 novembre 2026** (D-319, F789 à F796) : l'interrupteur dans le volet « Objectifs hebdomadaires », son geste qui recalcule le plan, « Vider les objectifs » proposé quand des planches gardent un objectif saisi ; l'origine de l'objectif dite partout (tableau des besoins et sa bulle, fiche de la culture, « Aujourd'hui », planning, historique) ; « Adopter la proposition » retiré quand l'objectif suit déjà la culture ; la ligne « Objectif automatique » de « Fiabilité du calcul » ; parcours P58 ; **la ligne est codée en entier** ; **O4 en ligne le 24 novembre 2026 à 23 h 37** (#203, fusionnée à 23 h 12, run 45498654145 vérifié job par job : les cinq jobs verts, aucune migration) ; **recette faite le 26 novembre 2026 sur la démonstration (ordinateur), conforme** pour O4 : l'interrupteur est éteint au départ, allumé il le dit et propose « Vider les objectifs », l'origine est dite sur chaque planche, remis éteint ; l'effet du matin (O1 à O3) se lit à la recette suivante | contrat : Fable 5.2 · Élevé, par exception expresse du porteur pour ce seul fil ; code : Opus 5.5 · Max pour O1 à O3 (règle du besoin, persistance, planificateur), Opus 5.5 · Élevé pour O4 (écrans) |
| Extension · Heures de silence des notifications (6 undecies) | 🟡 | **idée rangée sans engagement le 7 novembre 2026** (D-065, section 6 ter) ; **contrat écrit le 24 novembre 2026 à 20 h 24, sans code**, sur la demande du porteur (« Lance le contrat, mais tu réponds à toutes tes questions par tes propres recommandations », D-320, `docs/heures-de-silence-contract.md`) : une plage de nuit par ferme, éteinte tant que la ferme ne l'allume pas, 22 h à 6 h proposée ; dans la plage, la fin d'un arrosage démarré et le gel passent, le reste est retenu jusqu'à la fin, le rappel du soir ne part pas ; le Worker de notification ne change pas, aucun coût ; dix choix faits par l'assistant, aucun budget, aucune question agronomique réservée ; trois PR de code, H1 à H3, **après O4** (mêmes réglages par ferme) ; **H1, la règle et le réglage, codée le 24 novembre 2026, en ligne le 25 novembre 2026 à 5 h 56** (#202, D-321, F797 à F802, migration 0049 appliquée en production et sur la démonstration) : la règle en un seul endroit du domaine, la fin de la plage prise sur l'horloge de Paris ; le réglage par ferme, quatre colonnes vides lues pour leurs défauts, refusé hors des bornes, écrit au journal des modifications ; aucun envoyeur ne la lit encore, aucun écran ne l'allume : rien ne change pour aucune ferme ; fusion après la mise en ligne d'O4, faite le 24 novembre 2026 à 23 h 37 ; **H2, les envoyeurs, codée le 24 novembre 2026** (D-324, F803 à F809, migration 0050) : les cinq envoyeurs lisent la règle avec le réglage de leur ferme, à l'instant où leur notification partirait ; une alerte retenue part par une alarme du Worker à la fin de la plage et s'enregistre « envoyée » à son heure avec la fin de sa retenue, que l'historique dit ; le message du matin et le retard d'une irrigation gardent leur alarme, à échéance de la fin de la plage ; le rappel du soir dans la plage ne part pas ; une retenue refusée part tout de suite ; le scénario 15 (retenue sans appareil, « non délivrée ») n'est pas tenu sans changer le Worker (F804) ; aucun écran ne l'allume encore : rien ne change pour aucune ferme ; fusion après H1 ; **H2 en ligne le 25 novembre 2026 à 7 h 03** (#207, migration 0050 appliquée en production et sur la démonstration) ; **H3, l'écran, codée le 25 novembre 2026** (D-326, F817 à F821, parcours P60) : la case « Heures de silence » dans le pli « Messages de la ferme » de « Réglages », pour toute ferme qui reçoit des notifications ; allumée, le début, la fin et la case du gel ; la phrase de ce qui passe et de ce qui attend ; trois avertissements sans blocage (le rappel du soir jugé au passage qui l'enverrait, la plage pour tous les appareils, la dernière alerte partie sans appareil) ; l'enregistrement reprogramme les retards à venir ; **la ligne est codée en entier** ; fusion après H2 ; **H3 en ligne le 25 novembre 2026 à 11 h 10** (#208 fusionnée à 10 h 37, run 45587141459, les cinq jobs verts ; aucune migration ; démonstration à 11 h 11) ; **recette sur la démonstration impossible pour H3** (notifications désactivées dans la démonstration, « rien n'est envoyé ») : l'écran et le scénario 15 attendent une séance sur la ferme réelle et son téléphone, avec l'accord de François | contrat : Sonnet 5.5 · Moyen ; code : Opus 5.5 · Max pour H1 et H2 (règle, persistance, envoyeurs : une alerte de gel perdue serait la panne la plus coûteuse), Opus 5.5 · Élevé pour H3 (écran) |
| Correctif · Lenteur du module (6 duodecies) | 🟡 | **ouvert le 24 novembre 2026** sur le constat du porteur (22 h 33 : le module « rame », au téléphone comme à l'ordinateur, l'ouverture surtout, puis chaque changement de page) ; mesuré sur une copie locale (`docs/lenteur-du-module-contract.md`) : les PR du jour n'y sont pour rien, trois freins anciens ; **N1, le menu change de page sans recharger le module, en ligne le 25 novembre 2026 à 2 h 45** (D-322, P59) ; **N2, l'adresse de départ mène à la page d'arrivée sans attendre les scripts, en ligne le 25 novembre 2026 à 4 h 42** (D-323) ; **N3, l'identifiant de l'espace lu une fois par requête, en ligne le 25 novembre 2026 à 3 h 36** (D-325, F810 à F816, contrat de la tranche 4, section 5 sexies) : une mémoire par requête, rangée par la personne et la ferme, vidée par toute écriture ; « Aujourd'hui » passe de 176 à 98 lectures de la base, de 1,25 s à 0,72 s à 20 ms la lecture, en local ; la mesure sur le téléphone du porteur reste à faire, sur son accord ; **lecture du 26 novembre 2026** : le correctif est clos depuis le 25 novembre 2026 (François : « Ça paraît mieux sur mobile »), rien à rejouer | N1 et N2 : Opus 5.5 · Élevé (corrections, les tests et les parcours jugent) ; N3 : Opus 5.5 · Max (résolution de l'espace d'une ferme, isolation) |
| Chantier · Simplifier l'usage du module (6 terdecies) | 🟡 | **demandé par le porteur le 25 novembre 2026 à 9 h 26** (« le logiciel est très complexe à utiliser ; il faudrait le simplifier ») ; **diagnostic sans code le jour même** (`/mnt/project-files/audit-ergonomie/diagnostic-simplicite-2026-11-25.md`, maquettes de dix écrans, mesures sur trois fermes fictives puis sur la ferme réelle dans le Chrome du porteur, lecture seule) : le module est rangé comme son calcul et non comme la journée, tout est montré au même niveau, les mots sont ceux du calcul ; proposition « trois endroits, deux niveaux, un chemin », aucun calcul changé, aucune fonction retirée ; **quatre choix du porteur, tous « oui », le 25 novembre 2026 de 11 h 59 à 12 h 01** (D-327) : trois endroits (Aujourd'hui, Semaine, Ma ferme), valider-démarrer-terminer depuis la carte d'« Aujourd'hui » (change le contrat de la page), trois façons de commencer à la place des onze cases (change l'écran de bienvenue du contrat 3.8), mots du tableau acceptés tels quels ; **six lots retenus, dans l'ordre S1, S2, S3, S5, S4, S6, enchaînés sans nouveau « vas-y »** (consigne du porteur du jour) : S1 chapeau et mots (contrat écrit le 25 novembre 2026, `docs/simplification-s1-contract.md`), S2 « Aujourd'hui » où l'on fait tout (contrat écrit le 25 novembre 2026, `docs/simplification-s2-contract.md`, arrosage « à rattraper » compris), S3 trois endroits, S5 arroser en trois champs (contrat écrit le 25 novembre 2026, `docs/simplification-s5-contract.md`), S4 la semaine sur une page, S6 mise en route guidée (contrat écrit le 25 novembre 2026, `docs/simplification-s6-contract.md`) ; **point à examiner** (S1-O1) : sur la ferme réelle, « Objectifs et besoins » dit 2,7 mm quand « Aujourd'hui » et « Historique » disent 5,2 mm la même semaine, non examiné ; **S1, PR 1 sur 3 codée le 25 novembre 2026** (D-328), **en ligne à 14 h 06** (#210) : le chapeau d'une ligne, la ligne de lecture seulement pour dire un problème, « Actualiser » dans le menu du compte, la saison hors d'« Arrosages », dix explications fixes dans le « ? » ; **PR 2 sur 3 codée le même jour** (D-328, F832 à F837), **en ligne à 16 h 26** (#212) : les mots du tableau au premier niveau, pris dans un seul module (`lib/domain/simple-words.ts`), le mot du calcul dans le « ? » et le détail, un test de garde ; **PR 3 sur 3 codée le même jour** (D-328) : la cause de S1-O1 établie (l'objectif « Toute la ferme » saisi contre la moyenne des objectifs de chaque planche, un autre périmètre, pas une erreur de calcul), un seul calcul de l'objectif de la ferme pour « Aujourd'hui » et « Objectifs et besoins » ; **l'Historique compte comme « Aujourd'hui », décision du porteur** (D-329) : **PR 3 bis codée le même jour** en Opus 5.5 · Max, l'objectif d'une période sur les seules planches qui en ont un, l'écart sur ces mêmes planches, la page dit combien n'en ont pas (« 7 planches sur 10 ont un objectif »), par lieu comme par série ; **S2, PR 1 sur 5 codée le 25 novembre 2026** (D-330, F838 à F843) : sur « Aujourd'hui », une proposition se valide depuis sa carte (« Valider », « Démarrer tout de suite », « Pas à cette heure » dans « Autres choix ») et une irrigation planifiée s'y démarre (« Démarrer ») ; les mêmes actions que le planning et « Arrosages », parcours P62 ; **PR 2 codée le même jour** (F844 à F849) : une irrigation en cours s'y termine (« Terminer », par la fenêtre de fin d'« Arrosages »), se met en pause et reprend, ce qui reste se reprend ; **PR 3 codée le même jour** (F850 à F853) : un arrosage en retard pose la question (« Je le fais maintenant », « C’est fait ») ; **PR 4 codée le même jour** (F854 à F859) : la pluie du pluviomètre se note d'un geste depuis « Aujourd'hui » (fenêtre « Noter la pluie », hier par défaut, « Remplacer par » quand une mesure existe) ; **PR 5 codée le même jour** (F860 à F867) : la page à l'essentiel, la journée, l'alerte, la semaine en une barre, une ligne « Calcul approximatif » au premier niveau, le reste dans un pli « Le détail » fermé, rien retiré ; **le code de S2 est fini** ; **contrat du lot S3 écrit le 25 novembre 2026** (`docs/simplification-s3-contract.md`, sans code) : quatre PR, « Ma ferme » en fiches, la barre du bas à trois endroits et le « + », le menu de l'ordinateur, toutes les adresses gardées ; **S3, PR 1 sur 4 codée le 25 novembre 2026** (D-331, F868 à F875) : chaque page rangée dans un des trois endroits, la page « Ma ferme » en fiches (`/irrigation/ma-ferme`), « À faire » en orange, ajoutée à l'ancien menu au-dessus de Réglages, parcours P63 ; **S3, PR 2 sur 4 codée le même jour** (D-331, F876 à F884) : au téléphone, la barre du bas à trois endroits et le « + » (« Plus » retiré), la feuille « Que voulez-vous faire ? » (Arroser maintenant, Noter la pluie, Noter un arrosage déjà fait), la bande « La semaine », le retour « ‹ Ma ferme », « Tous les arrosages » sur « Aujourd'hui » ; chaque page à deux touches au plus ; **S3, PR 3 sur 4 codée le même jour** (D-331, F885 à F889) : à l'ordinateur, le menu de gauche en trois endroits dépliés sous le bouton « + Arroser ou noter » (la même feuille, en boîte de dialogue), les titres « Semaine » et « Ma ferme » en liens, Réglages dans « Ma ferme » ; **S3, PR 4 sur 4 codée le même jour** (D-331, F890 à F893) : la visite guidée de la démonstration (« Trois endroits », « Les endroits suivent vos cases ») et le « ? » d'« Aujourd'hui » parlent des trois endroits et du « + », la charte du module décrit la navigation nouvelle ; **le code de S3 est fini, en ligne en entier le 26 novembre 2026 à 6 h 58** (#220, #222, #223, #225), **recette faite et conforme le 26 novembre 2026 vers 11 h 15** (démonstration, dans le Chrome du porteur, avec son accord) ; **S5, PR 1 sur 3 codée le 25 novembre 2026** (D-332, F894 à F901), en Opus 5.5 · Élevé, après la fin du code de S3 : « Arroser maintenant » en trois champs, « 1. Où ? » (une case ronde par matériel, son type et ses planches ; un seul matériel choisi d'office), « 2. Combien de temps ? » (« − », « + » de cinq en cinq, « 30 min », « 1 h », « Conseillé » avec la dose du jour), une phrase du résultat (« Soit 5 mm sur la planche, et 113 L. »), le bouton « Démarrer · fin vers … » ; la pompe, la note, la saisie en mm et la durée exacte dans « Plus d'options » ; la pompe dépassée reste au premier niveau ; aucun calcul ni aucune écriture changés ; parcours P64 ; **en ligne le 26 novembre 2026 à 8 h 10** (#227) ; **S5, PR 2 sur 3 codée le même jour** (D-333, F902 à F907) : « Planifier » (« Où ? », « Quand ? », « Combien de temps ? », « Planifier · demain à 6 h ») et « Déjà fait » (« De quand à quand ? » avant « Où ? », « Enregistrer cet arrosage ») sur le même squelette, les onglets sur une ligne au téléphone, le seul matériel choisi d'office partout ; parcours P65 ; **en ligne le 26 novembre 2026 à 9 h 31** (#228) ; **S5, PR 3 sur 3 codée le même jour** (D-334, F908 à F915) : « Arroser ou noter », l'en-cours, le formulaire, les alertes du téléphone, l'à-venir, le résumé ; « ‹ Aujourd'hui » après un geste du « + », le lien après « Démarrer », « C'est fait » sur « Arrosages », la visite en trois blocs ; « 1. Où ? » à 298 px au téléphone (603 px avant) ; budget avec une irrigation en cours non tenu (800 px au lieu de 700, F910) ; **le code de S5 est fini** ; **en ligne le 26 novembre 2026 à 11 h 38** (#230) : **S5 est en ligne en entier**, **recette faite et conforme le 26 novembre 2026 vers 11 h 45** (démonstration, dans le Chrome du porteur, avec son accord ; dette F910 déjà dite) ; **le budget avec une irrigation en cours repris sur le choix du porteur du 26 novembre 2026 et codé le même jour** (D-342, F996, F997) : la carte en cours rangée plus serré au téléphone, « Fin estimée » à l'heure seule le jour même, « 1. Où ? » à 653 px au lieu de 800, sous le budget de 700 px, rien retiré du premier niveau, **en ligne le 26 novembre 2026 à 14 h 37** (#244), **recette conforme** vers 18 h 45 ; **contrat du lot S4 écrit le 25 novembre 2026** (`docs/simplification-s4-contract.md`, sans code) : une page « Semaine » qui réunit planning, objectifs et besoins, historique, quatre PR ; **S4, PR 1 sur 4 codée le 25 novembre 2026** (D-335, F916 à F922), en Opus 5.5 · Très élevé, après la fin du code de S5 : la page « Semaine » (`/irrigation/semaine`) et ses deux vues, « La semaine » (les blocs du planning puis des besoins, sans rien changer) et « Les cumuls » (l'historique), le sélecteur des vues à la place de la bande de S3, la barre et le menu qui y mènent, les trois anciennes adresses redirigées par le serveur, paramètres et ancre gardés ; relevé des onze ancres ; temps du serveur 359 ms pour 394 permis ; parcours P66, **en ligne le 26 novembre 2026 à 15 h 22** (#231) ; **S4, PR 2 sur 4 codée le 26 novembre 2026** (D-335, F923 à F932), sur la branche de la PR 1 : le premier niveau de « La semaine », les flèches et le titre (la semaine dans l'adresse), la ligne du plan, une phrase de faits (« 12 mm reçus sur 23 mm visés »), l'encadré d'attention, le bilan (une barre, reçus, visés, arrosés), « Jour par jour » (sept lignes, « Valider » sur la ligne au téléphone, « Valider toute la semaine »), « Jardin par jardin » ; tout le reste derrière « Le détail », un pli fermé, chaque section dans son pli ; les chiffres d'« Aujourd'hui », une fonction ; l'écart du prévu lu à l'ouverture de son pli ; parcours P67, **en ligne le 26 novembre 2026 à 17 h** (#232) ; **S4, PR 3 sur 4 codée le même jour** (D-335, F933 à F939), sur la branche de la PR 2 : les gestes de la page, « Comprendre ces chiffres » (les tuiles d'« Aujourd'hui » sous le bilan), « Changer l'eau visée » (le pli des objectifs, les millimètres au clavier), « Noter la pluie » (la fenêtre de S2 depuis le bilan, « Calcul approximatif » et la ligne d'un jour dont la pluie manque), les flèches sans recharger la page (276 ms contre 307 à 414 ms avant), « Exporter » la semaine affichée, « Prévision indisponible : à vérifier » ; parcours P68, **en ligne le 26 novembre 2026 à 18 h 31** (#233) ; **S4, PR 4 sur 4 codée le même jour** (D-335, F940 à F946), sur la branche de la PR 3 : tout ce qui menait au planning, aux besoins ou à l'historique mène à « Semaine » et à son ancre (les liens d'« Aujourd'hui », de la fiabilité, des pages entre elles, l'aspersion à reconsidérer, la relecture des réglages), « Noter la pluie » d'une autre page ouvre la fenêtre (`?pluie=1`), la visite guidée ouvre les plis du détail, les mots des pages disparues remplacés (« Voir la semaine ») ; treize contrats disent ce que S4 a changé ; **code de S4 fini**, **en ligne le 26 novembre 2026 à 19 h 55** (#234) : **S4 est en ligne en entier** ; **contrat de S6 fusionné le même jour à 19 h 55** (#218), **en ligne à 20 h 42** ; **S6, PR 1 sur 4 codée le 26 novembre 2026** (D-336, F947 à F957), en Opus 5.5 · Très élevé, sur la branche de la PR 4 de S4, le contrat #218 fusionné dans la branche : à la première ouverture, trois façons de commencer (« Je note mes arrosages », « Le module me propose quoi arroser », « Tout »), rien choisi d'avance, les cases calculées par le serveur, « Choisir moi-même » montre les onze cases ; la migration 0051 (deux colonnes nulles, `start_mode` et `route_state`) ; un seul enregistrement même à deux appuis ; la première arrivée sur « Ma ferme » ; la ligne de Réglages ; « Commencer par l'essentiel » retiré ; parcours P69 ; **en ligne le 26 novembre 2026 à 22 h 08** (#235) ; **S6, PR 2 sur 4 codée le même jour** (D-336, F958 à F968), sur la branche de la PR 1 : la carte « Mise en route » en tête de « Ma ferme » (les étapes qui existent selon les cases, lues sur les données de la ferme, l'étape en cours et « Continuer l'étape n », « Plus tard », « Reprendre », « Terminer » définitif), le bandeau « À finir » non répété sur « Ma ferme », le bloc de l'étape en cours sur « Aujourd'hui » quand rien n'est à arroser ; une lecture par page, seulement quand la carte existe ; parcours P70 ; **en ligne le 26 novembre 2026 à 22 h 47** (#236) ; **S6, PR 3 sur 4 codée le même jour** (D-336, F969 à F975), sur la branche de la PR 2 : chaque fiche de « Ma ferme » dit son état en une ligne quand la donnée est connue (« 2 goutte-à-goutte et 1 aspersion, 1 pas posé », « Puits : débit de 2 m³/h », « 4 cultures cette saison », « À renseigner pour 3 parcelles », « 2 alertes réglées », « Météo de Nantes · 11 fonctionnalités cochées »), sinon la ligne fixe ; « Alertes cultures » garde sa ligne fixe ; une seule lecture pour la carte et les fiches ; « Besoin par culture » dit ses cultures, pas les espèces à rattacher (écart dit, F972) ; P63 et P70 suivent ; **en ligne le 27 novembre 2026 à 1 h 40** (#237) ; **S6, PR 4 sur 4 codée le même jour** (D-336, F976 à F982), sur la branche de la PR 3 : sur l'écran de la première ouverture, les deux étapes de « Le module à la carte » disent les trois façons de commencer (« Trois façons de commencer », « Rien n'est choisi d'avance »), aucune étape ajoutée ni retirée ; la ferme vierge de la démonstration s'annonce par les trois façons, « Remettre à zéro » la rend vierge sans façon ni état de carte ; le « ? » de « Ma ferme » suit la carte et les lignes d'état ; sept contrats validés annotés « Depuis S6 » ; V6 et V8 suivent ; **le code de S6 est fini** ; fusion des quatre PR après S5 et S4, une à la fois ; **en ligne le 27 novembre 2026 à 2 h 20** (#238) : **S6 est en ligne en entier**, **recette faite et conforme le 27 novembre 2026 vers 12 h 20** (démonstration, ferme vierge, dans le Chrome du porteur, avec son accord) ; **S5, les millimètres d'abord, demandé par le porteur le 26 novembre 2026 et codé le même jour** (D-354, F1087 à F1092, avenant au contrat, section 15) : « Arroser maintenant » et « Planifier » demandent « Combien de mm ? », la durée en résultat, le réglage de durée dans « Plus d'options » ; « Déjà fait » inchangé ; **en ligne le 28 novembre 2026 à 13 h 34** (#258), **recette conforme le même jour** (démonstration) | contrats : Sonnet 5.5 · Moyen ; code : Opus 5.5 · Élevé pour S1, S2 et S5, Opus 5.5 · Très élevé pour S3, S4 et S6 |
| Extension · L'objectif automatique se voit et ignorer l'irrigation hors saison (6 quaterdecies) | ✅ | **demandée par le porteur le 26 novembre 2026 à 11 h 24** (cocher « Objectif automatique » ne remplit rien à l'écran ; en hiver, pouvoir ignorer des planches, des jardins, des parcelles, tout le plein champ ou tout le sous-abri) ; **précisé à 11 h 26** : le filtre n'ignore que l'irrigation (objectif, proposition), la pluie tombée dehors reste enregistrée et suivie partout (D-337) ; **contrat écrit le jour même, sans code** (`docs/objectif-automatique-saison-contract.md`), **en ligne le 27 novembre 2026 à 4 h 06** (#240) : cause établie (l'objectif automatique est calculé à la lecture, jamais écrit : la liste et le champ du volet restent vides, un objectif saisi passe avant), A1 voir et modifier les mm automatiques, B1 à B3 le filtre « hors saison » ; deux questions agronomiques au porteur (la reprise : à la main seulement ; les arrosages planifiés : proposés à l'annulation ; **toutes deux répondues le 26 novembre 2026**) ; code après la fusion de S4 et S6 ; **A1 codée le 26 novembre 2026** (D-351, F1051 à F1060), en Opus 5.5 · Élevé, sur la branche de S6 PR 4 et du contrat : réglage allumé, le volet liste les lignes « automatique », le champ montre la valeur en vigueur, « Revenir à l'automatique », la fenêtre d'allumage, la phrase de résultat ; aucune migration ; **en ligne le 27 novembre 2026 à 5 h 40** (#255) ; **B1 (la règle, domaine seul) codée le 26 novembre 2026** (D-341, F985 à F995) : filtre toujours vide, rien ne change en ligne ; **en ligne le 27 novembre 2026 à 7 h 15** (#245) ; **B2 (le stockage et les lecteurs) codée le 26 novembre 2026** (D-352, F1061 à F1074), empilée sur B1 : les gestes datés (migration 0052, 0051 recalée après S6), le journal, tous les lecteurs de l'objectif et du planning reçoivent le filtre, la pluie, la réserve du sol, l'archive et les alertes jamais (garde à deux fermes) ; aucun écran ne l'allume ; **en ligne le 27 novembre 2026 à 8 h 58** (#256) ; **B3 (les écrans) codée le 26 novembre 2026** (D-353, F1075 à F1086), sur une branche qui réunit A1 et B2 par fusion : le bloc « Hors saison » du pli « Objectifs de la semaine » (puces, « Reprendre », « Mettre hors saison », la fenêtre « Les annuler » ou « Les garder »), le tableau des besoins grisé, la tuile d'« Aujourd'hui », la marque du planning ; parcours P74 ; **le code de la ligne est fini**, B3 se fusionne la dernière ; **en ligne le 27 novembre 2026 à 10 h 56** (#257) ; **recette sur la démonstration conforme le 27 novembre 2026**, trois écarts d'affichage corrigés (D-356, F1097 à F1099) | contrat : Sonnet 5.5 · Moyen ; code : Opus 5.5 · Élevé pour A1 et B3, Opus 5.5 · Max pour B1 et B2 |
| Extension · La météo prévue contre la météo réalisée (6 quindecies) | 🟡 | **idée du 7 novembre 2026** (D-065, section 6 ter), **avancée par le porteur le 26 novembre 2026** ; **contrat écrit le jour même, sans code** (`docs/forecast-reliability-contract.md`, D-338) : comparer, ferme par ferme, ce que la météo annonçait (archive de D-297, J+1 à J+7) à ce qui s'est passé (réanalyse, pluviomètre de la ferme) ; la pluie et l'ET0, à un jour, à quelques jours et sur la semaine (la prévision du dimanche pour la semaine) ; un pli fermé sur « Objectifs et besoins », 90 jours glissants, aucun chiffre sans 14 jours (4 semaines pour la semaine), aucun verdict en mots tant qu'il n'y a pas de vraies données ; **aucun calcul changé, aucune migration, aucune écriture, aucun appel externe, aucun budget, aucune question agronomique avant le code** ; deux PR de code (domaine et lecture, puis écran et démonstration) ; **PR 1, le calcul et la lecture, codée le 26 novembre 2026** (D-343, F998 à F1004 ; aucun écran), lancée sur le mandat du porteur d'enchaîner les chantiers seul ; **PR 2, le pli, la démonstration et les parcours, codée le jour même** (D-344, F1005 à F1008, P71, V12) : **le code du chantier est fini** ; premiers chiffres de la vraie ferme attendus vers le 5 décembre 2026 d'après le calcul de la PR 1 (le contrat disait le 11 ; F1004) pour les jours et vers le 1er janvier 2027 pour les semaines, à confirmer par un constat | contrat : Sonnet 5.5 · Moyen ; code : Opus 5.5 · Élevé (pas de migration, pas de moteur touché) |
| Extension · Météo multi-modèles, choix du modèle de prévision par ferme (6 sexdecies) | ✅ | **choisie par le porteur le 26 novembre 2026 à 10 h 25** (la recherche du 8 novembre, `/mnt/project-files/meteo-modeles/synthese-choix-modeles-meteo.md`, avance) ; **contrat écrit le 26 novembre 2026, sans code** (`docs/weather-models-contract.md` v0.1, D-339, Sonnet 5.5 · Moyen ; en ligne le 27 novembre 2026 à 18 h 19, #242) : « Automatique » reste le défaut et ne change rien ; un seul modèle par ferme dans cette version, choisi dans une liste tenue dans le code (jamais dans l'écran), lu chez Open-Meteo, la pluie, les températures, l'énergie solaire et l'ET0 du modèle, la `source` de chaque ligne dit le modèle ; au-delà de la portée du modèle, le jour entier vient d'« Automatique d'Open-Meteo » et l'écran le dit ; le choix se vérifie par une lecture avant d'être gardé ; une colonne neuve additive, aucune table recréée ; plusieurs modèles, « Prudent » et un modèle par usage rangés hors version ; **réseau** : le conteneur de l'assistant n'atteint pas Open-Meteo (constaté le 26 novembre 2026), un essai A sur un lanceur GitHub (noms des séries, variables rendues, portée) précède le code, l'essai B se fait depuis le Worker par le premier enregistrement d'un modèle ; **licence et budget tranchés par le porteur le 26 novembre 2026 à 12 h 47** (gratuit pendant le pilote, licence payante probable ensuite, financée par OTF ; rien n'attend) ; aucune question agronomique dans cette version ; **PR 0, l'essai A, écrite et jouée le 26 novembre 2026** (flux « Essai des modèles météo », sans secret, runs 45827003670 et 45827275586, Opus 5.5 · Élevé ; contrat v0.2, § 14 ; en ligne le 27 novembre 2026 à 19 h 12, #248) : les cinq modèles de la liste répondent et rendent les cinq séries chaque jour de leur portée (Météo-France 4 jours, ICON 7, ECMWF, GFS et Automatique d'Open-Meteo toute la fenêtre de 15 jours) ; à deux modèles, les séries sont suffixées par le modèle ; un jour n'a de valeur que s'il est entier ; coût 1,07 appel pour la forme de production ; la liste du § 4 est confirmée ; l'essai B (le Worker) reste à faire ; **PR 1, la liste des modèles et la lecture d'un modèle choisi, codée le 26 novembre 2026** (D-345, F1009 à F1015, Opus 5.5 · Élevé ; en ligne le 27 novembre 2026 à 20 h 05, #249) : `lib/domain/weather/forecast-models.ts` (liste, zone, retour à « Automatique », jours complétés), `readModelForecast` de l'adaptateur (un appel, analyse stricte, `source` par jour), offre payante par réglage serveur (`OPEN_METEO_API_BASE_URL`, `OPEN_METEO_API_KEY`) ; rien ne l'appelle encore, rien ne change en ligne ; **PR 2, le réglage de la ferme et la lecture par lieu et par modèle, codée le 26 novembre 2026** (D-346, F1016 à F1022, Opus 5.5 · Max ; en ligne le 27 novembre 2026 à 21 h 46, #250) : colonne additive `forecast_model` (migration 0053, le numéro libre après S6 et le hors saison), lecture par lieu et par modèle (tâche du matin, relecture de la journée, écran), une lecture partagée, jamais une ligne ; enregistrement vérifié par une lecture immédiate, qui remplace les jours à venir sans toucher aux jours passés ni à l'archive ; jamais un mélange de sources dans un jour ; retour à « Automatique » au nom du module ; réponse fixe par modèle pour les parcours ; aucune ferme ne choisit avant l'écran, rien ne change en ligne pour une ferme en « Automatique » ; **PR 3, l'écran « Modèle de prévision », codée le 26 novembre 2026** (D-347, F1023 à F1030, Opus 5.5 · Élevé) : dans « Réglages », un pli fermé de la carte « Lieu de la météo », la liste des modèles qui couvrent le lieu, la phrase de la règle 12, les faits sans mot de qualité, « Enregistrer le modèle » vérifié par une lecture ; la carte dit le dernier jour du modèle et, une semaine durant, le retour du module à « Automatique » ; absent en démonstration ; parcours P72 aux deux largeurs ; première PR où une ferme peut choisir ; **en ligne le 27 novembre 2026 à 23 h 31** (#251, run 46072042226) ; **essai B et recette sur la ferme réelle conformes le 27 novembre 2026 vers 23 h 55**, avec l'accord du porteur (Météo-France enregistré, vérifié depuis le Worker, puis retour à « Automatique » ; contrat § 15) ; `docs/weather-contract.md` réécrit ; **ligne close** | PR 0 (essai A) et PR 1, 3 : Opus 5.5 · Élevé ; PR 2 (lecture partagée entre fermes, isolation) : Opus 5.5 · Max ; contrat : Sonnet 5.5 · Moyen |
| Extension · L'ET0 horaire, la forme de la journée (6 septendecies) | 🟡 | **idée rangée sans engagement le 7 novembre 2026** (D-065, section 6 ter) ; **contrat écrit le 26 novembre 2026, sans code** (`docs/et0-horaire-contract.md`, D-340) : le total du jour reste la valeur de référence, l'ET0 horaire n'en donne que la **forme** (24 parts, 23 ou 25 les jours de changement d'heure) ; trois sources, la meilleure gagnant (l'heure du fournisseur, l'heure calculée, la forme théorique du soleil, dite comme telle) ; J0 à J+2, par lieu, une table neuve, aucun coût attendu ; **question 1 sur 3 tranchée par le porteur le 26 novembre 2026 : « Informer seulement »**, aucun chiffre de la jauge, de l'objectif ni du besoin ne change (D-010, D-047, MC-19 intacts) ; **question 2 sur 3 tranchée le 26 novembre 2026 : sous abri, même forme que le plein champ** ; **question 3 sur 3 tranchée le même jour : « Oui, en information », heures à 75 % du maximum du jour, sans interdiction ni alerte** ; affichage dans le pli « Le détail » d'« Aujourd'hui », jamais au premier niveau ; articulation avec la météo multi-modèles (même modèle que la ligne du jour de la ferme) et proposition séparée à Nicolas d'un profil de consommation facultatif du moteur commun, après le banc ; trois PR de code HR1 à HR3 ; **HR1 codée le 26 novembre 2026** (D-348, F1031 à F1035 : le domaine pur `lib/domain/weather/hourly-et0.ts`, 22 tests, aucune base, aucun écran, aucun calcul existant changé), sur la branche de la PR 3 de la météo multi-modèles ; **HR2 codée le même jour** (D-349, F1036 à F1042 : heures lues ou calculées, table additive 0054, écriture au matin et aux relectures, purge de 8 jours ; coût des heures de Visual Crossing vérifié, aucun enregistrement de plus) ; **HR3 codée le même jour** (D-350, F1043 à F1050 : « Soif du jour, heure par heure » en tête du pli « Le détail » d'« Aujourd'hui », la phrase du reste à venir, la courbe de l'heure, la forte évaporation, le « ? » ; trois états ; parcours P73) ; **HR1, HR2 et HR3 en ligne le 28 novembre 2026** (HR1 #252, run 46124178071, à 9 h 53 ; HR2 #253, 4ede30b, run 46127984783, à 10 h 35 ; HR3 #254, cc1e43e, run 46132250984, à 11 h 30 ; cinq jobs verts chacune, consignées par #258) ; **recette de HR3 conforme le 28 novembre 2026 vers 11 h 40** (démonstration, dans le Chrome du porteur, `cc1e43e` : sept étapes conformes, `/mnt/project-files/et0-horaire/recette-soif-du-jour-2026-11-28.md` ; la largeur d'un téléphone est couverte par P73 à 320 px ; les formes « fournisseur » et « heures calculées » ne se voient qu'en production) | contrat : Sonnet 5.5 · Moyen ; code : Opus 5.5 · Élevé pour HR1, HR2 et HR3 (sur le précédent de l'archivage D-297) ; Opus 5.5 · Max si la question 1 est rouverte vers « caler la jauge » |
| Chantier · Accélérer le site (6 octodecies) | 🟡 | **demandé par le porteur le 28 novembre 2026 à 13 h 44** (« faire 1, puis 2 et 3 »), après la mesure du matin dans son Chrome, sur la démonstration (`/mnt/project-files/performance/mesure-2026-11-28.md` : le site ne rame pas au quotidien, trois délais restent) ; contrat `docs/acceleration-du-site-contract.md` ; trois PR, une à la fois, mesurées avant et après ; **A1, le serveur dit son temps, en ligne le 28 novembre 2026 à 17 h 13** (#263 ; D-358, F1101 à F1106, parcours P75 et V13) : chaque réponse du Worker porte l'en-tête `Server-Timing` (le temps du serveur ; les appels à la base, à Ouvre ta ferme, à la météo et aux autres services ; l'instance neuve ou chaude) et le journal une ligne `irrigation_request_timing`, sans adresse ni identifiant ; point d'entrée de la production `site-worker.ts` ; puis le nouveau mesurage du démarrage à froid ; **A2, la première ouverture d'un espace de démonstration, en ligne le 28 novembre 2026 à 18 h 57** (#264, eb841a5, run 46169764506, cinq jobs verts ; D-359, F1107 à F1110) : la ferme fictive s'écrit en quelques lots, les mêmes lignes dans le même ordre (prouvé sur les neuf couples profil × moment), 206 à 235 appels à la base au lieu de 512 à 1 275 pour la « Ferme des Trois Noues », au plus 300 pour tout profil ; mesuré en ligne après : un espace neuf de la petite ferme, en automne, 4,5 s avant « Aujourd'hui » dont 3,0 s et 72 appels de préparation ; l'automne des Trois Noues est à refaire quand l'espace sera de nouveau neuf (au plus tôt le 30 novembre 2026) ; **A3, « Aujourd'hui », en ligne le même jour à 20 h 01** (#265, 41179d6, run 46174565471, cinq jobs verts ; D-360, F1111 à F1115) : huit lectures de plus gardées le temps de la requête, la faisabilité qui recommence relit la base, les lectures d'un même dépôt partent d'un bloc ; 49 appels à la base au lieu de 101 pour la « Ferme des Trois Noues », au plus 60 pour tout profil, le même modèle octet pour octet ; mesuré en ligne après : le temps du serveur passe de 1,0 à 1,2 s à 0,5 à 0,6 s et de 110 à 118 appels à 59, objectif tenu ; reste le démarrage à froid (dimanche 29 novembre 2026) ; le placement du Worker près de la base (« Smart Placement ») n'est pas retenu : aucun réglage de Cloudflare ne change | Opus 5.5 · Max pour les trois PR, dans un seul fil (la préparation des espaces de démonstration et la mémoire par requête touchent l'isolation entre fermes, comme N3) ; A1 seule aurait relevé d'Opus 5.5 · Élevé |
| Extension · Réserve du sol (RFU) | ✅ | **close le 14 novembre 2026 à 22 h 30 sur le mot du porteur** (« on peut marquer clos, mais on maintient le second audit ergonomique », D-118) ; **demandée par le porteur le 27 octobre 2026, contrat écrit le jour même** (`docs/soil-reserve-contract.md`, D-041) ; RFU saisie par parcelle en mm par mètre de sol (D-046, le 30 octobre 2026), la valeur de la ferme, 62 mm/m, confirmée par le laboratoire (point ouvert 42 fermé) ; jauge estimée par jardin, curseur d'observation, information seulement ; consignée en section 5 ter ; **révisée le 30 octobre 2026 sur le complément « jauge RFU » du porteur (D-047)** : consommation par l'ETM de la 5 quater au lieu de l'ET0 × coefficient, RFU du sol corrigée des cailloux (62 mm/m du laboratoire, 18 % de cailloux estimés, 51 mm/m), profondeurs racinaires de départ (ITAB) et moitié au premier stade, seuil de déclenchement par culture (formule corrigée), jours avant le seuil, dose conseillée et drainage affichés, sans toucher aux priorités (« Information seulement », choisi par lui) ; **contrat relu et validé par le porteur le 31 octobre 2026 (D-053)** : seuils sur une part de référence de 2/3 (CRIIAM), part p de la FAO-56 pour toutes les cultures, profondeurs des vingt cultures absentes de la fiche ITAB tirées d'une recherche documentaire (Geisenheim surtout), abri à la RFU de sa parcelle sans mention, curseur de parcelle limité au plein champ, jauge continue sur une planche sans culture (modèle de sol nu de la FAO-56 et six états de surface), aucun conseil d'arrosage avant plantation ; **profondeurs révisées le 3 novembre 2026 sur le complément « profondeurs racinaires par stade » du porteur (D-056)** : une profondeur par stade, règle construite à vérifier à la tarière, à la place de la moitié au premier stade ; tomate 0,65 m et courgette 0,50 m remises à leur place ; melon et asperge plafonnés à 0,60 m ; plafond de sol facultatif par parcelle ; seuils de D-053 gardés ; **seuil d'arrosage réglable ajouté le 6 novembre 2026 (D-059)** ; **code commencé le 6 novembre 2026 sur le mandat du porteur** de réaliser seul les quatre chantiers suivants de l'ordre, en choisissant l'option recommandée à chaque question (D-060), en Opus 5.5 : PR 1, le domaine (`lib/domain/soil-reserve/`, les quarante et un scénarios du contrat en tests), avec le seuil réglable (le seuil selon la culture par défaut, ou un % du plein de 20 à 80 % par pas de 5 %, 50 % proposés, réglé par l'exploitation) et dix-sept précisions faites en codant (D-060) ; PR 2, la persistance (migration additive 0025, `db/soil-reserve/`, jeu commun de 31 profils racinaires, dix précisions consignées dans le contrat), codée le jour même ; PR 3, l'écran, en trois PR : 3a, les réglages du sol (parcours P18, huit précisions consignées dans le contrat), codée le jour même ; 3b, le bloc « Réserve du sol » par jardin (jauge, prévu jusqu'à dimanche, curseur, détail d'une planche, état de surface ; parcours P19, neuf précisions consignées dans le contrat), codée le jour même ; 3c, les profils racinaires dans la page « Coefficients culturaux » (parcours P20, cinq précisions consignées dans le contrat), codée le jour même ; 3d, l'état du jour enregistré chaque matin et la dose au-delà de ce que le sol retient sur les propositions (deux précisions consignées dans le contrat), codée le jour même ; puis, sur le même mandat, la **pastille « eau arrosée en trop »** (idée 8 de Tlaloc, placée par le porteur juste après la 5 ter) : l'eau d'irrigation des sept derniers jours perdue en drainage, par planche, en mm et en m³, en tête du bloc « Réserve du sol », sept points consignés dans le contrat, codée le jour même ; ces sept PR fusionnées et déployées le 6 novembre 2026 (#245 à #251) ; **recette réelle faite le 6 novembre 2026 sur son « vas-y »** (`docs/recette-5-ter.md`) : sol de la Clémentière et observation de 50 % enregistrés sur ses réponses, cinq planches justes à la main, un défaut corrigé le soir même (« maintenant » refusé par une horloge en avance de 13 s) ; jugement au porteur (D-014), contrôle des racines à la bêche sous abri à faire par lui ; place : 18 de l'ordre le 27 octobre 2026, 19 depuis le 30 octobre 2026, après la 5 quater dont elle consomme l'ETM |
| Extension · Besoin en eau par culture et par stade | ✅ | **close le 14 novembre 2026 à 22 h 30 sur le mot du porteur** (« on peut marquer clos, mais on maintient le second audit ergonomique », D-118) ; **demandée par le porteur le 30 octobre 2026, contrat écrit le jour même** (`docs/crop-water-need-contract.md`, D-045) à partir de son document de travail (sources CRIIAM Sud et FAO-56) ; besoin de la culture (ETM = ET0 × Kc selon la culture et son stade) et objectif hebdomadaire proposé à côté de l'objectif saisi, adopté à la main ; **relu et tranché par le porteur le 31 octobre 2026 (D-054)**, avec une recherche documentaire : dates de stade par défaut des dix-sept cultures du CRIIAM (règle stricte, mi-récolte calée sur les récoltes d'OTF, ail, oignon et fin de pomme de terre à rebours, un jeu par saison), délais de levée, calendriers fixes des cultures pluriannuelles restées sur leur planche après la récolte (exception à D-022), correspondance des 79 espèces de la ferme par espèce avec exceptions par série, K_abri 0,8, paillage × 0,9, lissage désactivé, ombrage codé désactivé ; **mode automatique non retenu** (D-010 inchangée) ; PR 0 des données de départ faite ; **code commencé le 5 novembre 2026 sur son « vas-y »**, en Opus 5.5 · Max : PR 1, le domaine (#235, `lib/domain/crop-water/`, scénarios en tests), fusionnée et déployée le 6 novembre 2026 ; deux règles du contrat tranchées par lui en codant (D-057) : un stade déclaré recale le calendrier des stades suivants, la culture reste sur sa planche jusqu'à la plus tardive de ses semaines de récolte, aussi pour la jauge de la 5 ter ; **PR 2, la persistance, codée le 6 novembre 2026** en Opus 5.5 · Élevé (#236, migration 0023, `db/crop-water/`, jeu commun de 32 cultures, dix précisions consignées dans le contrat), fusionnée et déployée le jour même ; quinze précisions du domaine validées par lui le 6 novembre 2026 ; **PR 3, l'écran, commencée le 6 novembre 2026 sur son « vas-y »**, en Opus 5.5 · Élevé, en cinq PR : 3a, la page « Coefficients culturaux » et la correspondance des espèces (parcours P14, #237, fusionnée et déployée le 6 novembre 2026) ; 3b, la fiche de la planche, l'objectif proposé à côté de l'objectif de chaque planche et son adoption, avec son origine (migration 0024, parcours P15, #239, fusionnée et déployée le 6 novembre 2026) ; 3c, les surcharges de Kc et les réglages du calcul (parcours P16, #241, fusionnée et déployée le 6 novembre 2026) ; 3d, l'ETM enregistrée chaque matin et l'avertissement de l'aspersion en début de cycle (#242, fusionnée et déployée le 6 novembre 2026) ; 3e, les durées propres à la ferme et la fiche de la série (parcours P17, #243, fusionnée et déployée le 6 novembre 2026) ; correspondance des 78 espèces de la ferme saisie le 6 novembre 2026 sur son « vas-y » ; **recette réelle faite le 6 novembre 2026 sur son « vas-y »**, en lecture seule (`docs/recette-5-quater.md`) : stades, Kc et ETM justes à la main sur quatre séries ; jugement au porteur (D-014) ; les objectifs saisis de novembre, quatre à dix fois plus hauts que le besoin calculé, sont restés à 20 mm faute d'usage ce mois-ci (le porteur, le jour même) ; sur son accord, paillage, options, durées et adoption éprouvés dans le module puis défaits ; l'ETM devient aussi la consommation de la jauge de la 5 ter (D-047) ; consignée en section 5 quater ; place choisie par lui : 20 de l'ordre le 30 octobre 2026, puis 18 le soir même, avant la 5 ter qui consomme son ETM |
| Correctif · Pose datée et stockage du matériel (2.11) | ✅ | **demandée par le porteur le 27 octobre 2026, contrat écrit le jour même** (`docs/equipment-placement-periods-contract.md`, D-043), relu et confirmé par le porteur le jour même, un message expliquant toujours le refus d'une validation (règle 14) : « Retirer la position » refusé dès qu'un matériel a arrosé (point ouvert 43), une seule position par saison sans date ; la pose devient datée, le matériel retiré est stocké, rien n'est effacé ; placée en 16, avant la 3.7, sur le « vas-y » du porteur ; **code commencé le 27 octobre 2026 sur son « vas-y » : PR 1 sur 3, le domaine (`lib/domain/equipment-placement-periods.ts`), fusionnée et déployée ; PR 2 sur 3, l'enregistrement en base (migration 0018, registre des poses, retrait devenu stockage), fusionnée et déployée le même soir (#181) ; PR 3 découpée en deux sur son mot le 29 octobre 2026 : 3a, les calculs, avec D-044 tranchée par lui (une irrigation planifiée qui ne peut pas démarrer ne compte plus dans les calculs), fusionnée et déployée le 29 octobre 2026 (#187) ; 3b, l'écran et la saisie après coup, fusionnée et déployée le même soir (#188) ; recette réelle passée le 30 octobre 2026 sur un matériel d'essai, treize vérifications conformes (`docs/recette-2.11.md`), un défaut ancien trouvé, sans lien avec la 2.11 (point ouvert 44), corrigé le jour même sur le choix du porteur dans une PR à part (#190), correction constatée sur le site le jour même, point 44 fermé par le porteur le jour même, deux écarts mineurs relevés au passage (points ouverts 45 et 46), tranchés par le porteur le jour même, tous deux corrigés le jour même ; à l'usage, un retrait daté de la minute même refusé comme futur (point ouvert 47), corrigé le jour même sur son mot ; retrait réel fait par l'écran, point 43 fermé par le porteur le jour même ; corrections des points 45 à 47 constatées sur le site le jour même, points fermés par le porteur le jour même ; close par le porteur le 30 octobre 2026, sans constat séparé de la lisibilité sur son téléphone** |

## 2. Ordre d'exécution proposé

Chaque étape se livre en branches courtes, chacune verte en CI, et se clôt
selon la règle de la section 10.

1. **3.3.1** — ✅ retirer l'ET0 du calcul du besoin, conformément au cahier des
   charges : correction d'une règle existante, tests réécrits d'abord.
   **Recette sur le site faite le 9 octobre 2026** par l'assistant dans le
   Chrome du porteur, sur son mot : sous abri, besoin à l'objectif seul,
   20 mm, l'ET0 de la semaine, 12,4 mm, affichée hors calcul ; point 4 fermé
   par le porteur le 10 octobre 2026.
2. **Q0** — ✅ hébergement pilotable sur Cloudflare : publication automatique à
   chaque fusion, connexion par Cloudflare Access, migration des données,
   abandon d'OpenAI Sites. Contrat : `docs/hosting-migration-contract.md`.
   Quatre phases exécutées les 18 et 19 septembre 2026 ; recette 3.4 close le
   25 septembre ; **site Sites supprimé par le porteur le 3 octobre 2026 :
   Q0 et D-016 sont closes**.
3. **3.4** — ✅ recette utilisateur de la faisabilité close le 25 septembre
   2026, **entièrement passée sans défaut bloquant**, en quatre séances du 20 au
   25 septembre. Partie A le 21, parties B et C le 24, groupe B6 le 25 : sa part
   mesurable est tenue par le parcours automatisé P7, le geste sur l'appareil a
   été constaté par le porteur. Deux lignes seulement, B2.2 et C2, n'avaient pas
   de cas à observer sur cette ferme à cette période.
4. **Q1** — ✅ gouvernance : règles complétées, source de vérité Git, protection
   de `main`, premier tag.
5. **Q2** — ✅ tests d'exécution de la persistance sur SQLite en mémoire.
6. **Q3** — ✅ frontières outillées : règles d'import, séparation domaine et
   services, code mort, taille maximale des fichiers.
7. **Q4** — ✅ décisions de dépendances et traitement des PR Dependabot par
   lots, closes le 20 septembre 2026. **Lot eslint 10 codé le 22 novembre
   2026, en ligne le même jour à 12 h 13** (#174, D-292), sur le « vas-y » du
   porteur : l'alerte minimatch fermée ;
   la montée de `next` (sept alertes modérées) reste un lot à part,
   **codé le 22 novembre 2026** (D-296) : `next` et `eslint-config-next`
   16.4.6, plus aucune alerte, **en ligne le même jour à 15 h 21** (#179).
8. **Q5** — ✅ parcours navigateur automatisés, clos le 20 septembre 2026 ;
   aléa du parcours P9 noté le 5 octobre 2026 (point 37 de l'état), corrigé le
   8 octobre 2026, PR #145 fusionnée et déployée le soir même. **Icône de
   l'onglet déclarée le 22 novembre 2026** (D-298) : P0 vérifie qu'elle est
   déclarée et répond 200. **Module installable sur le téléphone, avec le
   logo choisi par le porteur, corrigé le 24 novembre 2026** (D-302) : P0
   vérifie la balise du manifeste et ses icônes ; l'installation sur le téléphone du porteur se constate après la
   mise en ligne.
   **Parcours à cheval sur minuit corrigés le 27 novembre 2026** (D-355,
   point ouvert 71) : P63, P12 et P37, Opus 5.5 · Élevé ; **en ligne le
   28 novembre 2026 à 15 h 28** (#259). **Horloge fixée des parcours codée
   le 30 novembre 2026** (D-362, point ouvert 72) : P67 et la hauteur de
   « Semaine » de P40, Opus 5.5 · Élevé ; fusion, puis #267 et #266.
9. **Q6** — ✅ découpage des fichiers concentrateurs, clos le 21 septembre
   2026. Le socle qualité est entier.
10. **3.1 bis** — mesure et historique du débit des ressources : première
    fonctionnalité développée sous le socle complet. Développée en cinq PR les
    21 et 22 septembre 2026, contrat `docs/resource-flow-contract.md` ; recette
    réelle du forage faite par le porteur puis relue ligne à ligne le
    25 septembre 2026. **Close le jour même** : vingt-six lignes constatées,
    trois défauts trouvés et corrigés — l'heure saisie lue en UTC par le
    Worker, le refus affiché six cents pixels au-dessus du bouton, la saisie
    effacée malgré le refus — et les deux lignes qu'ils tenaient en échec
    revérifiées sur la version déployée (`docs/recette-3.1bis.md`).
11. **5.0** — surface mouillée en aspersion : planche **et** passe-pied, sur
    les planches existantes (D-022, règle 2 ; D-023). Contrat écrit et
    validé le 28 septembre 2026 (`docs/wetted-surface-contract.md`) ; code
    en deux PR, tests d'abord. **Première PR fusionnée et déployée le
    28 septembre au soir** (#100) : la règle du domaine, l'apport par heure,
    le volume des besoins et la dose de la faisabilité ; débit total de la
    ferme passé de 29,35 à 39,57 m³/h. **Seconde PR fusionnée et déployée le
    29 septembre au matin** (#102) : la persistance des irrigations.
    **Close le jour même** : recette réelle passée sur la ferme — une
    aspersion et un goutte-à-goutte enregistrés, leurs m³ recalculés à la
    main, les vingt-deux irrigations antérieures au même volume. Précède les
    séries.
12. **5.1** — extension « suivi par série culturale », contrat validé le
    28 septembre 2026 (`docs/series-contract.md`). **En cours depuis le
    29 septembre 2026**, en trois PR : le connecteur et l'instantané
    (#104), le domaine des périodes et des cumuls avec son service (#105),
    puis la vue « Séries », l'export et le parcours P9 (#106). Les trois
    sont fusionnées et déployées le jour même. **Close le 29 septembre 2026
    au soir** : recette réelle passée sur trois séries de la ferme —
    périodes égales à celles d'Ouvre ta ferme, cumuls égaux à ceux des
    planches —, un défaut de présentation corrigé (`docs/recette-series.md`).
13. **3.5.0** — cadrage métier et agronomique du planning, sans code.
    **Contrat écrit le 29 septembre 2026** (`docs/planning-contract.md`) :
    douze réglages, onze scénarios chiffrés sur la ferme, douze questions à
    trancher avec une recommandation chacune. **Validé en entier par le
    porteur le soir même (D-024)** : le moteur (3.5) commence.
14. **3.5** — ✅ moteur de planning hebdomadaire, close par le porteur le 10
    octobre 2026. **Commencé le 29 septembre 2026 au soir**, sur le « vas-y »
    du porteur, en plusieurs PR : le domaine du moteur avec les scénarios du
    contrat en tests (#109), la persistance des propositions et le service
    (#110), puis les actions et la validation d'une proposition en irrigation
    planifiée (#111). **Les trois PR sont fusionnées et déployées le 29
    septembre 2026.** **Recette réelle faite le soir même sur la ferme**
    (`docs/recette-planning.md`) : les goutte-à-goutte et les rampes de serre
    sont justes au litre et à la minute, la pompe, la réserve, les plages et
    l'espacement sont respectés, la semaine se calcule en quatre secondes
    depuis l'écran ; mais sur les rampes de bloc à profil (7,5 mm/h au centre,
    2 mm/h au bord), la règle R11 poursuit le besoin des planches de bord :
    130,956 m³ proposés pour 84,178 demandés, réserve projetée à 0 dès
    vendredi, blocs 3, 8 et fleurs 3 sans créneau. 🔶 **Décision du porteur
    demandée** : un réglage R13, la part du débit nominal en dessous de
    laquelle une planche ne commande pas l'arrosage (proposée à 50 %). Deux
    défauts d'explication à corriger avec elle : le motif « temps de pompage »
    mis par défaut à la place de l'espacement, et le niveau projeté de la
    réserve lu au moment du placement plutôt qu'à la fin du plan. **Tranché le
    soir même (D-025) : oui, 50 %.** PR de la portée ouverte dans la nuit : la
    planche la mieux arrosée fixe la dose, une planche sous la part ne
    commande ni la dose, ni R6, ni R7, réel ou proposé ; motifs « portée du
    matériel insuffisante », « sous la dose minimale », « espacement », « plus
    de plage » ; niveaux de réserve relus sur le plan fini ; cinq tests de la
    portée sur les chiffres de la ferme. PR #114 fusionnée et déployée le soir
    même ; **seconde recette réelle à 21 h 20** : la portée tient — un créneau
    de 2 h par bloc, 69,243 m³ pour 92,661 mobilisables, blocs 3, 8 et fleurs
    3 servis, motifs justes, pompe, plages et espacement tenus —, mais la
    garde de la réserve est inopérante avec un minimum de sécurité à 0, le
    niveau projeté étant borné à zéro avant d'être comparé au minimum :
    21,12 m³ tirés d'une réserve à sec entre mercredi 01 h 25 et 06 h 42,
    « manque d'eau 0,00 ». La garde est corrigée le 2 octobre 2026 (PR #125,
    fusionnée et déployée le 3 octobre) : projection non bornée par zéro
    jusqu'à la fin de l'horizon, raccourcissement par bissection, test des
    chiffres de la ferme qui échouait d'abord (48,51 m³ tirés la première nuit
    pour 39,78 disponibles), carte d'un calcul antérieur datée de son calcul.
    **Troisième recette réelle le 5 octobre 2026** sur la version déployée :
    recalcul du matin et semaine nouvelle constatés, recalcul à la demande en
    2 s, refus et carte datée vérifiés, 37 créneaux rejoués à la main sur la
    réserve, jamais sous 0 ; la pénurie reste hors d'atteinte cette semaine,
    la garde n'est prouvée que par le test des chiffres de la ferme ; cinq
    constats au jugement du porteur (points ouverts 29 à 33). **Quatrième
    recette le soir même, pénurie fabriquée** sur le mot du porteur, données
    expérimentales remises en état : forage indisponible, minimum de sécurité
    à 20 puis 40 m³, limites de prélèvement et journalière à 10 m³/jour ; la
    garde tient — jamais sous le minimum, 0,001 m³ quand il vaut 0, 20,00 et
    40,00 exactement quand il est relevé —, les vagues sont décalées au rythme
    du forage, aucun jour limité ne dépasse 10 m³ ; point 19 fermé ; points
    29, 30 et 32 tranchés par le porteur (D-028, D-029) ; trois constats
    nouveaux, points 34 à 36 : temps de calcul sur le site de 3 à plus de 45 s
    pour le même état, coupe sous limite journalière nommée « stock et
    ressources insuffisants », part égale qui n'en est pas une pour la
    dernière planche examinée. R1 retiré par une PR ouverte le soir même
    (D-029). Point 31 tranché le soir même (D-030) : le créneau refusé est
    exclu pour le reste de la semaine, contrat corrigé, le moteur lira les
    refus dans la 3.7. **Le 8 octobre 2026**, les quatre PR du 5 octobre (#135
    à #138) fusionnées par le porteur et déployées ; recette du retrait de R1
    faite le soir même sur la version déployée, sur ordinateur et à 390 px,
    point 32 fermé ; point 28 fermé, 101 ms sur la CI, budget du test ramené à
    500 ms (D-031, PR #144 fusionnée et déployée le soir même). **Le 9 octobre
    2026**, points 33 et 35 corrigés sur le mot du porteur (PR #156 fusionnée
    et déployée le jour même) : la pompe nomme ce qui la tenait, l'espacement
    l'emporte sur la pluie, la coupe sous limite journalière porte son nom ;
    point 36 tranché (D-037, D-038) et corrigé le jour même, PR #158 fusionnée
    et déployée le jour même : la part réservée en pénurie et la note du
    manque d'eau ; point 34 instrumenté le jour même sur son mot, avant toute
    piste moteur : chaque calcul et chaque affichage écrivent leurs durées par
    phase, à lire dans les journaux Cloudflare, pas à pas
    (`docs/publication.md`), PR #160 fusionnée et déployée le jour même ;
    journaux lus le soir même par l'assistant dans le Chrome du porteur, sur
    son mot : trois recalculs en 1,65 à 1,83 s d'invocation pour 2,3 s vus du
    navigateur, 1,0 s de serveur chronométré, aucune phase longue ni variable,
    le 3 s à 45 s non reproduit, tous les instantanés en cache ; cause encore
    à nommer, piste d'une lecture OTF en direct au moment du clic (cache de
    quatre heures, 429 constaté sur l'actualisation forcée) à surveiller dans
    les mêmes journaux ; tranché par le porteur le soir même : attendre une
    occurrence, aucune correction avant. **Recette du point 36 faite le 10
    octobre 2026** sur le site, sur son « reprends le travail », par
    l'assistant dans le Chrome du porteur, pénurie fabriquée et données
    remises en état : à 50 % puis 28 % de part, les quatre tunnels reçoivent
    chacun leur fraction, le dernier examiné compris, la réserve exactement à
    son minimum ; la note du manque d'eau s'affiche pour 0,002 m³ de résidu
    d'arrondi des secondes sous un libellé qui nomme une autre cause (point
    41). **Point 41 tranché par le porteur le jour même (D-040) et corrigé** :
    la note tolère le résidu d'arrondi des secondes que le moteur tient déjà
    pour reçu, un centième de millimètre par planche et par créneau qui
    l'arrose, au moins un litre ; contrat précisé avant le code, deux tests
    rouges d'abord ; PR #164 fusionnée et déployée le jour même. **Recette du
    point 41 faite le jour même** sur le site par l'assistant dans le Chrome
    du porteur : la pénurie de T2 refaite à l'identique, mêmes créneaux, même
    manque, même part, et aucune note sous les cartes ; données remises en
    état, plan du matin retrouvé. **Close par le porteur le 10 octobre
    2026** : points 4, 36 et 41 fermés par lui, point 34 laissé en veille, non
    bloquant, à rouvrir à la première occurrence ; le point 31 reste au moteur
    de la 3.7 (D-030).
15. **3.6** — interface du planning. **Commencée le 29 septembre 2026 au
    soir**, sur le « vas-y » du porteur, en une PR : la section « Planning de
    la semaine » — résumé, semaine en jours, propositions avec leur
    justification, validation une par une, par jour ou toute la semaine,
    ajustement du début et de la dose, refus, liste « Non placé », réglages
    R1 à R12 avec leur historique —, la présentation pure testée, le
    parcours P10 aux deux largeurs. **Close le 29 septembre 2026 au soir** :
    PR #112 fusionnée et déployée, recette réelle passée sur la ferme —
    calcul, justification, ajustement validé jusque dans les irrigations à
    venir, refus, annulation, 390 px sans débordement
    (`docs/recette-planning.md`).
16. **2.11** — ✅ pose datée et stockage du matériel demandée par le porteur le
    27 octobre 2026 : un goutte-à-goutte ou une rampe se pose, se retire,
    reste stocké, se repose ailleurs, et les calculs suivent la réalité ;
    « Retirer la position » refusé dès qu'un matériel a arrosé (point ouvert
    43). Contrat écrit le jour même
    (`docs/equipment-placement-periods-contract.md`, D-043), relu et confirmé
    par le porteur le jour même, un message expliquant toujours le refus d'une
    validation (règle 14). Placée avant la 3.7 parce qu'elle change ce que le
    planning sait du matériel, et que « matériel déplacé » est un des
    événements que la 3.7 traitera ; sur le « vas-y » du porteur, le jour
    même. Code commencé le soir même sur son « vas-y » : PR 1 sur 3, le
    domaine des poses et ses scénarios en tests, fusionnée et déployée ; PR 2
    sur 3, l'enregistrement en base, fusionnée et déployée le même soir
    (#181). Le 29 octobre 2026, sur son « vas-y », la PR 3 est découpée en
    deux : 3a, les calculs, avec D-044 tranchée par lui en cours de route (une
    irrigation planifiée qui ne peut pas démarrer ne compte plus dans les
    calculs), fusionnée et déployée le soir même (#187) ; puis 3b, l'écran et
    la saisie après coup, fusionnée et déployée le même soir (#188). Recette
    réelle passée sur la ferme le 30 octobre 2026, treize vérifications
    conformes ; un défaut ancien trouvé (point ouvert 44), corrigé le jour
    même sur le choix du porteur, correction constatée sur le site le jour
    même, point fermé par le porteur le jour même ; deux écarts mineurs
    relevés au passage (points ouverts 45 et 46), tranchés par le porteur le
    jour même, tous deux corrigés le jour même ; à l'usage, un retrait daté de
    la minute même refusé comme futur (point ouvert 47), corrigé le jour même
    sur son mot ; retrait réel fait par l'écran, point 43 fermé par le porteur
    le jour même ; corrections des points 45 à 47 constatées sur le site le
    jour même, points fermés par le porteur le jour même ; **close par le
    porteur le 30 octobre 2026**, sans constat séparé de la lisibilité sur son
    téléphone.
17. **3.7** — suivi d'exécution et replanification ; lit les refus (D-030).
    **Contrat écrit et validé par le porteur le 30 octobre 2026**
    (`docs/replanning-contract.md`, D-051) : le moteur lit les refus de la
    semaine (point ouvert 31) ; le plan se recalcule de lui-même après chaque
    événement réel — arrosage fait, partiel ou annulé, pluie saisie, réserve
    corrigée, restriction, objectif ou priorité changés, matériel déplacé,
    refus —, une proposition identique gardant sa carte ; sur un arrosage
    validé, le moteur suggère « Réduire » ou « Annuler » au seuil de la dose
    minimale R4, jamais appliqué seul ; un arrosage non démarré 30 minutes
    après son heure est « en retard » (réglage R14), son eau comptée jusqu'à
    la fin du créneau ; deux notifications seulement, le retard et la
    suggestion du calcul du matin ; recette réelle sur son « vas-y ». Cinq
    PR prévues, tests d'abord, parcours P12 ; la première, la lecture des
    refus, ferme le point 31. Le code commence à son tour, en Fable 5.1 ·
    Très élevé. **Code commencé le 31 octobre 2026 : PR 0, le déplacement
    de la justification hors du moteur (#208, fusionnée et déployée à
    02 h 02) ; PR 1 sur 5, la lecture des refus (#209, fusionnée et
    déployée à 02 h 17) ; PR 2 sur 5, le recalcul sur événement (#210,
    fusionnée et déployée à 02 h 34) ; PR 3 sur 5, les suggestions sur les
    arrosages validés (#211, fusionnée et déployée à 03 h 01) ; PR 3 bis,
    « Ce qui a changé » depuis le calcul précédent (#212, fusionnée et
    déployée à 03 h 20) ; PR 4a, le retard et le réglage R14 (#213, fusionnée
    et déployée à 03 h 38) ; PR 4b, les deux notifications (#214, fusionnée
    et déployée à 06 h 17) ; PR 5 sur 5, l'écran et le parcours P12 (#215,
    fusionnée et déployée à 06 h 39) ; recette réelle faite le jour même sur
    la ferme, conforme, point 31 prouvé, quatre corrections faites le jour
    même sur le mot du porteur (#220, fusionnée sur son mot et déployée à
    12 h 14, vérifiée sur la ferme) ; 3.7 ✅ close par le porteur le
    31 octobre 2026, point 31 fermé.**
18. **5 quater** — besoin en eau par culture et par stade, demandée par
    le porteur le 30 octobre 2026 ; contrat écrit le jour même
    (`docs/crop-water-need-contract.md`, D-045), **relu et tranché par lui le
    31 octobre 2026 (D-054)** : dates de stade, délais de levée, calendriers
    des pluriannuelles, correspondance des espèces, facteurs et options ;
    mode automatique non retenu ; PR 0 des données de départ faite ; **code
    du domaine commencé le 5 novembre 2026 sur son « vas-y »**, en Opus 5.5 ·
    Max (Fable 5.1 · Max avant D-055) : PR 1, le domaine (#235, fusionnée et
    déployée le 6 novembre 2026) ; deux règles du contrat tranchées par lui en
    codant (D-057) ; PR 2, la persistance, codée le 6 novembre 2026 en Opus
    5.5 · Élevé (#236, migration 0023), fusionnée et déployée le jour même ;
    **l'écran commencé le 6 novembre 2026 sur son « vas-y »**, en Opus 5.5 ·
    Élevé, en cinq PR (3a, la page des coefficients et la correspondance des
    espèces, #237, fusionnée et déployée ; 3b, la fiche de la planche et
    l'adoption, #239, fusionnée et déployée ; 3c, les surcharges de Kc et
    les réglages, #241, fusionnée et déployée ; 3d, l'ETM enregistrée chaque
    jour et l'avertissement de l'aspersion, #242, fusionnée et déployée ; 3e,
    les durées propres à la ferme et la fiche de la série, #243, fusionnée
    et déployée), puis la recette réelle, faite le 6 novembre 2026
    (`docs/recette-5-quater.md`), jugement au porteur ; la correspondance des 78 espèces de la ferme
    saisie le 6 novembre 2026 sur son « vas-y ». Placée après la 5 bis et avant la 3.8 sur la recommandation de
    l'assistant, acceptée par le porteur le jour même : elle demande au
    porteur de valider les durées de stade de dix-sept cultures et la
    correspondance des espèces avant tout code, et la 3.8 rangera ensuite ses
    écrans avec les autres. Elle ne dépend pas de la 5 bis : l'ET0 prévue est
    déjà synchronisée. Passée en 18 le 30 octobre 2026 au soir, devant la
    5 ter et la 5 bis, sur le choix du porteur : la jauge de la 5 ter
    consomme désormais son ETM (D-047).
19. **5 ter** — réserve du sol (RFU), demandée par le porteur le 27 octobre
    2026 ; contrat écrit le jour même (`docs/soil-reserve-contract.md`,
    D-041) ; RFU en mm par mètre de sol
    (D-046, 30 octobre 2026), 62 mm/m pour la ferme, confirmée par le
    laboratoire (point ouvert 42 fermé). Placée après la 3.7, qu'elle
    n'alourdit pas, avant la 5 bis, parce qu'elle pèse davantage dans la
    décision d'arroser, et avant la 3.8, qui rangera son écran avec les
    autres ; place recommandée par l'assistant et acceptée par le porteur le
    27 octobre 2026. Révisée le 30 octobre 2026 sur le complément « jauge
    RFU » du porteur (D-047) : la jauge consomme l'ETM de la 5 quater, la RFU
    du sol se corrige des cailloux, 51 mm/m pour la ferme, un seuil de
    déclenchement par culture s'affiche, sans toucher aux priorités. Passée
    en 19, après la 5 quater, sur le choix du porteur le même soir.
    **Contrat relu et validé par le porteur le 31 octobre 2026 (D-053)** :
    seuils sur une part de référence de 2/3, profondeurs et parts p de toutes
    les cultures de référence, jauge continue sur une planche sans culture
    (modèle de sol nu de la FAO-56, états de surface), curseur de parcelle
    limité au plein champ. Rien de codé : le domaine se code après celui de
    la 5 quater, dont la relecture reste à faire. **Profondeurs révisées le
    3 novembre 2026 (D-056)** : une profondeur par stade au lieu de la moitié
    au premier stade, melon et asperge plafonnés à 0,60 m, plafond de sol
    facultatif par parcelle.
    **Seuil d'arrosage réglable ajouté le 6 novembre 2026 (D-059).** **Code
    commencé le 6 novembre 2026 sur le mandat du porteur** de réaliser seul
    les quatre chantiers suivants de l'ordre (5 ter, pastille « eau en
    trop », 5 quinquies, refonte ergonomique), en choisissant l'option
    recommandée à chaque question et en la consignant (D-060) : PR 1, le
    domaine (`lib/domain/soil-reserve/`), en une seule PR au lieu de deux,
    les quarante et un scénarios du contrat en tests ; PR 2, la persistance
    (migration 0025, `db/soil-reserve/`, jeu commun de 31 profils
    racinaires) ; PR 3, l'écran, en quatre : 3a, les réglages du sol
    (parcours P18), 3b, le bloc « Réserve du sol » par jardin (parcours
    P19), 3c, les profils racinaires dans la page « Coefficients
    culturaux » (parcours P20), 3d, l'état du jour enregistré et la dose au-delà de ce que
    le sol retient ; puis la pastille « eau arrosée en trop », petite PR
    sur le même mandat ; toutes fusionnées et déployées (#245 à #251) ;
    puis la recette réelle sur la ferme, faite le 6 novembre 2026
    (`docs/recette-5-ter.md`), un défaut corrigé le soir même, jugement au
    porteur.
20. **5 bis** — alertes météo paramétrables ✅, demandée par le porteur le 9
    octobre 2026 ; place proposée après la 3.7 et avant la 3.8 : elle ne
    dépend pas du planning, et la réorganisation 3.8 rangera son écran avec
    les autres ; place confirmée par le porteur le 9 octobre 2026. Contrat
    écrit le 30 octobre 2026 (`docs/weather-alerts-contract.md`, D-050) et
    validé par le porteur le jour même ; **code commencé le 31 octobre 2026
    sur son « vas-y »**, en trois PR : PR 1, le domaine (#224), fusionnée
    et déployée ; PR 2, la persistance et l'envoi, faite en deux (2a, la
    route d'envoi immédiat du Worker, #225 ; 2b, l'enregistrement et
    l'envoi, #226, migration 0022 ; fusionnées et déployées) ; PR 3,
    l'encart « Alertes météo » et le parcours P13 (#227), fusionnée et
    déployée ; **recette réelle sur la ferme validée par le porteur le
    6 novembre 2026** : 5 bis close. Avancée devant le domaine de la
    5 quater, que le porteur a reporté à la semaine du 2 novembre 2026.
21. **5 quinquies** — alertes météo par culture : gel selon la culture,
    arrêt d'arrosage avant récolte et aspersions à reconsidérer. Idées A1 et
    A2 de la comparaison avec Tlaloc, placées par le porteur le 6 novembre
    2026 après la 5 ter ; aspersions à reconsidérer ajoutées à ce chantier le
    même jour, sans la partie mildiou du soir. **Contrat écrit et relu par le
    porteur le 6 novembre 2026** (`docs/weather-crop-alerts-contract.md`,
    D-058). Code en trois PR (domaine, persistance et envoi, écran), puis
    recette réelle sur son « vas-y ». Opus 5.5 · Élevé (contrat écrit en
    Sonnet 5.5 · Moyen). **Code commencé le 6 novembre 2026 sur le mandat
    du porteur (D-060)** : PR 1, le domaine (`lib/domain/crop-alerts/`),
    huit précisions consignées dans le contrat ; PR 2, la persistance et
    l'envoi (migration 0026, `db/crop-alerts/`), huit précisions ; PR 3,
    l'encart « Alertes cultures » (parcours P21), huit précisions ; toutes
    fusionnées et déployées (#252 à #254) ; puis la recette réelle sur la
    ferme, commencée le 6 novembre 2026 : un défaut d'envoi trouvé et
    corrigé le soir même ; l'alerte reçue sur son téléphone, mais seulement
    à son réveil, et le toucher n'ouvrant rien, deux défauts corrigés le
    soir même ; recette faite le 7 novembre 2026
    (`docs/recette-5-quinquies.md`), les trois défauts constatés corrigés,
    jugement au porteur.
22. **Refonte ergonomique** — application de la charte du module validée par
    le porteur le 6 novembre 2026 (`docs/charte-module.md`) ; chantier
    d'habillage séparé, CSS seul. Polices sous licence SIL OFL 1.1, hébergées
    avec leur `OFL.txt`. **Code commencé le 6 novembre 2026 sur le mandat du
    porteur (D-060)**, en trois temps : R1, les jetons, les polices, le fond,
    les blocs et les rayons (neuf précisions consignées dans la charte ;
    #257, fusionnée et déployée le 7 novembre 2026) ;
    R2, les boutons, les onglets, les tableaux et les tuiles (cinq
    précisions ; #263, fusionnée et déployée le 7 novembre 2026) ; R3, les couleurs d'état, le bleu eau et les icônes (cinq
    précisions ; #264, fusionnée et déployée le 7 novembre 2026). La
    navigation de la charte revient à la 3.8. Un défaut de R3, l'icône de la
    page demandée en vain (404), trouvé au contrôle de départ de la 3.8 et
    corrigé le 7 novembre 2026. Relecture visuelle du porteur le 7 novembre
    2026 : trop proche d'avant ; **deuxième passe, R4, sur une maquette
    validée par lui le jour même (D-068), codée juste après la 3.8 et avant
    la 3.8 bis**, CSS et habillage seulement, Opus 5.5 · Élevé ; codée le
    7 novembre 2026 au soir, après le déploiement de la PR 7 de la 3.8 ;
    relecture du porteur à venir.
23. **3.8** — ✅ réorganisation globale de l'interface. **Ne commence qu'après un
    avertissement explicite au porteur, la 3.5 et la 3.7 terminées** : il veut
    la vérifier lui-même de fond en comble (consigne du 9 octobre 2026). Elle
    reçoit l'**aide contextuelle** (idée Tlaloc, placement validé le 6 novembre
    2026) et, **depuis le 7 novembre 2026, les fonctionnalités à la carte** :
    plus de mode simple ou complet, un seul mode où chaque ferme coche ce
    qu'elle affiche et fait tourner (D-067, `docs/feature-selection-contract.md`).
    Commencée le 7 novembre 2026 sur son « vas-y » ; contrat écrit le jour même.
    ✅ **Close par le porteur le 8 novembre 2026** après sa vérification en
    ligne et un premier lot de retours (#278), « quitte à ce que je fasse des
    modifications ultérieurement ».
23 bis. **3.8 bis, calculateur d'irrigation** — assistant de saisie des
    réglages de matériel (goutte-à-goutte par planche ou par vanne, aspersion
    en moyenne ou en cône, pression facultative, quatre exemples sourcés), sans
    base de produits ; contrat écrit et validé le 6 novembre 2026
    (`docs/irrigation-calculator-contract.md`, D-061). Après la 3.8 et la
    deuxième passe de la refonte (D-068), avant la 3.9 ; Opus 5.5 · Élevé.
    **Codée la nuit du 7 au 8 novembre 2026** en une PR (D-070), neuf
    précisions tranchées sur la recommandation ; **validée par le porteur le
    8 novembre 2026**, sans ajout.
23 ter. **3.8 ter, créneaux protégés nommés** — ✅ plages horaires nommées,
    répétées chaque semaine par jours, valables pour tout le matériel, que le
    moteur n'utilise jamais ; contrat écrit et validé le 6 novembre 2026
    (`docs/protected-slots-contract.md`, D-062). Après la 3.8 bis, juste avant
    la 3.9 ; Opus 5.5 · Max. **Code commencé la nuit du 7 au 8 novembre
    2026** sur le mandat du porteur, en cinq PR (D-071) : PR 1, le module de
    domaine (#282) ; PR 2, le placement (#283) ; PR 3, la persistance
    (#284) ; PR 4, les arrosages validés et le réel (#285) ; le correctif
    du journal des créneaux (#286) ; PR 5, l'écran et le geste manuel (#287).
    Code terminé ; relu en ligne par le porteur le 8 novembre 2026 ;
    **close par lui le 13 novembre 2026 à 21 h 48**.
23 quater. **3.8 quater, audit ergonomique** — ✅ les quatorze propositions de
    l'audit du 7 novembre 2026, **retenues et voulues par le porteur le jour
    même** (D-069, bloc 3.8 quater) : titres de pages et page 404, tri des
    listes de planches, doublons de la saison et de la météo, historique des
    arrosages réalisés (lot 1) ; téléphone, page « Aujourd'hui » avec la
    zone « Fiabilité du calcul » (lot 2) ; planning, arrosages, vocabulaire,
    alertes météo, espèces, réserve du sol, accessibilité (lot 3). Après la
    3.8 ter, juste avant la 3.9, parce que la 3.9 fait la recette finale sur
    le code terminé. Opus 5.5, effort par lot. **Lot 1 codé la nuit du 7 au
    8 novembre 2026** sur le mandat du porteur (D-072, parcours P27, #288
    en ligne) ; **relu et validé par le porteur le 8 novembre 2026**. **Contrat du lot 2
    écrit le 8 novembre 2026** (`docs/audit-ergonomie-lot2-contract.md`,
    D-073, #289 en ligne) ; son code en trois PR (Opus 5.5 · Très élevé) :
    **PR 1, le téléphone, codée le 8 novembre 2026** (P28, #290 en
    ligne) ; **PR 2, le domaine « Fiabilité » et « Aujourd'hui », codée le
    8 novembre 2026** (F23 à F30, #291 en ligne) ; **PR 3, les
    écrans, codée le 8 novembre 2026** (P29, F31 à F42). Retours du
    porteur du 8 novembre 2026 en deux petites PR (#295, #296). Puis
    **« Aujourd'hui » en tableau de bord** (D-074,
    `docs/aujourdhui-tableau-de-bord-contract.md`, Opus 5.5 · Très élevé,
    choix du porteur) : la maquette validée par lui le 8 novembre 2026, en
    trois PR, le contrat et le domaine (#297, en ligne), les écrans (#298,
    en ligne, P30), « Tout est fait » (#299, en ligne), puis la légende de
    la frise corrigée après le retour du porteur (T19). **Lot 3** : contrat
    court validé par le porteur le 8 novembre 2026
    (`docs/audit-ergonomie-lot3-contract.md`, D-076), trois PR (Opus 5.5 ·
    Très élevé) ; **PR 1, le planning et les arrosages, codée le 8 novembre
    2026** (P31a, F52 à F61, #301 en ligne) ; **PR 2, les gestes par ligne
    (points 12, 13, 10), les mots simples et l'accessibilité (points 8,
    14), réunies et codées le 8 novembre 2026** (P31b, P31c, F62 à F71,
    #303 de l'archive, en ligne) ; lot 3 validé par le porteur le 8 novembre
    2026 à 19 h 20 ; **close par lui le 13 novembre 2026 à 21 h 48**.
24. **3.9** — ✅ scénarios, tests de pénurie, recette et publication de la
    tranche 3. Contrat écrit le 30 octobre 2026 (`docs/shortage-contract.md`,
    D-052) et validé par le porteur le jour même ; le code, en sept lots,
    vient après la 3.8, les **créneaux protégés nommés** (3.8 ter, ci-dessus)
    et l'**audit ergonomique** (3.8 quater). **Code commencé le 8 novembre
    2026 au soir**, sur le dépôt public : lot 2, une PR `fix/` par règle
    tranchée, une à la fois ; **correction 1 sur 4 en ligne** (#11),
    l'arbitrage validé en parts réservées (D-077) ; **correction 2 en
    ligne** (#12), le budget net du manque sous le minimum, la part visée et
    la part placée (D-079) ; **correction 3 en ligne** (#13), le report sans
    bascule (D-080) ; **correction 4 en ligne** (#14), la part du dernier
    jour (D-081). Après
    les quatre corrections, l'**écran d'arbitrage présenté comme un plan
    d'assolement** (D-078) : maquette validée par le porteur le 9 novembre
    2026 à 11 h 40, **en ligne** (#17, D-083), relu en ligne et jugé
    correct par le porteur le 12 novembre 2026. **Lot 3 en ligne** (#18,
    D-084) : les scénarios de pénurie en tests du moteur, sans
    changer aucun comportement ; huit défauts relevés (points ouverts 51 à
    58), chacun corrigé dans sa PR `fix/` ; **58, 54 et 55 corrigés, en
    ligne** (#19, D-085), les limites par jour ; **57 corrigé, en
    ligne** (#20, D-086), l'eau déjà validée comptée dans les parts ;
    **56 corrigé, en ligne** (#21, D-087), le manque partagé entre
    l'eau et le placement ; **52 et 53 corrigés, en ligne** (#22,
    D-088), l'origine indisponible hors de tout partage ; **51 corrigé, en
    ligne** (#23, D-089), le manque d'eau non chiffré sur une eau
    inconnue ; **59 corrigé, en ligne** (#24, D-090), relevé en
    chemin, le pli des changements sur une eau inconnue ; **62 corrigé, en
    ligne** (#25, D-094), relevé par les parcours du lot 4 et corrigé
    avant lui, une pompe et un matériel archivés au téléphone et au
    contraste. **Lot 4 écrit, en ligne** (#26, D-091) : le parcours P32
    « Planifier en pénurie », les tests du moteur de S21 et le protocole
    vide de la recette finale ; deux défauts relevés (points ouverts 60 et
    61), chacun corrigé à part ; **61 corrigé, en ligne** (#27, D-092),
    le motif de la dose en pénurie ; **60 corrigé, en
    ligne** (#28, D-093), la fiche d'une pompe qui voit une réserve créée
    sans recharger.
    **Lot 5 fait, en ligne** (#29, D-095) : la revue de sécurité, aucun
    défaut ; trois tests d'isolation à deux fermes et une garde du compte
    de démonstration écrits ; reste la configuration Access, lue avec le
    porteur. **63 corrigé, en ligne** (#30, D-097), relevé le 12 novembre
    2026 en comparant les deux moteurs et corrigé avant la recette : la
    surface mouillée inconnue hors de tout partage ; un voisin relevé en
    chemin, le point ouvert 64, **corrigé, en ligne** (#31, D-098) : le
    manque d'une planche au volume inconnu n'est plus compté zéro dans les
    totaux. **Invariants étendus, en ligne** (#32, D-099), pendant la
    recette finale :
    les deux cents semaines tirées au hasard couvrent les refus,
    l'arbitrage et deux chaînes, aucun défaut. **Lot 6, la recette
    finale, fait le 13 novembre 2026** sur `ac14f6b` : la lecture
    conforme, la pénurie fabriquée sur la ferme jouée puis défaite, le
    contournement Access de la route interne retiré (D-100), Vinext
    risque levé (D-101), deux points ouverts non bloquants (65 et 66) ;
    la séance au téléphone, jouée par l'assistant à sa demande. **Lot 7,
    la PR de clôture : close le 13 novembre 2026 à 19 h 28 sur le mot du
    porteur**, la Tranche 3 avec elle, les points ouverts 49 à 64 fermés ;
    le tag `v0.2.0` posé sur son commit de fusion (`70477a4`), le
    13 novembre 2026 à 20 h 58.
24 quinquies. **Finitions, graphique des réserves du sol et vue satellite** —
    trois chantiers de code inscrits le 13 novembre 2026 (D-107, section
    5 sexies), **après le tag v0.2.0 de la 3.9**, un seul chantier de code
    à la fois, une PR chacun, dans l'ordre : (a) **style « un peu plus
    joli »**, cinq touches validées sur maquette, habillage seulement, le
    patch R5 de l'archive refait sur le dépôt public (Opus 5.5 · Élevé) ;
    (b) **graphique des réserves du sol**, variante B, un affichage sans
    calcul nouveau (Opus 5.5 · Élevé) ; (c) **vue satellite**, MapLibre et
    orthophotos IGN, avec la lecture des contours d'OTF rangés dans le cache
    de l'instantané, sans migration SQL (contrat D-110) (Opus 5.5 · Très élevé). La démo guidée (D1 à D4) est déjà en
    ligne ; l'**audit ergonomique final**
    de toutes les pages (captures en Sonnet 5.5 · Moyen, analyse en Opus
    5.5) vient après ces trois chantiers. **(a) refait sur le dépôt public
    la nuit du 13 au 14 novembre 2026** sur le mandat d'autonomie du
    porteur (D-108), **en ligne** (#39, le 14 novembre 2026 à 3 h 27),
    relecture visuelle du porteur à venir ; les correctifs du test de nuit
    de la démonstration et du parcours V8 (points ouverts 67 et 68) en
    ligne avant (b) (#40, #41). **(b) codé la même nuit** (D-109,
    précisions F194 à F200), une barre par jardin, les planches en points,
    aucun calcul nouveau, parcours P33 ; relecture du porteur après
    déploiement. **(c) : contrat en ligne** (#43, D-110) **et validé par le
    porteur le 14 novembre 2026** ; **PR 1, le domaine, en ligne** (#44,
    D-111, précisions F214 à F223), sans interface ; conditions A (forme
    de `coordinates` sur « Ferme v2 ») et B (une vraie tuile IGN) levées
    le jour même dans le Chrome du porteur ; **PR 2, l'onglet et le
    parcours P34, en ligne** (#47, D-113, précisions F224 à F231, le 14
    novembre 2026 à 19 h 34) ; ses premières remarques corrigées le soir
    même (#49, D-115) ; **relue et validée par le porteur le 14 novembre
    2026 à 21 h 11 : close** ; puis le script des cas de test du moteur
    commun (24 sexies), puis l'audit ergonomique final.
    (Numérotée 24 quater à son inscription,
    en double avec la fusion des deux moteurs ; renumérotée le
    14 novembre 2026.)

24 sexies. **Fusion des moteurs, étape 1 : le script des cas de test** —
    inscrit le 14 novembre 2026 sur le mot du porteur (D-114, section 6
    quater). Un petit programme qui fait tourner **le code OTF actuel** de
    la jauge sur les dix cas O01 à O10 du dépôt commun (valeurs calculées à
    la main, jamais exécutées) et sur les cas limites du contrat de fusion,
    et compare les résultats aux valeurs écrites. Il mesure : il ne modifie
    ni le module ni un seul de ses tests. Un seul chantier de code à la
    fois : **après la vue satellite (24 quinquies, S3, en ligne), avant
    l'audit ergonomique final**, en Opus 5.5 · Élevé. **Script écrit et
    lancé le 14 novembre 2026 au soir** (D-116) : 17 cas conformes, un
    écart (O07), deux valeurs non jouées ; la correction du contrat commun
    attend l'accord du porteur, rien n'est envoyé à Nicolas. Ensuite
    l'audit ergonomique final (24 septies).

24 septies. **Audit ergonomique final** — inscrit le 14 novembre 2026
    sur le mot du porteur (« oui », 21 h 52), à la place que lui donnait
    D-107 : après les finitions (24 quinquies, S1 à S3) et le script des
    cas de test (24 sexies). Toutes les pages du module, sur plusieurs
    fermes (les pages naissent des cases cochées), à l'ordinateur et au
    téléphone ; il reprend les remarques de la recette 3.9 et de la recette
    de la démonstration. Il rend un rapport classé : le porteur retient ce
    qu'il veut corriger, puis chaque correction a sa PR. Les captures se
    font en **Sonnet 5.5 · Moyen**, l'analyse en **Opus 5.5 · Élevé**.
    **Captures lancées le soir même** (232 prises) ; **analyse rendue la
    nuit du 14 novembre 2026** (`audit-ergonomie-final-2026-11-14.md`, sans
    code ni PR) : six lots de correction, inscrits ci-dessous. **Les six
    choix du rapport confirmés par le porteur le 15 novembre 2026**
    (D-137) ; la séance de lecture sur la ferme réelle (choix n° 6) a son
    accord, chaque séance ouverte avec lui.

24 octies. **Audit ergonomique final, lot C · Gestes sûrs** — inscrit le
    14 novembre 2026 (D-117). Contenu : R6 (« Retirer la mesure » en style
    secondaire, « Valider les 3 propositions du jour » écarté de « Replier
    le jour », « Valider » seul en grand sur chaque proposition), A3
    (boutons pâles, contraste mesuré 2,4 pour 1) et J10 (le bouton « i »
    qui recouvre le texte, cause à établir). Place : petit, sans risque,
    et la demande la plus constante du porteur : l'empêcher de faire une
    erreur ; **premier lot**, premier à coder. Un contrat avant le code,
    une PR par point, un seul chantier de code à la fois, **Opus 5.5 ·
    Élevé** (affichage sans calcul nouveau, comme le style et le
    graphique). **Commencé le 14 novembre 2026 au soir** (D-119) : contrat
    court `docs/audit-ergonomie-final-lot-c-contract.md`, causes établies
    dans le code ; R6 en ligne (PR 1 sur 3, #53), A3 en ligne (PR 2 sur 3,
    #54), J10 en ligne (PR 3 sur 3, #55, D-121) ; reste la recette.

24 nonies. **Audit ergonomique final, lot A · Le matin, l'essentiel** —
    inscrit le 14 novembre 2026 (D-117). Contenu : R1 (« Aujourd'hui »
    annonce les arrosages de demain à valider et le manque d'eau de la
    semaine, **change le contrat de la page validé le 8 novembre 2026**,
    choix n° 2), R2 (un seul objectif d'une page à l'autre, **cause à
    établir dans le code d'abord**), J14 (gel annoncé sans alerte posée)
    et J13. Place : la question n° 1 de l'audit ; le choix n° 2 est
    **confirmé par le porteur le 15 novembre 2026** (D-137) ; si la cause
    de R2 est dans le calcul de l'objectif, le coordinateur est prévenu
    avant de coder. Un contrat avant le code, une PR par point, un seul
    chantier de code à la fois, **Opus 5.5 · Élevé** (affichage sans
    calcul nouveau, comme le style et le graphique). **Commencé le
    15 novembre 2026 l'après-midi** (D-138) : contrat court
    `docs/audit-ergonomie-final-lot-a-contract.md`, quatre PR (R1, R2,
    J14, J13) ; R1 en ligne (PR 1 sur 4, #71) : « Aujourd'hui » annonce
    les arrosages de demain à valider et l'eau qui manque, avec la phrase
    et le bouton « Répartir l'eau » du planning ; R2 en ligne (PR 2 sur
    4, #72, D-139) : la cause est dans l'affichage, pas dans le calcul de
    l'objectif ; un objectif partiel se chiffre sur ses planches, « Objectif
    adopté » partout, « Non calculable » dit pourquoi ; J14 en ligne (PR 3
    sur 4, #73, D-140) : un gel annoncé sans alerte de gel posée se dit, avec le
    lien vers le modèle de gel ; J13 en ligne (PR 4 sur 4, #74, D-141) : un seul
    titre, la pastille du menu nommée, « Plus » marqué comme la page
    ouverte, pas de grand vide à côté du gel. Le lot est codé et en ligne
    en entier ; reste sa recette.

24 decies. **Audit ergonomique final, lot B · Pénurie lisible** — inscrit
    le 14 novembre 2026 (D-117). Contenu : R3 (une phrase d'action, le
    détail du calcul dans un repli, quatre tuiles), R4 (un bouton «
    Répartir l'eau » depuis « Aujourd'hui » et le planning, l'écran de
    répartition en tête de « Ressources »), R5 (le nom de la culture sur
    la frise à toutes les largeurs), J7 (« Manque d'eau » compté seul en
    rouge) puis les remarques 2, 4 et 5 de la recette 3.9, rejouées sur un
    jeu de parcours qui les reproduit. Place : le cas où le module sert le
    plus est celui qui se lit le moins bien ; affichage seul, aucun calcul
    de pénurie ne change. Un contrat avant le code, une PR par point, un
    seul chantier de code à la fois, **Opus 5.5 · Élevé** (affichage sans
    calcul nouveau, comme le style et le graphique). **Commencé le
    15 novembre 2026, la nuit** (D-122) : contrat court
    `docs/audit-ergonomie-final-lot-b-contract.md`, causes établies dans le
    code, sept PR (R3, R4, R5, J7, remarques 2, 4 et 5) ; le bouton
    « Répartir l'eau » sur « Aujourd'hui » attend le lot A ; R3 en ligne
    (PR 1 sur 7, #56), R4 en ligne (PR 2 sur 7, #57) ; un correctif à part
    en ligne (#58, D-129) ; R5 en ligne (PR 3 sur 7, #59) ; J7 en ligne
    (PR 4 sur 7, #60) ; remarque 2 en ligne (PR 5 sur 7, #61) ; remarque 4
    en ligne (PR 6 sur 7, #62) ; remarque 5 en ligne (PR 7 sur 7, #63) : le
    lot est codé et en ligne en entier ; reste sa recette.

24 undecies. **Audit ergonomique final, lot F · Démonstration** — inscrit
    le 14 novembre 2026 (D-117). Contenu : J1 (la barre de la
    démonstration en une ligne au téléphone), J16 (seulement les moments
    qui ont un sens pour chaque ferme), le jeu de données (un objectif «
    ferme entière », une alerte de gel déjà posée sur la ferme « matériel
    et alertes », choix n° 4) et J9 côté démonstration (un seul nom pour
    la ferme). Place : avant de montrer la démonstration à d'autres fermes
    (Tranche 4). Un contrat avant le code, une PR par point, un seul
    chantier de code à la fois, **Opus 5.5 · Élevé** (affichage sans
    calcul nouveau, comme le style et le graphique). **Commencé le 15
    novembre 2026 au soir** (D-143), sur le « vas-y » exprès du porteur
    (D-137) : contrat court
    `docs/audit-ergonomie-final-lot-f-contract.md`, trois PR, une à la
    fois ; J1 en ligne (PR 1 sur 3, #76, D-143) : au téléphone, une ligne
    de 44 px et « Changer » qui ouvre le reste ; J9 et J16 en ligne (PR 2
    sur 3, #77, D-144) : un seul nom pour la ferme, des moments qui ont un
    sens pour chaque profil ; jeu de données codé (PR 3 sur 3, D-145) : le
    gel posé d'avance, aucun objectif « ferme entière » inventé (choix du
    porteur). Le lot est codé en entier ; reste sa recette.

24 duodecies. **Audit ergonomique final, lot E · Mots et chiffres** —
    inscrit le 14 novembre 2026 (D-117). Contenu : J8 (m³ à deux
    décimales, litres sous 1 m³, mm à une décimale), J9 (mêmes mots d'une
    page à l'autre), J11 (le bandeau « non cochée » dit laquelle et où la
    cocher), J12, J15 (vue satellite, repli), A1 (lien « Aller au contenu
    » sur les deux pages qui l'ont perdu) et A2 (cibles de moins de 44
    px). Place : beaucoup de petites PR rapides ; l'arrondi n'est qu'un
    affichage, jamais le calcul. Un contrat avant le code, une PR par
    point, un seul chantier de code à la fois, **Opus 5.5 · Élevé**
    (affichage sans calcul nouveau, comme le style et le graphique).
    **Commencé le 15 novembre 2026 au matin** (D-130) : contrat court
    `docs/audit-ergonomie-final-lot-e-contract.md` (F257 à F273), sept PR
    dans l'ordre A1, J8, J9, J11, J12, J15, A2 ; A1 en ligne (#64), J8 en
    ligne (#65), J9 en ligne (#66), J11 en ligne (#67), J12 en ligne (#68),
    J15 en ligne (#69), A2 codé (PR 7 sur 7, D-136) : lot codé en entier,
    reste la recette.

24 terdecies. **Audit ergonomique final, lot D · Pages allégées** —
    inscrit le 14 novembre 2026 (D-117). Contenu : J2 (un pli « Réglages
    de cette page », fermé, en bas, **touche des pages déjà validées**,
    choix n° 3), J3, J4 (« Réserve du sol » : **la cause et le bon premier
    geste, « Observer » ou « Renseigner la réserve de la parcelle », sont
    à établir dans le code d'abord**), J5 et J6 (codes R2 à R14 retirés
    des libellés visibles). Place : le plus gros lot ; le choix n° 3 est
    **confirmé par le porteur le 15 novembre 2026** (D-137), et J4 touche
    la réserve du sol (D-041, D-047) : le coordinateur est prévenu avant tout
    contrat. Un contrat avant le code, une PR par point, un seul chantier
    de code à la fois, **Opus 5.5 · Élevé** (affichage sans calcul
    nouveau, comme le style et le graphique). **Commencé le 15 novembre
    2026 au soir** (D-146), sur l'accord du porteur (D-137) : contrat court
    `docs/audit-ergonomie-final-lot-d-contract.md`, sept PR, une à la
    fois : J6, J3, J5, J2, J4 (« RFU d'abord »), M1 (les cases de planche
    de « Matériel » à 44 px) et N1 (« Non calculable » dit pourquoi sur
    « Ressources »), ces deux derniers ajoutés par le porteur le
    15 novembre 2026 ; J6 codé (PR 1 sur 7, D-146) : les réglages du
    planning en mots simples ; J3 codé (PR 2 sur 7, D-147) : au téléphone,
    un jour en une ligne sur « Objectifs et besoins » ; J5 codé (PR 3 sur
    7, D-148) : vos cultures d'abord sur « Besoin par culture » ; J2 codé
    (PR 4 sur 7, D-149) : un pli « Réglages de cette page », fermé, en bas
    de quatre pages ; J4 codé (PR 5 sur 7, D-150) : sans réserve utile
    (RFU), « Renseigner la réserve de la parcelle » au lieu d'« Observer » ;
    M1 codé (PR 6 sur 7, D-151) : les cases de planche de « Matériel » à
    44 px au téléphone ; N1 codé (PR 7 sur 7, D-152) : chaque « Non
    calculable » de la faisabilité dit pourquoi. Reste la recette du
    porteur.

24 quaterdecies. **Correctif · La mise à jour automatique de la météo** —
    demandé par le coordinateur le 19 novembre 2026, avant le lot G
    (D-164) : sur la ferme réelle, la réanalyse d'Open-Meteo échoue chaque
    matin depuis le 14 novembre 2026, sans réponse ni statut, et la date de
    la dernière réussite reste affichée en vert. Trois PR, une à la fois,
    **Opus 5.5 · Élevé** : l'appel réseau des adaptateurs météo et la
    vraie erreur journalisée (PR 1, **en ligne le 19 novembre 2026 à
    12 h 41**, #97) ; une alerte quand la mise à
    jour automatique a plus de 36 heures (PR 2, **en ligne le 19 novembre
    2026 à 13 h 26**, #98, D-165) ; plus de seconde exécution
    chaque matin (PR 3, codée, D-166). Ensuite le lot G. **La météo du
    lundi dans « Aujourd'hui », le week-end, corrigée le 28 novembre
    2026** (D-357, point ouvert 70), Opus 5.5 · Élevé : **en ligne le
    28 novembre 2026 à 6 h 17** (#262).

24 quindecies à 24 undevicies. **Audit ergonomique du 19 novembre 2026,
    lots G à K** — rapport `audit-ergonomie-2026-11-19.md` (sans code),
    **lots retenus par le porteur le 19 novembre 2026 à 11 h 39**, dans
    l'ordre : **G** « Le module vous répond » (24 quindecies), **H**
    « Aujourd'hui dit vrai » (24 sexdecies), **I** « Pénurie et
    démonstration » (24 septendecies), **J** « Pages courtes au téléphone »
    (24 duodevicies), **K** « Finitions de charte » (24 undevicies). Chaque
    lot : un contrat court avant le code, une PR par point, un seul
    chantier de code à la fois, **Opus 5.5 · Élevé** comme les six lots du
    14 novembre (affichage et gestes, aucun calcul nouveau). Le lot G
    change une ligne de la charte (l'initiale ne déconnecte plus d'un
    appui) et le lot H le contrat d'« Aujourd'hui » du 8 novembre :
    validés par le choix du porteur. La 4.3 reprend la main dès l'accès
    d'OTF. Détail en section 6 sexies. **Lot G commencé le 19 novembre
    2026** : contrat court écrit, PR 1 (le message à côté du bouton,
    D-167, en ligne, #100), PR 2 (la dose du jour, D-169, en ligne, #103), PR 3 (« Refuser » confirmé,
    D-170, en ligne, #104), PR 4 (une seule fenêtre de confirmation, D-171, en ligne, #105) et PR 5
    (le menu du compte, D-172, en ligne, #106) : lot G en ligne en entier. **Lot H commencé le 19 novembre
    2026** : contrat court écrit (F429 à F444, parcours P38), PR 1 (la
    pluie dit d'où elle vient, D-173, en ligne, #107), PR 2 (les jardins qui comptent
    d'abord, D-174, en ligne, #108), PR 3 (en cours et reliquat, D-175, en ligne, #109), PR 4 (l'ordre
    naturel partout, D-176, en ligne, #110) et PR 5 (les petits défauts de lecture,
    D-177, en ligne, #113) : lot H en ligne en entier.
    **Lot I commencé le 19 novembre 2026** : contrat court écrit (F445 et
    suivantes, parcours P39), causes des n° 5, 10 et 11 établies dans le
    code ; PR 1 (le manque dit d'où il vient, D-178, en ligne, #114), PR 2 (la
    démonstration à son jour, D-179, en ligne, #115), PR 3 (la démonstration se prépare
    jusqu'au bout, D-180, en ligne, #116), PR 4 (le bandeau sur tablette, D-181, en ligne, #117) et PR 5
    (petits défauts de la démonstration, D-182, en ligne, #118) : lot I en
    ligne en entier. **Lot J commencé le 19 novembre 2026** : contrat court écrit
    (F456 et suivantes, parcours P40), budgets de hauteur par page au
    téléphone ; PR 1 (un seul titre, D-183, en ligne, #119), PR 2 (le pli de « Besoin par
    culture », D-184, en ligne, #120), PR 3 (les jardins pareils en une barre, D-185, en ligne, #122),
    PR 4 (les espèces pliées, D-186, en ligne, #123), PR 5 (« Objectifs et besoins »
    court, D-187, en ligne, #124), PR 6 (« Matériel » en trois onglets, D-188, en ligne, #125) et PR 7
    (le premier geste plus haut, D-189, en ligne, #128) : lot J en ligne
    en entier. **Lot K commencé le
    19 novembre 2026** : contrat court écrit (F463 et suivantes, parcours
    P41), sept PR ; PR 1 (planning, le rouge pour le manque d'eau seul,
    D-190, en ligne, #130), PR 2 (vue satellite, des numéros, D-191, en ligne, #136), PR 3 (un bouton
    plein, un seul pli, plus de geste muet, D-192, en ligne, #139), PR 4 (mots et
    formats, D-193, en ligne, #142), PR 5 (l'échelle des tailles, D-194, en ligne, #144), PR 6 (rayons et
    couleurs, D-195, en ligne, #148) et PR 7 (grand écran, tablette et 320 px, D-196) codées :
    lot K codé en entier.

25. **Tranche 4** — à cadrer avec le développeur d'Ouvre ta ferme après
    la 3.9. Elle s'ouvre par la **démo guidée avec saisons** (sous-tranche
    4.0, contrat `docs/demo-guided-contract.md` **validé par le porteur le
    8 novembre 2026**, D-096), qui réutilise le comportement du moteur
    prouvé par les jeux de la 3.9 (Opus 5.5 · Élevé). Quatre PR de code,
    D1 à D4, **après la 3.9**, un seul chantier de code à la fois : les
    garde-fous du mode démo, les trois fermes fictives et leurs saisons,
    la visite guidée, puis la remise à zéro et le déploiement séparé.
    **Contrat de la Tranche 4 validé le 15 novembre 2026** (D-142,
    `docs/tranche-4-contract.md`) : préparation, 4.8, formulaire d'OTF,
    4.1 et 4.2, 4.3, 4.4, 4.5, 4.6. **4.8 codée le 17 novembre 2026**, sur
    le « vas-y » exprès du porteur, **avant la fin de la fusion des
    moteurs**, qui attend la relecture de Nicolas (dérogation d'ordre,
    D-153) : un Worker à part pour le site public
    (`irrigation-otf-site`), trois pages, l'adresse de retour d'OTF fixée
    sur le module ; **en ligne le 17 novembre 2026 à 21 h 59** (#86) ;
    adresse de contact posée par le porteur et textes validés par lui le
    18 novembre 2026 ; **formulaire d'OTF envoyé par lui le même soir à
    20 h 13, en attente de la validation d'OTF : 4.8 close** (#90, **en
    ligne le 18 novembre 2026 à 21 h 38**). **Le
    17 novembre 2026 (D-154), toute la Tranche 4 se code sans attendre la
    fin de la fusion des moteurs** : elle touche la connexion et l'accès des
    fermes, pas le calcul, et le moteur commun se branchera dessous ; le
    porteur prépare le pilote (fermes amies, relecture juridique) en
    parallèle. Deux chantiers de code peuvent avancer ensemble s'ils
    touchent deux dépôts différents (le module et le moteur commun).
    **4.1 et 4.2 commencées ensemble le 17 novembre 2026 au soir**, en
    Opus 5.5 · Max, sur le choix du porteur (D-155) : règles écrites avant
    le code (section 5 bis du contrat), puis trois PR dans l'ordre, la clé
    d'espace dans chaque requête (PR 1, **en ligne le 18 novembre 2026 à
    0 h 35**, #87), l'identité lue chez OTF et le rattachement
    automatique (PR 2, D-156, **en ligne le 18 novembre 2026 à 10 h 41**,
    #88, sur le « vas-y » exprès du porteur), le régulateur des appels par
    ferme (PR 3, D-157, **en ligne le 18 novembre 2026 à 11 h 25**, #89).
    **Contrat de la 4.3 écrit le 18 novembre 2026** (#91, en ligne à
    22 h 21 ; D-158, section 6.3 du
    contrat, F349 à F370), en Opus 5.5 · Max, avant le code : chaque ferme
    reliée par OAuth, jetons chiffrés, un seul renouvellement à la fois,
    régulateur partagé entre les instances du serveur, une lecture qui ne
    part que si elle peut finir, budget du jour mesuré d'abord ; la voie de
    secours par clé collée attend que le reste du pilote soit prêt (choix
    du porteur, F369) ; le code attend son
    « vas-y » (cinq PR, les trois premières sans accès d'OTF), l'essai de
    bout en bout l'accès d'OTF ; **PR 1 sur 5, le compteur partagé, codée
    la nuit du 18 au 19 novembre 2026 sous le mandat de nuit du porteur**
    (D-161, F381 à F390, section 6.3 bis du contrat), **en ligne le
    19 novembre 2026 à 1 h 33** (#94) ; **PR 5, les tests de
    contrat des routes, codée la même nuit** (D-162, F391 à F396, section
    6.3 ter du contrat), avant la PR 2, **en ligne le 19 novembre 2026 à
    2 h 10** (#95) ; **PR 2, le coffre, codée la même nuit** (D-163,
    F397 à F403, section 6.3 quater du contrat), sans accès d'OTF, PR
    ouverte : elle change la politique de confidentialité et attend la
    relecture du porteur avant sa fusion (F367) ; puis les PR 3 et 4, à
    l'accès d'OTF. **4.4 : code commencé le 20 novembre 2026** sur le
    « vas-y » du porteur, en Opus 5.5 · Élevé, cinq PR une à la fois ;
    PR 1 (D-222, F581) : l'état de l'accueil (migration 0034) et l'espace
    existant marqué « accueil fait avant la 4.4 », valeurs inchangées ;
    PR 2 en trois (D-223, F582) : 2a la commune choisie par la personne,
    jamais le siège en silence, avec le bandeau « À finir » ; 2b parcelles
    et abris classés par la personne (D-224, F583, migration 0035) ; 2c la proposition par `placeLngLat`, à l'accès d'OTF ;
    PR 3 (D-225, F584, migration 0036) : le sol, la texture qui propose
    TEW et REW (FAO-56, tableau 19), jamais le limon sableux en silence ;
    la texture d'OTF (3b) à l'accès d'OTF ;
    PR 4a (D-226, F585) : les racines d'une ferme neuve partent de la FAO,
    sans le plafond de 0,60 m du porteur ;
    PR 4b (D-227, F586) : la région d'origine des cultures, et l'avertissement
    d'une ferme neuve d'une autre région ;
    PR 4c (D-228, F587) : l'étape « Rattachez vos espèces », propositions
    rattachées d'un geste ; PR 4d (D-231, F590) : le modèle des 40 liens du porteur ;
    PR 5a (D-229, F588) : « Réglages à relire », aucun planning avant la
    validation du groupe « Planning » ; borne de l'ET0 proposée au dépôt commun ;
    PR 5b (D-230, F589) : la vérification finale ; plusieurs fermes à la 4.3 ;
    ensuite la PR 4 puis la PR 5 sans l'accès d'OTF, les PR 2 et 3 testées
    sur des réponses enregistrées, essayées sur « Ferme v2 » à l'accès
    d'OTF. **Revue de l'isolation par un second fil
    faite le 18 novembre 2026** : un défaut à corriger avant la 4.6 (un
    appareil partagé reçoit les notifications de deux espaces), **corrigé
    le soir même** (D-159, un appareil, une personne ; #92, en ligne à
    22 h 52 ; preuves C1 et C2, D-160, #93, en ligne le 19 novembre 2026
    à 0 h 49), le reste
    repris au contrat de la 4.3 ; jusqu'au pilote, la règle d'Access du
    module principal n'admet que des personnes de la ferme du porteur.
    **D4 touche Cloudflare : elle attend un accord exprès du porteur**,
    distinct du « vas-y » de D1 à D3, après vérification du coût d'Access.
    Elle ne dépend ni de l'identité (4.1 à 4.3) ni de la connexion d'une
    ferme à OTF (4.4). **D1 codée la nuit du 12 au 13 novembre 2026** sur
    le mandat du porteur (D-103), sur sa branche : sa PR s'ouvre après le
    tag `v0.2.0` de la 3.9, puis D2 et D3 dans l'ordre. **D2 codée la
    même nuit** (D-104), sur sa branche posée sur celle de D1 ; **D3 aussi**
    (D-105), sur la sienne posée sur celle de D2. **D4 codée le soir du
    13 novembre 2026** sur le « vas-y » exprès du porteur, donné pour le
    tag (D-106), la base de démonstration créée et le coût d'Access relu
    le soir même dans son navigateur ; **D4 en ligne le 13 novembre 2026 à
    23 h 28** (#37), son application Access créée le 14 novembre ; restent
    les invitations et la recette réelle. **4.5 : code commencé le
    20 novembre 2026** sur la place de code libre (la 4.4 codée hors accès
    d'OTF), en Opus 5.5 · Très élevé, cinq PR une à la fois, dans l'ordre
    1, 2, 4, 3, 5 (section 10 bis.6 du contrat) ; PR 1 (D-240, F600 à
    F607) : le registre des tâches attendues (migration 0037), fusion après
    la chaîne de la 4.4 et le lot K ; PR 2, première partie (D-241, F608 à
    F613) : la veille de 9 h et la page « État du module » (migration
    0038, parcours P50), fusion après la PR 1 ; PR 2, seconde partie
    (D-242, F614 à F618) : chaque ferme sur la page d'état, les appels à
    OTF comptés par ferme et par heure, le garde des journaux dans les
    essais (migration 0039), fusion après la première partie ; PR 4,
    première partie (D-243, F620 à F626) : l'export hebdomadaire chiffré,
    reçu en mémoire, contrôlé et relu (`pnpm backup:export`,
    `pnpm backup:verify`, `docs/exploitation.md`), la tâche « Export hors
    de Cloudflare » au registre et son geste sur la page d'état, sans
    migration, fusion après la PR 2 ; PR 4, seconde partie (D-244, F627 à
    F635) : l'essai de restauration S1 à S3 (`pnpm backup:rehearse`, une
    simulation sans option, l'essai chez Cloudflare avec `--cloudflare`, par
    le flux « Essai de restauration »), le rattrapage d'une seule ferme,
    l'import rangé d'un export et `pnpm backup:restore` pour une base
    perdue, sans migration ; **essai chez Cloudflare réussi le 20 novembre
    2026**, sur le « vas-y » du porteur, son compte rendu collé dans la PR ;
    PR 4, troisième partie (D-245, F636 et F637) : l'essai inscrit au
    registre (une fois par trimestre, orange à 100 jours, rouge à 120) et
    son geste « J'ai fait l'essai du … » sur la page d'état, les deux gestes
    en un seul code, parcours P50 étendu, sans migration, fusion après la
    seconde partie ; PR 3, première partie (D-246, F640 à F648) : le moteur
    de l'effacement d'une ferme, une table des demandes (migration 0040), sept jours d'attente où l'espace est figé, puis la
    tâche « farm-erasure » du matin qui efface par lots de 200 lignes,
    300 instructions ou 20 secondes au plus par passage, et reprend au
    passage suivant ; un plan range chaque table de la base, et la CI
    échoue pour une table sans règle ; ligne « Effacements » sur la page
    d'état ; fusion après la troisième partie de la PR 4 ; la seconde
    partie (le geste dans « Réglages », l'annulation, l'écran figé, l'oubli
    des abonnements aux notifications) après la fusion de la 4.4 ; PR 5,
    première partie (D-247, F649 à F653) : la conservation, table par
    table, dans `db/retention-plan.ts` et au contrat (une table sans durée
    casse la CI), et la tâche « Purges de conservation » du matin (journal
    des appels à Ouvre ta ferme, notification de la veille), par lots
    bornés, sans migration, fusion après la première partie de la PR 3 ; la
    seconde partie (politique de confidentialité relue par le porteur,
    support, coûts) ensuite ; PR 3, deuxième partie (D-248, F654 à F656) :
    le Worker de notification oublie les appareils d'une ferme effacée
    (route `/v1/recipients/forget`), l'effacement n'étant noté fait
    qu'après, et les abonnements sans réponse depuis 90 jours, sans
    migration de la base, fusion après la première partie de la PR 5 ; la
    demande dans « Réglages » passe en troisième partie, après la 4.4 ;
    PR 5, deuxième partie (D-249, F657 à F659) : la page de
    confidentialité dit chaque durée tenue par le code, avec la phrase des
    30 jours telle qu'approuvée (texte relu par le porteur avant la
    fusion), les exports gardés cinq semaines au plus (la commande efface
    elle-même ceux de 25 jours ou plus), « Que faire quand… » dans
    `docs/exploitation.md`, sans migration, fusion après la deuxième
    partie de la PR 3 ; le journal d'accès du support et les coûts passent
    en troisième partie ; PR 5, troisième partie (D-250, F660 à F664) : le
    journal d'accès du support (12 mois, effacé avec la ferme) et le relevé
    des coûts du mois sur la page d'état, comparé à ce que l'offre de
    Cloudflare inclut, sans appel à Cloudflare, migration 0041, fusion après la deuxième partie ;
    PR 3, troisième partie (D-251, F665 à F669), codée après la fusion de
    la 4.4 : « Supprimer ma ferme et mes données » dans Réglages, après le
    nom de la ferme tapé, l'espace figé sur chaque page (sans appel à OTF
    ni saisie), l'annulation, et l'effacement sans attendre sur la page
    d'état, sur demande écrite ; sans migration, fusion après la troisième
    partie de la PR 5.
    **En ligne en entier le 21 novembre 2026 à 13 h 32** : #138 à #154
    puis #160 fusionnées une à une, chaque déploiement vérifié job par
    job ; #149 (l'effacement, migration 0040) après le premier
    export de la semaine, fait par le porteur et noté sur la page d'état le
    21 novembre 2026 à 10 h 17.
    **4.6 : revue de l'isolation de la 4.3 à la 4.5 (condition E8) faite le
    22 novembre 2026** par un fil à part, en Opus 5.5 · Max, sur `main` à
    `ba8cbde` (rapport
    `/mnt/project-files/tranche-4/revue-isolation-fermes-2026-11-22.md`) :
    aucune fuite de données entre fermes. Dans l'ordre : (1) le correctif
    des identifiants d'alarme du message du matin et du rappel du soir,
    partagés d'une ferme à l'autre (constat A, un message perdu et noté
    parti), avec le test du point D4, dans un fil de code à part après le
    lot minimatch, **avant l'essai E2** (fait : #176, fusionnée le
    22 novembre 2026 à 12 h 22, en ligne à 12 h 57, D-293) ; (2) D3 dans la 4.3 PR 4 (F364) ;
    (3) avant la 4.6, la règle de l'exploitant (constat B, F608) ; (4) une
    relecture complémentaire de la 4.3 PR 3 et PR 4 quand elles existeront ;
    E8 se coche après. La fiche d'entrée reste vide tant qu'il reste trois
    lignes ouvertes ou plus ; ses constats du 22 novembre 2026 (E5, E7, E9)
    sont dans `docs/ETAT_DU_PROJET.md`. Registres de la revue **en ligne le
    22 novembre 2026 à 13 h 30** (#175, fusionnée à 12 h 58).
    **Condition E6 (relecture juridique) levée par le porteur le 22 novembre
    2026 à 17 h 50** (D-299) : il n'a trouvé personne pour relire
    gratuitement la confidentialité, les conditions et le modèle d'accord,
    et en prend la responsabilité. La fiche d'entrée compte E6 comme
    levée, non comme faite ; les textes restent « non relus par un
    juriste », dit tel quel dans le modèle d'accord. Restent à lui
    l'envoi de l'accord et le choix des fermes. **La phrase de la page
    publique de confidentialité qui promettait la relecture est remplacée
    le 22 novembre 2026, sur la décision du porteur** (D-300) : « Il n'a
    pas été relu par un juriste. », sans plus rien promettre ; texte daté
    du 22 novembre 2026.

24 bis. **Connexions matériel** — trois fonctions demandées le 7 novembre 2026 :
    la connexion à une **station météo locale**, la connexion à des
    **tensiomètres** et le **pilotage d'électrovannes** (section 6 bis, D-063).
    Chacune commence par une recherche documentaire sans code, qui en déduit
    une méthode de travail ; rien n'est décidé ni codé. Après la 3.9, avant la
    tranche 4 ; Sonnet 5.5 · Moyen pour la recherche, le réglage du code se
    fixe au contrat.

24 ter. **Banc commun de saisons rejouées avec Tlaloc** — idée décidée par le
    porteur le 7 novembre 2026 (D-065, section 6 ter) : rejouer les mêmes
    saisons dans les deux moteurs et comparer des indicateurs définis de la
    même façon. **Après la 3.9, en recherche** : un contrat écrit d'abord
    (Sonnet 5.5 · Moyen), **aucun code sans l'accord du porteur**. Aucun
    calendrier, aucune promesse à Tlaloc. **Le 7 novembre 2026, le chantier
    de fusion des deux moteurs (ligne 24 quater) l'absorbe** : le rejeu devient
    l'une des façons de comparer les moteurs, pas une étape séparée.
    **Code du banc lancé le 24 novembre 2026** (Opus 5.5 · Élevé, réglage
    confirmé par le porteur le 22 novembre 2026) : PR 1 = PR n° 17 du dépôt
    commun, fusionnée le 24 novembre 2026. **PR 2 (passe 1) fusionnée le
    28 novembre 2026 à 22 h 45** (PR n° 18 du dépôt commun, `0ee7e24`,
    approuvée par Nicolas ; D-361) ; **PR n° 20 à 23 fusionnées le
    29 novembre** (heures réelles, eau sans créneau, passe 2 omise et dite) ;
    restent la lecture agronomique et la réponse de Nicolas sur les
    compléments d'été de Tlaloc.

24 quater. **Fusion des deux moteurs** — accord du porteur avec le développeur
    de Tlaloc le 7 novembre 2026 (D-066, section 6 quater) : comparaison fine
    des deux moteurs et de leur fonctionnement, puis synthèse en un logiciel
    commun à partir du code de Tlaloc. **Après la 3.9 ; depuis le
    17 novembre 2026 (D-154), en parallèle de la Tranche 4**, qui ne
    l'attend plus ; le banc commun est allégé à deux ou trois saisons, sous
    réserve de l'accord de Nicolas, et passe après la Tranche 4 s'il traîne.
    Recherche et contrat d'abord (Sonnet 5.5 · Moyen) ; **aucun code, aucune
    fusion de code sans l'accord du porteur** ; le réglage du code se fixe au
    contrat. **Étape 2, le moteur commun, codée le 20 novembre 2026** dans
    son dépôt, en Opus 5.5 · Max sur le mot du porteur (MC-26) : PR n° 11
    à 14 du dépôt commun, approuvées par Nicolas et fusionnées le soir même
    (v0.3.0) ;
    **étape 3, PR 1 sur 3, codée le même soir** (D-270) : la jauge branchée
    sur le moteur derrière un interrupteur resté sur l'ancien calcul, la
    comparaison de chaque matin au journal ; sa PR, recalée le soir même sur
    le moteur fusionné (`a36ca0d`), est **en ligne depuis le 22 novembre 2026
    à 3 h 39** (#158). **PR 2, la jauge sur le moteur commun, faite le
    24 novembre 2026** (D-301), après trois matins sans écart sur la ferme
    (22 à 24 novembre 2026) ; **PR 3, l'ancien calcul retiré, faite le
    1er décembre 2026** (D-363), après une semaine sans écart : l'étape 3
    est faite.

26. **6 septies** — sept améliorations proposées le 6 novembre 2026 et
    validées en bloc par le porteur le 21 novembre 2026 (D-280, section
    6 septies). **Démarrage avancé par le porteur le 21 novembre 2026**
    (« Vas-y », D-281) : le contrat court des n° 6, 2, 3 et 7 est écrit
    (`docs/ameliorations-6-2-3-7-contract.md`) et leur code part **sans attendre
    la fin de la Tranche 4**, sur sa propre branche, **fusionné seulement après
    la file de fusion en cours**. Un seul chantier de code à la fois par dépôt,
    dans cet ordre : la n° 6 (données manquantes, la zone
    « Fiabilité du calcul » complétée ; **codée le 21 novembre 2026, #163,
    D-282, en ligne**), la n° 2 (rappel du soir ; **codée le 21 novembre
    2026, #165, D-284, en ligne**) avec la
    n° 3 (un seul message du matin ; **codée le 21 novembre 2026, #164,
    D-283, en ligne**), la n° 7 (journal des modifications ; **codée le 21 novembre
    2026, #166 à #169, D-285 à D-288, et les réglages restants, #171,
    D-289, en ligne**), puis
    les n° 4 et 5 **seulement après l'avis agronomique du porteur** (**donné
    le 21 novembre 2026 au soir** ; contrat court
    `docs/ameliorations-4-5-contract.md`, écrit dans le fil de leur code ;
    **n° 4 codée le 21 novembre 2026, #172, D-290, en ligne** ; **n° 5
    codée le 22 novembre 2026, #173, D-291, en ligne**). **Correctif des
    n° 2 et 3 du 22 novembre 2026** (D-293, une alarme par espace,
    constat A de la revue de l'isolation de la 4.3 à la 4.5) : codé,
    fusionné à 12 h 22 (#176), avant les registres de la revue (#175),
    **en ligne à 12 h 57**. L'écart E1 de la recette des n° 2 à 7, le
    journal des modifications qui ne paraissait qu'au rechargement :
    **corrigé le 22 novembre 2026** (#177, D-294), **en ligne à 13 h 56**.
    **Cas d'écart de la n° 5 dans la démonstration, du 22 novembre 2026**
    (D-295, écart E2 de la recette) : **en ligne à 14 h 38** (#178). E1 et
    E2 **constatés corrigés sur la démonstration en ligne** le même jour.
    La n° 1
    (« Fait comme prévu ») existe déjà et ne demande rien. Un contrat court
    avant chaque code (Sonnet 5.5 · Moyen), questions posées une par une ;
    le « vas-y » exprès des n° 6, 2, 3 et 7 est donné (21 novembre 2026) ;
    celui des n° 4 et 5 aussi, le même soir, après l'avis agronomique. Réglages de code : n° 2, 3 et
    6 en Opus 5.5 · Élevé, n° 7 en Opus 5.5 · Très élevé, n° 4 et 5 en
    Opus 5.5 · Max.

27. **Archivage des prévisions J+1 à J+7** — idée rangée sans engagement
    (section 6 ter) entrée dans l'ordre sur le « vas-y pour tout » du porteur
    du 22 novembre 2026 à 10 h 53. Contrat écrit le même jour sans code
    (Sonnet 5.5 · Moyen), **codé le 22 novembre 2026** en Opus 5.5 · Élevé,
    le réglage du contrat (D-297, `docs/forecast-archive-contract.md`,
    migration 0046, F748 à F754) : chaque jour, la première lecture réussie
    des prévisions est photographiée pour J+1 à J+7, par exploitation,
    sans jamais rien écraser ; 24 mois, purgés le matin ; aucun appel
    externe de plus, aucun écran, aucun calcul changé. Le banc MC-36 ne
    l'attend pas : elle ne rétroagit pas. Fusionnée le 22 novembre 2026 à
    15 h 53 (#180), **en ligne à 16 h 25** (run 45035287223 vérifié job par job : les cinq jobs verts, migration 0046 appliquée sur les deux bases).

28. **6 octies — Alertes sur le téléphone** — correctif ouvert le
    24 novembre 2026 sur le constat du porteur et sa délégation du jour
    (section 6 octies). Cinq PR de code, une à la fois, en Opus 5.5 ·
    Élevé : **C1, la relecture des prévisions dans la journée, codée le
    24 novembre 2026** (D-303) ; **C2, les alertes non délivrées sur la
    page d'état, codée le 24 novembre 2026** (D-304) ; **C3, l'alerte à l'exploitant par la
    veille de 9 h, codée le 24 novembre 2026** (D-305) ; **C4, « Réactiver les
    notifications » sur l'écran des alertes, codée le 24 novembre 2026** (D-306) ;
    **C5, les textes des pages d'alertes, codée le 24 novembre 2026** (D-307). Rien sur Cloudflare ni
    sur la ferme réelle.

29. **6 nonies — « Aujourd'hui » mène aux menus** — demandée par le porteur
    le 24 novembre 2026 ; diagnostic et contrat écrits le jour même, sans
    code (`docs/aujourdhui-liens-contract.md`, D-308, section 6 nonies).
    Six PR de code, une à la fois, en Opus 5.5 · Élevé : L1, les tuiles
    mènent à leur menu ; L2, les jauges mènent à leur page ; L3, les autres
    liens ; L4, la réponse sous le bouton ; L5, la mise en page ; L6, le
    téléphone commence par la journée. Affichage seul, aucune migration.
    **L1 à L6 codées le 24 novembre 2026** (D-310 à D-315) : le
    chantier est entièrement codé.

30. **6 decies — Objectif automatique sur l'ET0** — demandé par le porteur
    le 24 novembre 2026 ; quatre choix du porteur et contrat écrits le jour
    même, sans code (`docs/objectif-automatique-contract.md`, D-309,
    section 6 decies). Change D-010 et D-045 et revient sur D-054 : **le
    porteur a maintenu son choix le jour même à 18 h 46** (question 5,
    « Maintenir, éteint par défaut »). Quatre PR de code, une à la fois,
    après la ligne 29 : O1, la règle ; O2, le réglage et ses lecteurs ; O3,
    les semaines closes ; O4, les écrans. Opus 5.5 · Max pour O1 à O3,
    Opus 5.5 · Élevé pour O4. **O1 codée le 24 novembre 2026** (D-316),
    en ligne le jour même ; **O2 codée le 24 novembre 2026** (D-317), en
    ligne le jour même ; **O3 codée le 24 novembre 2026** (D-318),
    en ligne le jour même (#201, 22 h 36) ; **O4 codée le 24 novembre 2026** (D-319),
    en ligne le jour même (#203, 23 h 37) : la ligne est codée et en ligne
    en entier.

31. **6 undecies — Heures de silence des notifications** — idée du 7 novembre
    2026 (section 6 ter), **contrat écrit le 24 novembre 2026 sans code**
    (`docs/heures-de-silence-contract.md`, D-320), toutes les questions
    répondues par l'assistant sur sa recommandation, à la demande du porteur.
    Trois PR de code, une à la fois, **après O4** : H1, la règle et le
    réglage ; H2, les envoyeurs ; H3, l'écran. Opus 5.5 · Max pour H1 et
    H2, Opus 5.5 · Élevé pour H3. **H1 codée le 24 novembre 2026**
    (D-321), en ligne le 25 novembre 2026 à 5 h 56 (#202) ; **H2 codée le
    24 novembre 2026** (D-324), en ligne le 25 novembre 2026 à 7 h 03
    (#207) ; **H3 codée le 25 novembre 2026** (D-326), en ligne le
    25 novembre 2026 à 11 h 10 (#208) : la ligne est codée et en ligne en
    entier.

32. **6 duodecies — Lenteur du module** — correctif ouvert le 24 novembre
    2026 sur le constat du porteur (section 6 duodecies,
    `docs/lenteur-du-module-contract.md`). Trois PR, une par frein, sans
    attendre les lignes 30 et 31 (aucun fichier commun) : N1, le menu sans
    rechargement, et N2, l'ouverture directe, en Opus 5.5 · Élevé ; N3, les
    lectures de la base, dans un fil à part en Opus 5.5 · Max. **N1 en ligne
    le 25 novembre 2026 à 2 h 45** (D-322). **N2 en ligne le 25 novembre 2026 à 4 h 42**
    (D-323). **N3 en ligne le 25 novembre 2026 à 3 h 36** (D-325).

33. **6 terdecies — Simplifier l'usage du module** — demandé par le porteur
    le 25 novembre 2026, six lots retenus le jour même (D-327, section 6
    terdecies). Un contrat avant chaque lot, une PR par point, les lots
    s'enchaînent sans nouveau « vas-y » : S1 (chapeau et mots,
    `docs/simplification-s1-contract.md`), S2, S3, S5 (contrat écrit le
    25 novembre 2026, `docs/simplification-s5-contract.md`), S4 (contrat
    écrit le 25 novembre 2026, `docs/simplification-s4-contract.md`), S6 (contrat écrit le
    25 novembre 2026, `docs/simplification-s6-contract.md`). Opus 5.5 ·
    Élevé pour S1, S2 et S5, Opus 5.5 · Très élevé pour S3, S4 et S6.
    **Contrat S1 écrit le 25 novembre 2026, en ligne à 13 h 22 (#209).** **S1, PR 1 sur 3 (le
    chapeau d'une ligne) codée le 25 novembre 2026** (D-328), **en ligne à
    14 h 06** (#210) ; **PR 2 sur
    3 (les mots) codée le même jour** (D-328, F832 à F837), **en ligne à
    16 h 26** (#212) ; **PR 3 (un seul
    objectif, S1-O1) codée le même jour, en ligne à 16 h 56** (#213) ; **PR 3 bis (l'Historique
    compté comme « Aujourd'hui », D-329) codée le même jour**, en Opus 5.5 ·
    Max, **en ligne à 18 h 04** (#214) : le code de S1 est fini. **Contrat S2 écrit le
    25 novembre 2026** (`docs/simplification-s2-contract.md`, sans code), **en ligne à 18 h 04** (#211, run 45655189938) ; **S2, PR 1 à 5 sur 5
    (valider et démarrer, terminer et reprendre, l'arrosage à rattraper,
    noter la pluie, la page à l'essentiel) codées le 25 novembre 2026**
    (D-330), en Opus 5.5 · Élevé : le code de S2 est fini, ses PR s'ouvrent
    une à une ; **la PR 1 en ligne à 19 h 57** (#219, run 45675486394), **la
    PR 2 à 20 h 40** (#221, run 45682330610), **la PR 3 à 21 h 29** (#224,
    run 45689347330), **la PR 4 à 22 h 13** (#226, run 45696515280), **la PR 5 à 23 h 16** (#229, run 45707546339) : **S2 est en ligne en entier**. Un seul chantier
    de code à la fois ; indépendant des lignes 30 à 32 (S1 ne touche ni l'objectif
    automatique ni les notifications), mais S2 et S3 attendent la fin du
    code de S1 (fichiers communs : le gabarit des pages). **Contrat S3
    écrit le 25 novembre 2026** (`docs/simplification-s3-contract.md`, sans
    code) ; **S3, PR 1 sur 4 (le rangement et « Ma ferme ») codée le
    25 novembre 2026** (D-331), en Opus 5.5 · Très élevé, après la fin du
    code de S2, **en ligne le 26 novembre 2026 à 3 h 17** (#220, run
    45716978089) ; **PR 2 sur 4 (la barre du bas, le « + », la bande de la
    semaine, le retour) codée le même jour** (D-331), **en ligne le
    26 novembre à 4 h 27** (#222, run 45745833876) ; **PR 3 sur 4 (le
    menu de l'ordinateur) codée le même jour** (D-331), **en ligne le
    26 novembre à 5 h 42** (#223, run 45753253944) ; **PR 4 sur 4 (les
    liens et les visites) codée le même jour** (D-331), **en ligne le
    26 novembre à 6 h 58** (#225, run 45761209624) : **S3 est en ligne en
    entier**, **recette faite et conforme le 26 novembre vers 11 h 15**
    (démonstration, dans le Chrome du porteur, avec son accord). **S5, PR 1 sur 3 (« Arroser maintenant » en trois champs)
    codée le 25 novembre 2026** (D-332), en Opus 5.5 · Élevé, sur la
    branche de la PR 4 de S3, **en ligne le 26 novembre à 8 h 10** (#227,
    run 45768484391). **PR 2 sur 3 (« Planifier » et « Déjà fait » sur le
    même squelette) codée le même jour** (D-333), sur la branche de la
    PR 1, **en ligne le 26 novembre à 9 h 31** (#228, run 45778899693).
    **PR 3 sur 3 (l'entrée de la page, les
    mots, les contrats) codée le même jour** (D-334), sur la branche de la
    PR 2 : **le code de S5 est fini**, **en ligne le 26 novembre à
    11 h 38** (#230, run 45796472386) : **S5 est en ligne en entier**,
    **recette faite et conforme le 26 novembre vers 11 h 45**
    (démonstration, dans le Chrome du porteur, avec son accord).
    **Le budget de hauteur avec une irrigation en cours (F910), repris sur
    le choix du porteur du 26 novembre 2026, codé le même jour** (D-342,
    F996, F997), en Opus 5.5 · Élevé, depuis `main` : « 1. Où ? » à
    653 px au téléphone au lieu de 800 ; **en ligne le 26 novembre à
    14 h 37** (#244, run 45824529849), avant S4 et S6, **recette conforme
    le même jour vers 18 h 45** (démonstration).
    **Les millimètres d'abord au démarrage d'un arrosage, demandé par le
    porteur le 26 novembre 2026 à 20 h 10, codé le même jour** (D-354,
    F1087 à F1092, avenant au contrat, section 15), en Opus 5.5 · Élevé,
    depuis `main` : « Arroser maintenant » et « Planifier » demandent
    « Combien de mm ? », la durée en résultat ; le réglage de durée passe
    dans « Plus d'options » (« Saisir une durée ») ; « Déjà fait » ne
    change pas. **En ligne le 28 novembre 2026 à 13 h 34** (#258, run
    46140842075), à son tour, après la ligne 37, **recette conforme le
    même jour** (démonstration).
    **S4, PR 1 sur 4 (une page, deux vues) codée le 25 novembre 2026**
    (D-335), en Opus 5.5 · Très élevé, sur la branche de la PR 3 de S5,
    **en ligne le 26 novembre à 15 h 22** (#231, run 45831673115). **PR 2 sur 4 (le premier
    niveau) codée le 26 novembre 2026** (D-335), sur la branche de la PR 1,
    **en ligne le 26 novembre à 17 h** (#232, run 45846865573). **PR 3 sur 4 (les gestes) codée le même jour**
    (D-335), sur la branche de la PR 2, **en ligne le 26 novembre à
    18 h 31** (#233, run 45861429069). **PR 4 sur 4
    (les liens, la visite, les contrats) codée le même jour** (D-335), sur
    la branche de la PR 3, fusionnée après elle : **le code de S4 est
    fini**, **en ligne le 26 novembre à 19 h 55** (#234, run 45873232247) :
    **S4 est en ligne en entier**. **S6, PR 1 sur 4 (les trois façons de commencer) codée le
    26 novembre 2026** (D-336), en Opus 5.5 · Très élevé, sur la branche
    de la PR 4 de S4, son contrat (#218) fusionné dans la branche ; elle
    se fusionne après la dernière PR de S4 et après son contrat (#218,
    fusionné le 26 novembre à 19 h 55, **en ligne à 20 h 42**, run
    45879771173). Une seule migration, additive (0051). **En ligne le
    26 novembre à 22 h 08** (#235, run 45891793153). **S6, PR 2 sur 4 (la
    carte « Mise en route ») codée le même jour** (D-336), sur la branche
    de la PR 1, fusionnée après elle ; aucune migration ; **en ligne le
    26 novembre à 22 h 47** (#236, run 45896237598). **S6, PR 3 sur 4 (les
    lignes d'état des fiches de « Ma ferme ») codée le même jour** (D-336),
    sur la branche de la PR 2, fusionnée après elle ; aucune migration ;
    **en ligne le 27 novembre à 1 h 40** (#237, run 45901421359). **S6,
    PR 4 sur 4 (les visites, la ferme vierge, les contrats) codée le même
    jour** (D-336), sur la branche de la PR 3, fusionnée après elle ;
    aucune migration : **le code de S6 est fini**, **en ligne le
    27 novembre à 2 h 20** (#238, run 45918177942) : **S6 est en ligne en
    entier**.

34. **6 quaterdecies — L'objectif automatique se voit ; ignorer l'irrigation
    hors saison** — demandée par le porteur le 26 novembre 2026 (D-337,
    section 6 quaterdecies). Contrat écrit sans code
    (`docs/objectif-automatique-saison-contract.md`), **fusionné le
    27 novembre 2026 à 3 h 14 et en ligne à 4 h 06** (#240, run
    45927191810). Quatre PR de code, une à
    la fois, après la fusion de S4 et S6 (même volet) : A1 (Opus 5.5 · Élevé),
    B1 et B2 (Opus 5.5 · Max), B3 (Opus 5.5 · Élevé) ; B1 peut commencer avant
    cette fusion (domaine seul). Indépendante des lignes 30 à 33 pour les
    fichiers, hors le volet « Objectifs de la semaine » que S4 déplace.
    **A1 codée le 26 novembre 2026** (D-351), sur la branche de S6 PR 4 et
    du contrat ; **en ligne le 27 novembre 2026 à 5 h 40** (#255, run
    45936521667). **B1 (la règle) codée le 26 novembre 2026** (D-341), en
    Opus 5.5 · Max, sur la branche du contrat ; **en ligne le 27 novembre
    2026 à 7 h 15** (#245, run 45946029675). **B2 (le stockage et les
    lecteurs) codée le même jour** (D-352), en Opus 5.5 · Max, empilée sur
    B1 : aucun écran ne l'allume ; **en ligne le 27 novembre 2026 à
    8 h 58** (#256, run 45956606810). **B3 (les écrans) codée le
    26 novembre 2026** (D-353), en Opus 5.5 · Élevé, sur une branche qui
    réunit A1 et B2 par fusion : **le code de la ligne 34 est fini** ; B3
    se fusionne la dernière ; **en ligne le 27 novembre 2026 à 10 h 56**
    (#257, run 45970882756). **Recette sur la démonstration conforme le
    27 novembre 2026** ; trois écarts d'affichage corrigés (D-356).

37. **6 septendecies — L'ET0 horaire, la forme de la journée** — idée du 7
    novembre 2026 (section 6 ter), **contrat écrit le 26 novembre 2026 sans
    code** (`docs/et0-horaire-contract.md`, D-340). Trois PR de code, une à la
    fois : HR1, le domaine pur ; HR2, la lecture, la table et la purge ; HR3,
    l'écran. Opus 5.5 · Élevé pour les trois. Après la fin du code de S4 et
    S6 (ligne 33), sans attendre le contrat multi-modèles (ligne 36), dont la
    règle de la section 9 du contrat s'adapte. Question 1 tranchée
    (« Informer seulement ») ; questions 1 à 3 tranchées par le porteur.
    **HR1 codée le 26 novembre 2026** (D-348), empilée sur la PR 3 de la
    météo multi-modèles (la lecture de HR2 suit le modèle de la ferme) ;
    **HR2 codée le même jour** (D-349) sur la branche de HR1 ; **HR3
    codée le même jour** (D-350) sur la branche de HR2 ; **HR1, HR2 et HR3 en ligne le 28 novembre 2026** (HR1 #252, run 46124178071, à 9 h 53 ; HR2 #253, 4ede30b, run 46127984783, à 10 h 35 ; HR3 #254, cc1e43e, run 46132250984, à 11 h 30 ; cinq jobs verts chacune, consignées par #258).

38. **6 octodecies — Accélérer le site** — demandé par le porteur le
    28 novembre 2026 à 13 h 44, après la mesure du matin (section
    6 octodecies, `docs/acceleration-du-site-contract.md`). Trois PR, une à
    la fois, chacune mesurée avant et après, la première fusionnée après
    #259 (les parcours à cheval sur minuit, en ligne le 28 novembre 2026 à
    15 h 28) : A1, le serveur dit son temps,
    puis le nouveau mesurage du démarrage à froid ; A2, la première
    ouverture d'un espace de démonstration ; A3, « Aujourd'hui ». Opus 5.5 ·
    Max, dans un seul fil. **A1, A2 et A3 codées le 28 novembre 2026**
    (D-358, D-359, D-360) et **en ligne le même jour** : A1 à 17 h 13 (#263),
    A2 à 18 h 57 (#264), A3 à 20 h 01 (#265) ; reste le démarrage à froid.

**Idées Tlaloc, placement validé par le porteur le 6 novembre 2026**
(`/mnt/project-files/tlaloc-comparaison/placement-idees-tlaloc.md`) :
le **seuil d'arrosage réglable** entre dans la 5 ter (rouvre D-053, D-059) ;
la **pastille « eau arrosée en trop »** est une petite PR juste après la 5 ter
(Opus 5.5 · Élevé) ; les **aspersions à reconsidérer** sont dans la 5
quinquies ; le **catalogue de matériel par défaut** commence par une
recherche documentaire sans code (Sonnet 5.5 · Moyen), et son code, si les
données existent, vient après la 3.8 et avant la 3.9 (Opus 5.5 · Élevé).

Les étapes 5.0 et 5.1 sont placées avant le cadrage 3.5.0 le 28 septembre
2026 : la connaissance des séries change ce cadrage, et l'alignement des
surfaces mouillées change les volumes que le planning devra servir.

Q5 et Q6 sont passés devant 3.1 bis et 3.5.0 le 20 septembre 2026, à la demande
du porteur de projet : le socle doit être entier avant que du code nouveau ne
s'écrive, pour que tout ce qui vient ensuite soit protégé dès sa première ligne.
Ordre précédent : 3.1 bis, puis 3.5.0, puis Q5 et Q6. Le coût assumé est de
retarder d'autant la mesure du débit et le cadrage du planning ; le gain est
qu'aucun des milliers de lignes du moteur, de son interface et de la
replanification ne sera écrit sans parcours navigateur ni fichiers découpés.

Deux remarques qui restent vraies après ce changement. Le cadrage 3.5.0
n'écrit aucun code et ne tire donc aucun bénéfice de cette protection : il peut
être avancé à tout moment si le porteur veut réfléchir au moteur plus tôt,
d'autant qu'il demande sa propre validation agronomique. Le moteur 3.5 est du
domaine pur et pourrait démarrer dès 3.5.0 validé ; l'interface 3.6, elle,
attend Q6 dans tous les cas.

35. **6 quindecies — La météo prévue contre la météo réalisée** — idée du
    7 novembre 2026 (section 6 ter, D-065), avancée par le porteur le
    26 novembre 2026 ; **contrat écrit le jour même sans code**
    (`docs/forecast-reliability-contract.md`, D-338, section 6 quindecies).
    Deux PR de code, une à la fois : la première, le domaine et la lecture
    (aucun écran), **codée le 26 novembre 2026** (D-343, F998 à F1004),
    lancée sur le mandat du porteur d'enchaîner les chantiers seul ; la
    seconde, le pli de « Objectifs et besoins », la démonstration et le
    parcours, **codée le jour même** (D-344, F1005 à F1008, P71, V12) :
    **le code est fini**, restent les fusions. Opus 5.5 · Élevé. Aucune migration, aucune
    écriture, aucun calcul changé.

36. **6 sexdecies — Météo multi-modèles** — choisie par le porteur le
    26 novembre 2026 : choisir le modèle de prévision Open-Meteo par ferme
    (section 6 sexdecies, D-339). **Contrat écrit le 26 novembre 2026**
    (`docs/weather-models-contract.md` v0.1, sans code), **en ligne le
    27 novembre 2026 à 18 h 19** (#242, run 46033860657). Trois PR de code
    après un essai sur lanceur GitHub (PR 0) : le domaine et l'adaptateur
    (PR 1, Opus 5.5 · Élevé), le réglage de la ferme et la synchronisation
    (PR 2, Opus 5.5 · Max), l'écran (PR 3, Opus 5.5 · Élevé). **PR 0,
    l'essai A, jouée le 26 novembre 2026** : la liste du contrat est
    confirmée (contrat v0.2, § 14) ; **en ligne le 27 novembre 2026 à
    19 h 12** (#248, run 46041553937). **PR 1, la liste et la lecture d'un
    modèle, codée le même jour** (D-345) ; **en ligne le 27 novembre 2026
    à 20 h 05** (#249, run 46047735579). **PR 2, le réglage de la ferme et
    la lecture par lieu et par modèle, codée le 26 novembre 2026** (D-346),
    en Opus 5.5 · Max, migration 0053 ; **en ligne le 27 novembre 2026 à
    21 h 46** (#250, run 46060219139). **PR 3, l'écran, codée le même
    jour** (D-347), en Opus 5.5 · Élevé ; **en ligne le 27 novembre 2026
    à 23 h 31** (#251, run 46072042226). **Essai B et recette sur la
    ferme réelle conformes le même soir** (contrat § 15), le contrat météo
    réécrit : **ligne close** ✅.
    **La licence
    ne bloque rien** (décision du porteur du 26 novembre 2026) ; indépendante des lignes 30 à
    34 (elle ne touche ni l'objectif automatique, ni les notifications, ni
    l'ET0 horaire, dont la forme du jour suit le modèle choisi).

## 3. Tranche 3 — Ressource, faisabilité et planification

| N° | Sous-tranche | État | Modèle · effort |
| --- | --- | --- | --- |
| 3.1 | Ressources en eau, réserves tampon, projections | ✅ | — |
| 3.2 | Pompes, origines et contraintes hydrauliques | ✅ | — |
| 3.3 | Besoins planifiables par planche et priorités | ✅ | — |
| 3.3.1 | Retour à l'objectif seul dans le besoin, ET0 informative | ✅ recette sur le site faite le 9 octobre 2026 par l'assistant dans le Chrome du porteur ; point 4 fermé par lui le 10 octobre 2026 | Fable 5.1 · Élevé |
| 3.4 | Faisabilité, répartition des déficits, arbitrage manuel | ✅ | Opus 5 · Élevé — recette utilisateur entièrement passée du 20 au 25 septembre 2026, sans défaut bloquant ; B6 partagé entre le parcours P7 et le constat du porteur sur son téléphone |
| 3.1 bis | Mesure et historique du débit des ressources | ✅ | Opus 5 · Élevé — fonctionnalité délimitée, règles simples, tests et CI jugent ; développée en cinq PR les 21 et 22 septembre 2026 ; recette réelle close le 25 septembre, trois défauts trouvés et corrigés le même jour (docs/recette-3.1bis.md) |
| 3.5.0 | Cadrage métier et agronomique du planning | ✅ validé le 29 septembre 2026 (D-024) | Fable 5.1 · Max — le porteur est le seul juge, aucun test ne peut valider une règle agronomique |
| 3.5 | Moteur de planning hebdomadaire | ✅ close par le porteur le 10 octobre 2026 ; quatre PR fusionnées le 29 septembre 2026 ; deux recettes réelles le soir même ; R13 tranchée (D-025) et vérifiée ; garde de la réserve corrigée le 2 octobre 2026, PR #125 fusionnée et déployée le 3 octobre ; troisième recette réelle le 5 octobre 2026 : recalcul du matin, semaine nouvelle, recalcul en 2 s, refus et carte datée vérifiés, niveaux retrouvés à la main ; pénurie hors d'atteinte cette semaine, cinq constats au jugement du porteur (points 29 à 33) ; quatrième recette le soir même, pénurie fabriquée : garde prouvée sur la ferme, point 19 fermé, points 29, 30 et 32 tranchés (D-028, D-029), R1 retiré par une PR ouverte le soir même, trois constats nouveaux (points 34 à 36) ; point 31 tranché le soir même (D-030, le créneau refusé exclu pour le reste de la semaine, contrat corrigé, moteur à faire dans la 3.7) ; le 8 octobre 2026, les quatre PR du 5 octobre fusionnées et déployées, recette du retrait de R1 faite sur ordinateur et à 390 px (point 32 fermé), point 28 fermé (101 ms sur la CI, budget du test à 500 ms, D-031, PR #144 fusionnée et déployée le soir même) ; le 9 octobre 2026, points 33 et 35 corrigés sur le mot du porteur (PR #156 fusionnée et déployée le jour même) : la pompe nomme ce qui la tenait, l'espacement l'emporte sur la pluie, la coupe sous limite journalière porte son nom ; point 36 tranché (D-037, D-038) et corrigé le jour même, PR #158 fusionnée et déployée le jour même ; clôture par le porteur après sa recette du point 36 sur le site ; point 34 instrumenté le jour même sur son mot (journaux de durée côté serveur, PR #160 fusionnée et déployée le jour même) et journaux lus le soir même par l'assistant dans le Chrome du porteur : 2,3 s par recalcul vu du navigateur, 1,0 s de serveur chronométré, aucune phase longue ni variable, le 3 s à 45 s non reproduit, cause encore à nommer, le porteur tranche le soir même d'attendre une occurrence ; le 10 octobre 2026, recette du point 36 faite sur le site par l'assistant dans le Chrome du porteur, pénurie fabriquée : la part réservée tient, la note du manque d'eau se trompe de cause sur un résidu d'arrondi (point 41) ; point 41 tranché par le porteur le jour même (D-040) et corrigé, PR #164 fusionnée et déployée le jour même, recette sur le site faite le jour même, la note absente ; points 4, 36 et 41 fermés par le porteur, point 34 en veille, non bloquant ; close par lui le 10 octobre 2026 | Fable 5.1 · Max — page blanche, conséquences d'arrosage réelles, erreur silencieuse |
| 3.6 | Interface du planning | ✅ close le 29 septembre 2026 : PR #112, recette réelle sur la ferme (docs/recette-planning.md) | Opus 5 · Très élevé — contexte large, mais une erreur d'affichage se voit et se corrige ; réalisée en Fable 5.1 · Max, le porteur n'ayant pas changé de modèle au « vas-y » |
| 3.7 | Suivi d'exécution et replanification | ✅ close par le porteur le 31 octobre 2026 : contrat écrit et validé par lui le 30 octobre 2026 (`docs/replanning-contract.md`, D-051) ; code commencé le 31 octobre 2026 : PR 0, le déplacement sans changement de la justification hors du moteur (#208), fusionnée et déployée ; PR 1 sur 5, la lecture des refus (point 31, #209), fusionnée et déployée ; PR 2 sur 5, le recalcul sur événement (#210), fusionnée et déployée ; PR 3 sur 5, les suggestions sur les arrosages validés (#211), fusionnée et déployée ; PR 3 bis, « Ce qui a changé » (#212), fusionnée et déployée ; PR 4a, le retard et R14 (#213), fusionnée et déployée ; PR 4b, les deux notifications (#214), fusionnée et déployée ; PR 5 sur 5, l'écran et le parcours P12 (#215), fusionnée et déployée ; recette réelle faite le 31 octobre 2026, quatre corrections faites le jour même (#220), fusionnée et déployée, vérifiées sur la ferme ; close par le porteur le jour même, point 31 fermé | Fable 5.1 · Très élevé — replanifier après un arrosage partiel est une décision agronomique ; contrat commencé en Opus 5.5 · Élevé par le choix du coordinateur, écart signalé, relu et complété en Fable 5.1 · Très élevé sur le mot du porteur (D-049) |
| 3.8 | Réorganisation globale interface et ergonomie : fonctionnalités à la carte | ✅ **close par le porteur le 8 novembre 2026 à 20 h 21** (« On va clôturer la 3.8 pour l'instant, quitte à ce que je fasse des modifications ultérieurement ») ; commencée le 7 novembre 2026 sur le « vas-y » du porteur ; plus de mode simple ou complet : un seul mode, dix fonctionnalités à cocher, ni affichées ni prises en compte quand elles sont décochées, une page par fonctionnalité, aide contextuelle (D-067) ; contrat écrit le jour même (`docs/feature-selection-contract.md`) sur ses douze réponses, trente-cinq précisions tranchées par la recommandation, puis onze venues de sa visite en ligne (P36 à P46) ; trois petites corrections d'abord (icône de la page, cartes « Annulée », champ « Millimètres »), faites ; code en sept PR : PR 1, la liste des cases et l'enregistrement du choix (#271, déployée) ; PR 2, une page par case (#272, déployée) ; PR 3, le choix des cases à l'écran (#273, déployée) ; PR 4, les traitements suivent le choix (#274, déployée) ; PR 5, le « ? » de chaque page (#275, déployée) ; PR 6, les bulles « d'où vient ce chiffre » (#276, déployée) ; vérification en ligne du porteur le 7 novembre 2026 au soir : PR 7, le premier lot de ses retours (P36 à P46 : ordre du menu, « Reposer » hors des arrosages, « ? » des groupes et du K_abri, inventaire compact, curseur à quatre crans, dessins des espèces d'Ouvre ta ferme, marge expliquée en Alertes météo, marges de gel réglables et historique replié en Alertes cultures, semaine du planning en tableau sur grand écran) (#278, déployée) ; close sans second lot, des modifications restant possibles plus tard, chacune par PR | Opus 5.5 · Très élevé — refonte large protégée par Q5, vérification visuelle |
| 3.8 bis | Calculateur d'irrigation (code du catalogue de matériel) | ✅ contrat écrit et validé par le porteur le 6 novembre 2026 (`docs/irrigation-calculator-contract.md`, D-061) ; **codé la nuit du 7 au 8 novembre 2026** en une PR (D-070, migration 0029, parcours P25) ; **validée par le porteur le 8 novembre 2026 à 11 h 25 en ligne (« Ok, ça me paraît réaliste. Je valide comme ça. ») ; les ajouts de réalisme proposés (pertes, sol, pompe, hydraulique) écartés par lui** ; deux défauts d'affichage corrigés le jour même ; après la 3.8, avant la 3.9 | Opus 5.5 · Élevé — formules testées par des valeurs chiffrées, le moteur ne change pas ; contrat écrit en Sonnet 5.5 · Moyen |
| 3.8 ter | Créneaux protégés nommés | ✅ contrat écrit et validé par le porteur le 6 novembre 2026 (`docs/protected-slots-contract.md`, D-062) : plages horaires nommées, chaque semaine par jours, pour tout le matériel, interdites sans exception (prioritaires et pénurie compris), suggestions « Annuler » ou « Réduire » sur les arrosages déjà validés, sept questions tranchées par lui le jour même ; **code commencé la nuit du 7 au 8 novembre 2026** sur le mandat du porteur, en cinq PR (D-071) : PR 1, le module de domaine (#282, déployée) ; PR 2, le placement (#283, déployée) ; PR 3, la persistance (#284, déployée) ; PR 4, les arrosages validés et le réel (#285, déployée avec le correctif) ; le correctif du journal (#286, déployée) ; PR 5, l'écran et le geste manuel (#287, déployée) ; code terminé ; relu en ligne par le porteur le 8 novembre 2026 à 11 h 28 (« Ça a l'air de marcher. ») ; **close par lui le 13 novembre 2026 à 21 h 48** ; juste avant la 3.9 | Opus 5.5 · Max — règle métier nouvelle, la 3.9 ayant acté « aucune règle nouvelle » (ordre 24) |
| 3.8 quater | Audit ergonomique : quatorze améliorations | ✅ audit du 7 novembre 2026 **retenu en entier par le porteur le jour même** (D-069) ; après la 3.8 ter, avant la 3.9 ; trois lots, les petits points d'abord (7, 4, 9, 11) ; **lot 1 en ligne** (#288, 8 novembre 2026, D-072, P27), relu et validé par le porteur le 8 novembre 2026 ; **lot 2 : contrat écrit le 8 novembre 2026** (`docs/audit-ergonomie-lot2-contract.md`, D-073, #289 en ligne) ; **PR 1 du lot 2 (le téléphone) en ligne** (#290, P28, F15 à F22) ; **PR 2 (le domaine « Aujourd'hui » et « Fiabilité ») en ligne** (#291, F23 à F30) ; **PR 3 (les écrans) en ligne** (#293, P29, F31 à F42) ; lot 2 en ligne, relecture en ligne du porteur à son retour ; retours du porteur en ligne (#295, #296) ; **« Aujourd'hui » en tableau de bord** (D-074) : maquette validée le 8 novembre 2026, trois PR, la PR 1 (contrat et domaine) en ligne (#297), la PR 2 (les écrans, P30) en ligne (#298), la PR 3 (« Tout est fait ») en ligne (#299) ; légende de la frise corrigée (T19) ; **lot 3 : contrat validé le 8 novembre 2026** (`docs/audit-ergonomie-lot3-contract.md`, D-076), trois PR ; **PR 1 (planning et arrosages) en ligne** (#301, P31a, F52 à F61) ; **PR 2 (points 12, 13, 10, 8 et 14, les PR 2 et 3 réunies) en ligne** (#303 de l'archive, P31b, P31c, F62 à F71) ; **lot 3 validé par le porteur le 8 novembre 2026 à 19 h 20** ; **close par lui le 13 novembre 2026 à 21 h 48** | Opus 5.5 · Élevé (lot 1), Très élevé (lots 2 et 3, tableau de bord) — interface seule, aucun calcul du moteur ne change, mais une erreur d'affichage sur téléphone se voit au champ |
| 3.9 | Scénarios, tests de pénurie, recette et publication | ✅ **close le 13 novembre 2026 à 19 h 28 sur le mot de clôture du porteur**, la Tranche 3 avec elle, les points ouverts 49 à 64 fermés ; contrat écrit et validé par le porteur le 30 octobre 2026 (`docs/shortage-contract.md`, D-052) ; **code commencé le 8 novembre 2026 au soir** sur le dépôt public : lot 2, une PR `fix/` par règle tranchée ; **correction 1 sur 4 en ligne** (#11), l'arbitrage validé en parts réservées (D-077, F72 à F75) ; **correction 2 en ligne** (#12), le budget net du manque sous le minimum, la part visée et la part placée (D-079, F76 à F79) ; **correction 3 en ligne** (#13), le report sans bascule d'un calcul à l'autre (D-080, F80 à F83) ; **correction 4 en ligne** (#14), la part du dernier jour (D-081, F84 à F87) ; après les quatre corrections, **2 bis en ligne** (#17), l'écran d'arbitrage présenté comme un plan d'assolement (D-078 ; D-083, F92 à F97), maquette validée par le porteur le 9 novembre 2026 à 11 h 40, écran relu en ligne et jugé correct par lui le 12 novembre 2026 ; **lot 3 en ligne** (#18 ; écrit le 9 novembre 2026, D-084, F98 à F102) : les scénarios de pénurie en tests du moteur, huit défauts relevés (points ouverts 51 à 58), chacun corrigé à part ; **58, 54 et 55 corrigés, en ligne** (#19 ; le 9 novembre 2026, D-085, F103 à F107), les limites par jour jugées depuis le début du créneau et la coupe d'une source nommée « limite de prélèvement » ; **57 corrigé, en ligne** (#20 ; le 9 novembre 2026, D-086, F108 à F112), l'eau déjà validée comptée comme placée dans les parts, le cas limite tranché par le porteur ; **56 corrigé, en ligne** (#21 ; le 9 novembre 2026, D-087, F113 à F115), le manque d'une planche partagé entre la coupe de sa part et son placement ; **52 et 53 corrigés, en ligne** (#22 ; le 9 novembre 2026, D-088, F116 à F119), une pompe archivée ou une origine indisponible hors de tout partage, sa ligne de budget sans eau mobilisable ; **51 corrigé, en ligne** (#23 ; le 9 novembre 2026, D-089, F120 à F122), le manque d'eau dit « non chiffré » ou « au moins X m³ » sur une eau inconnue ; **59 corrigé, en ligne** (#24 ; le 9 novembre 2026, D-090, F123 et F124), relevé en chemin, le pli des changements d'un recalcul sur une eau inconnue ; **62 corrigé, en ligne** (#25 ; le 9 novembre 2026, D-094, F136 à F138), relevé par les parcours du lot 4 et corrigé avant lui, une pompe et un matériel archivés au téléphone et au contraste ; **lot 4 en ligne** (#26 ; écrit le 9 novembre 2026, D-091, F125 à F131) : le parcours P32 « Planifier en pénurie », les deux tests du moteur de S21 et le protocole vide de `docs/recette-tranche-3.md`, deux défauts relevés (points ouverts 60 et 61) ; **61 corrigé, en ligne** (#27 ; le 9 novembre 2026, D-092, F132 et F133), le motif de la dose en pénurie, « la part de la semaine réservée à ses planches » ; **60 corrigé, en ligne** (#28 ; le 9 novembre 2026, D-093, F134 et F135), la fiche d'une pompe qui voit une réserve créée sans recharger la page ; **lot 5 en ligne** (#29 ; fait le 9 novembre 2026, D-095, F139 à F142) : la revue de sécurité, aucun défaut, trois tests d'isolation à deux fermes et une garde du compte de démonstration écrits, la configuration Access à lire avec le porteur ; **63 corrigé, en ligne** (#30 ; le 12 novembre 2026, D-097, F143 à F146), relevé en comparant les deux moteurs, la surface mouillée inconnue hors de tout partage et aucun volume inconnu proposé en pénurie  ; **64 corrigé, en ligne** (#31 ; le 12 novembre 2026, D-098, F147 à F150), relevé en chemin, le manque d'une planche au volume inconnu jamais compté zéro dans les totaux, qui se lisent « au moins » ; **invariants étendus, en ligne** (#32 ; le 13 novembre 2026, D-099, F151 et F152), pendant la recette finale, les deux cents semaines tirées au hasard étendues aux refus, à l'arbitrage et à deux chaînes, aucun défaut ; **recette finale faite le 13 novembre 2026** (lot 6, `docs/recette-tranche-3.md`) : la lecture conforme, la pénurie fabriquée sur la ferme réelle jouée puis défaite, le contournement Access de la route interne retiré (D-100), Vinext risque levé (D-101), points ouverts 65 et 66 relevés, non bloquants ; la séance au téléphone jouée par l'assistant à sa demande ; la PR de clôture (#33) fusionnée sur son mot le 13 novembre 2026 à 19 h 46, déployée à 19 h 58, et le tag `v0.2.0` posé sur son commit de fusion (`70477a4`) à 20 h 58 | Opus 5.5 · Max (Fable 5.1 · Max avant D-055) — les cas de pénurie sont les plus délicats et les moins vérifiables mécaniquement |

### 3.3.1 — Retour à l'objectif seul dans le calcul du besoin

État : ✅ réalisée le 18 septembre 2026 ; recette sur le site faite le 9
octobre 2026 au soir par l'assistant dans le Chrome du porteur, sur son mot,
sur la semaine du 5 au 11 octobre, où l'ET0 (12,4 mm) est inférieure à
l'objectif (20 mm) : sous abri, pluie à 0, le besoin affiché vaut l'objectif
entier, 20 mm, et non 12,4 ; en plein champ, 23,2 mm de pluie réelle ramènent
le reste à 0 ; l'ET0 est affichée « Information · hors calcul » ; aucune
donnée modifiée ; point 4 fermé par le porteur le 10 octobre 2026.

Décision du porteur de projet du 18 septembre 2026 : l'ET0 est une information
d'aide à la décision, elle n'entre pas dans le calcul du besoin. C'est ce
qu'écrivent les sections 10 et 11 du cahier des charges. Correction d'une règle
existante, pas une fonctionnalité ; à réaliser en premier, avant la recette 3.4
qui s'appuie sur les besoins.

Contenu :

- `lib/irrigation-needs.ts` : la demande de la semaine devient l'objectif
  applicable, sans plafonnement par l'ET0 ; une ET0 absente ne rend plus le
  besoin incalculable, elle est seulement signalée comme partielle.
- Le champ « demande retenue » disparaît du modèle et de l'écran, l'objectif
  suffit ; le déficit relatif et le contrôle du remplacement manuel se
  rapportent à l'objectif.
- `app/irrigation/irrigation-needs-dashboard.tsx` : ET0 affichée comme
  information, explicitement hors calcul, avec ses dates manquantes.
- `docs/irrigation-needs-contract.md` : formules réécrites ;
  `docs/DECISIONS.md` : décision D-010.
- Aucune migration : les valeurs dérivées ne sont pas stockées et les
  remplacements manuels existants restent valides.

Effet attendu au champ : en semaine fraîche ou pluvieuse, le besoin affiché
remonte au niveau de l'objectif au lieu d'être réduit à l'ET0 ; en semaine
chaude, rien ne change.

Preuve de fin : tests réécrits avant le code (le test « la demande retenue
reste le minimum entre ET0 et objectif » devient « l'ET0 n'intervient pas dans
la demande », le cas de référence 25 mm avec ET0 19,2 attend désormais 25 mm,
une ET0 absente laisse le besoin calculable) ; `pnpm check` et compilation ;
recette sur le site privé sur une semaine où l'ET0 est inférieure à
l'objectif ; registre d'état, journal des changements et décisions à jour.

### 3.4 — Clôture (✅)

Aucune fonctionnalité nouvelle : il ne restait que la recette utilisateur sur le
site privé, avec les données réelles de la ferme. **Close le 25 septembre 2026,
entièrement passée, sans un seul défaut bloquant.** Le protocole, ligne par
ligne, est dans `docs/recette-3.4.md` ; la roadmap ne le recopie pas.

**Partie A — synchronisation météo automatique : close le 21 septembre 2026.**
Lignes A1 et A4 réussies deux matins consécutifs à 06:15, sans action du
porteur ; ligne A2 en échec le premier matin, corrigée (PR #46) et revérifiée
le 21. Le point ouvert 2 du registre d'état est fermé. La ligne A5,
conservation d'une pluie saisie au pluviomètre à l'arrivée de la réanalyse du
même jour, est vérifiée le 28 septembre sur la version déployée : 5 mm mesurés
retenus, la réanalyse du même jour valant 0 mm.

**Partie B — faisabilité et répartition : close le 24 septembre 2026, aucun
défaut.** Vingt vérifications sur vingt-deux passent, B1 à B5 et C ; B2.2 et C2
n'ont pas de cas à observer sur cette ferme cette semaine. L'arbitrage manuel
se comporte exactement comme spécifié, y compris sur les points délicats : même
fraction du besoin pour chaque planche retenue, reliquat redescendu aux
priorités inférieures quand rien n'est retenu, décision conservée après
rechargement, et allocations remises à zéro dès qu'un changement de priorité
rend la décision caduque — avec le message « L'ancien arbitrage Haute n'est
plus applicable ; les exclusions ne seront pas réactivées automatiquement ».

Les constats ont été relevés par l'assistant dans le navigateur du porteur, qui
lui en avait donné l'accès et l'autorisation de modifier les données, le
logiciel n'étant pas encore en service opérationnel. Deux écarts au protocole
sont motivés dans `docs/recette-3.4.md` : la pénurie a été créée en vidant
temporairement la réserve et en rendant le forage indisponible, les planches de
24 m² de cette ferme ne pouvant pas produire de pénurie par un besoin manuel
réaliste ; et les deux planches ont été montées en priorité haute, faute de
quoi il n'existait aucune priorité inférieure à observer. Tout a été remis en
état et vérifié après rechargement.

**Ligne B6 — close le 25 septembre 2026.** Sa part mesurable est passée au
parcours automatisé P7, qui provoque la pénurie sur les données de
démonstration et vérifie aux deux largeurs la mise en page, l'absence de
débordement et des cibles tactiles d'au moins 44 px. Le reste — le geste sur
l'appareil, que rien n'émule — a été constaté par le porteur sur son propre
téléphone, sur une pénurie réelle provoquée à sa demande puis rétablie :
1,00 m³ disponible pour 54,645 m³ de besoins et 164 cases « Servir ». **Le
point ouvert 1 est fermé et la recette 3.4 entièrement passée.**

Trois constats annexes non bloquants sont consignés en D de la recette : 139
planches sur 164 sans chaîne hydraulique définie, une incohérence de format de
date dans l'en-tête, et l'absence de tout parcours navigateur sur l'écran
d'arbitrage.

Le premier est **réglé le 24 septembre 2026** : le matériel réel de la ferme a
été saisi avec l'outil existant, sans modification de code, et la couverture
confirmée est passée de 15,44 % à **100 %**, zéro planche sans chaîne sur 164.
Le moteur de planning 3.5 travaillera donc sur une ferme entièrement raccordée.
Corrigé le même soir sur relecture du porteur : les serres sont en aspersion,
non en goutte-à-goutte.

Le troisième est **réglé le 25 septembre 2026** par le parcours P7, qui couvre
désormais l'écran d'arbitrage aux deux largeurs. **Reste le second**, les deux
formats de date mêlés dans l'en-tête, **corrigés le 25 septembre 2026**.
L'écran de placement a reçu son parcours le même jour (P8) : plus aucun écran
signalé n'est sans filet, et la dette de la recette 3.4 est soldée.

Deux défauts mineurs de plus, relevés en corrigeant l'équipement des serres et
consignés en D de la recette, **tous deux corrigés le 25 septembre 2026** :
archiver un matériel affichait « Ce matériel est introuvable » alors que
l'archivage réussissait, et les matériels archivés restaient
comptés dans « positionnés ».

Et un protocole nouveau, `docs/recette-materiel-reglages.md`, ouvert à la
demande du porteur : **modifier les réglages d'un matériel déjà posé**. La
capacité existe et fonctionne, vérifié le 24 septembre, mais ni recette ni
parcours navigateur ne l'éprouvaient. La vérification décisive reste à faire :
qu'une modification de réglage ne réécrive pas une irrigation déjà enregistrée
(D-006).

Preuve de fin : compte rendu de recette daté dans `docs/recette-3.4.md`, points
ouverts 1 et 2 fermés dans `ETAT_DU_PROJET.md`, aucun défaut bloquant restant.

### 3.1 bis — Mesure et historique du débit des ressources (✅ close le 25 septembre 2026)

Contrat `docs/resource-flow-contract.md`, écrit avant le code. Quatre décisions
du porteur y sont consignées : durée d'arrêt saisie à la main ; **une mesure ne
change jamais la référence toute seule, un bouton « Mettre à jour le débit de
la ressource » placé sous le résultat l'applique** ; le débit appliqué remplace
le débit nominal ; un index qui recule est refusé sauf changement de compteur
déclaré.

Précision apportée par le contrat : c'est le **débit en fonctionnement** qui
fait référence, parce que les projections multiplient le débit par les heures
de disponibilité.

La place du bouton est le point important. Le cahier des charges prévoyait une
promotion après validation explicite ; l'objection était qu'une validation
séparée s'oublie, laissant la faisabilité tourner sur un chiffre périmé alors
que la vraie valeur est déjà saisie. Placer la décision **au moment de la
mesure**, en un geste, lève l'objection sans retirer la décision au porteur.
Le même bouton reste disponible sur toute mesure de l'historique, pour un
relevé fait au forage sans réseau.

Cahier des charges, section 16. Relevés manuels d'un compteur de ressource
(date et heure, index en m³, durée d'arrêt éventuelle entre deux relevés) ;
calcul automatique du volume produit, de la durée écoulée, du débit moyen et du
débit moyen en fonctionnement ; historique et graphique des variations
saisonnières ; promotion d'un débit mesuré en débit de référence des projections
après validation explicite, avec conservation des anciennes valeurs.

Contenu : module de domaine pur pour les calculs, révisions de débit
historisées dans la persistance (sur le modèle des révisions de limite déjà
présentes), saisie pensée pour le smartphone au forage.

Réalisée en cinq PR les 21 et 22 septembre 2026. PR 1 le contrat ; PR 2
`lib/domain/resource-flow.ts` et ses quatorze tests ; PR 3 la migration 0015,
le dépôt `db/water-resource-flow-repository.ts` et ses treize tests
d'exécution ; PR 4 le panneau de saisie, le graphique, les actions et le
cinquième parcours navigateur ; PR 5 la clôture et le protocole de recette.
454 tests et quatorze vérifications navigateur aux deux largeurs.

**La recette réelle**, `docs/recette-3.1bis.md` : vingt-six vérifications sur
le forage de la ferme. C'est la seule partie que ni les tests ni les parcours
ne peuvent faire à la place du porteur — aucun d'eux n'a jamais lu un compteur.

Le porteur a relevé son compteur quatre fois, les 11, 15, 19 et 24 septembre
2026, appliqué la mesure du 24 comme référence, et jugé le résultat correct.
Les vingt-six lignes ont été relues sur la version déployée le 25 septembre :
vingt-quatre sans défaut, chaque chiffre affiché recalculé, et les cas que le
porteur ne pouvait pas provoquer — refus d'index, changement de compteur,
limite de prélèvement — provoqués par des relevés de contrôle puis supprimés.

Les deux autres lignes tenaient à une seule cause : le champ « date et heure »
ne porte pas de fuseau, et l'action qui enregistre le relevé tourne dans le
Worker, en UTC. Un relevé fait à l'instant était donc daté deux heures plus
tard et refusé comme daté dans le futur ; un relevé plus ancien était
enregistré deux heures trop tard. Corrigé le jour même. Le porteur a
essayé le geste avant que la correction ne soit en ligne et en a révélé deux
autres, d'écran ceux-là : le refus s'affichait six cents pixels au-dessus du
bouton, et le formulaire effaçait l'index même quand il refusait — le relevé
semblait pris, puis perdu. Les trois sont corrigés, et les deux lignes qu'ils
tenaient en échec ont été revérifiées sur la version déployée le 25 septembre
à 21:39. **Aucun test ni parcours ne pouvait trouver le premier** : ils tournent tous sur une machine à l'heure de la
ferme, où serveur et navigateur partagent le fuseau.

Une sixième PR est ajoutée à la demande du porteur le 22 septembre 2026 : le
**suivi des consommations**, c'est-à-dire le volume réellement sorti de la
ressource, cumulé par période et comparé à la limite de prélèvement autorisée.
Le volume est cumulé par mois civil, avec un total et, quand une limite est
active, la part qu'il occupe dans le volume autorisé — présentée comme une
enveloppe et non comme une preuve de conformité, une limite journalière pouvant
être dépassée un jour sans que le total du mois le montre.

Ajout du 25 septembre 2026, après la clôture : le bouton **« Corriger »** sur
chaque ligne du tableau des relevés. Le contrat le promettait depuis le
21 septembre — un relevé est une lecture, et une lecture fautive se corrige —
et la persistance savait le faire ; seuls manquaient l'identifiant du relevé
dans l'action et le bouton dans l'écran. L'écart s'est vu en ressaisissant les
quatre relevés du forage, faute de pouvoir les corriger.

Preuve de fin, **réunie le 25 septembre 2026** : tests unitaires reprenant
l'exemple du forage à 1,125 m³/h ; tests de persistance (Q2) sur l'isolation et
l'historisation ; parcours navigateur P5, qui éprouve désormais aussi un relevé
refusé ; recette réelle sur le forage de la ferme, close le 25 septembre ;
contrat `docs/` et registres à jour.

### 3.5.0 — Cadrage métier et agronomique du planning (✅ validé le 29 septembre 2026)

Étape sans code. Produit `docs/planning-contract.md` et des décisions
`D-0xx`. Le moteur ne démarre pas tant que ce contrat n'est pas validé par le
porteur de projet, qui a choisi le 18 septembre 2026 d'en être lui-même le
validateur agronomique. Le contrat est rédigé pour lui : langage non
technique, exemples chiffrés issus de la ferme, et pour chaque règle
discutable un réglage plutôt qu'une constante.

Questions à trancher :

- **Rôle de l'ET0.** Tranché le 18 septembre 2026 : l'ET0 est une information
  d'aide à la décision et n'entre pas dans le besoin. La correction du code de
  la 3.3 est la sous-tranche 3.3.1 ; le moteur reprend le besoin ainsi corrigé.
- **Objet planifié.** Une proposition de planning est une irrigation au sens
  de la 2.7 : matériel, réglage, emplacement, quantité, créneau. Confirmer que
  la validation d'une proposition crée une irrigation planifiée ordinaire, et
  que le planning n'introduit pas un second modèle d'événement.
- **Priorités et pénurie.** La 3.3 gère des priorités manuelles à trois
  niveaux et la 3.4 un arbitrage manuel explicite. Décider si le moteur
  reprend ces règles telles quelles, et comment il arbitre entre satisfaire
  partiellement toutes les cultures, satisfaire totalement les prioritaires
  ou reporter (section 27 du cahier des charges).
- **Contraintes opposables.** Liste fermée des contraintes que le moteur ne
  franchit jamais : limite journalière, volume minimum de sécurité des
  réserves, débit des pompes, incompatibilités de simultanéité, disponibilité
  des ressources, restrictions réglementaires.
- **Statuts.** Proposé, validé, réalisé restent trois états distincts ; la
  replanification produit une nouvelle proposition et ne réécrit jamais un
  événement réel.
- **Horizon et rythme.** Semaine lundi-dimanche, recalcul quotidien après la
  synchronisation météo, recalcul à la demande.
- **Explicabilité.** Chaque créneau proposé porte sa justification : besoin
  restant, priorité, contrainte limitante, hypothèse météo utilisée.
- **Scénarios de recette.** Jeux de données réalistes issus de la ferme, dont
  au moins un cas de pénurie, un cas de restriction et un cas de pompe saturée.

Preuve de fin : contrat relu et validé, décisions ajoutées à `DECISIONS.md`,
scénarios de test rédigés avec leurs résultats attendus chiffrés.

**Avancement, 29 septembre 2026 — contrat écrit, en attente de validation.**
`docs/planning-contract.md`, rédigé pour le porteur avec les chiffres relevés
sur la ferme le jour même (forage 0,511 m³/h, réserve de 60 m³ à 30 m³, pompe
8 m³/h, 79,2 m³ à planifier pour la semaine). Il répond aux huit questions du
bloc ci-dessus : l'ET0 hors dose (D-010) ; une proposition validée est une
irrigation planifiée 2.7, sans second modèle, les propositions vivant dans un
registre versionné par calcul ; les priorités et l'arbitrage 3.4 repris tels
quels, avec une conduite en pénurie réglable parmi les trois du cahier des
charges ; une liste fermée de contraintes opposables ; cinq statuts de
proposition et les trois de la 2.7, une proposition validée n'étant jamais
modifiée sans confirmation ; semaine lundi–dimanche, recalcul quotidien après
la météo, à la demande et sur événement ; une justification par créneau et la
liste de ce qui n'a pas été placé ; onze scénarios chiffrés. Douze réglages
avec valeur de départ — pluie prévue, doses, plages horaires, pénurie, report,
dose d'un matériel collectif — et douze questions à trancher, chacune avec une
recommandation. **Le soir même, le porteur tranche onze des douze questions
(D-024)** : pluie prévue à 100 % sauf sous abri, attente d'une pluie de plus
de 5 mm, dose d'une rampe au besoin le plus élevé, goutte-à-goutte d'abord,
au plus tôt, plages horaires réglables à l'écran, prioritaires d'abord puis
part égale, pas de report, un arrêté est une limite en m³/jour déjà modélisée
par la 2.8, validation une par une, par jour ou par semaine, aucun indicateur
à ajouter — des algorithmes de besoin par stade pourront un jour remplacer
l'objectif à l'entrée de la 3.3. Après explication, les doses sont
tranchées le soir même aux valeurs proposées ; les scénarios reçoivent leurs
valeurs exactes. **Le cadrage est validé en entier ; le moteur commence.**

### 3.5 — Moteur de planning hebdomadaire

Module de domaine pur, déterministe, sans dépendance à l'interface ni à la
base. Entrées : besoins 3.3, disponibilités et arbitrages 3.4, pompes et
contraintes 3.2, ressources 3.1, limites 2.8, météo 2.8. Sortie : propositions
de créneaux du lundi au dimanche avec justification, déficit résiduel explicite
par planche et par jour, jamais masqué. Persistance des propositions versionnée,
distincte de l'historique réel.

Preuve de fin : tous les scénarios de 3.5.0 verts ; invariants testés en
propriété (aucune proposition ne dépasse une contrainte opposable, la somme des
volumes proposés respecte la limite journalière, un déficit annoncé égale
exactement le besoin non couvert) ; calcul d'une semaine complète sur les
données de la ferme dans le budget du test de performance, garde de
complexité et non mesure de confort (D-027, le 4 octobre 2026, deux
secondes ; 500 ms depuis D-031, le 8 octobre 2026, le point 28 ayant ramené
le calcul à 101 ms sur la CI) ; tests de persistance Q2 ; contrat et
registre à jour.

**Avancement, 29 septembre 2026 au soir — première PR ouverte : le domaine
du moteur.** `lib/domain/planning/` : les réglages R1 à R12 validés (D-024),
les plages horaires qui passent minuit, la demande par planche — le reste à
placer de la 3.3, la part réglable de la pluie prévue, le jour d'après une
pluie annoncée, le matériel qui sert en premier —, l'eau et les pompes dans le
temps — la réserve heure par heure avec ses apports du forage, la ressource
directe, la pompe qui se partage, la limite journalière jour par jour —, la
pénurie selon les trois conduites et l'arbitrage 3.4, puis le placement :
priorité, déficit relatif, dose maximale, dose minimale sauf le dernier jour,
espacement, plage, capacité de pompe, niveau de réserve, limite, avec la
justification de chaque créneau et le motif de chaque manque. Treize tests :
les scénarios du contrat avec leurs valeurs exactes — 15 mm en 2 h 15 puis
5 mm en 45 min sur le bloc 2, tunnel 2 en 45 et 15 min, gag1 26 min, gag2 deux
fois 43 min —, la pluie prévue, le manque d'eau sous les trois conduites, la
restriction, la pompe saturée, l'arrosage partiel, le dernier jour, le
matériel sans pompe, la planche sans objectif ou sans matériel, l'arbitrage,
le déterminisme, deux cents semaines tirées au hasard sous invariants, et une
semaine de 138 planches calculée en 330 ms. **Fusionnée le soir même
(#109).**

**Seconde PR, 29 septembre 2026 — le registre et le service.** Migration
additive `0017` : les réglages et leur journal, les calculs, les
propositions avec leurs cinq statuts et leurs contraintes en base. Le dépôt
enregistre un calcul et ses propositions en un seul lot, remplace les
propositions encore proposées du calcul précédent, garde les décidées, et
décide d'une proposition — validée avec son irrigation planifiée, ou
refusée — une seule fois et pour son seul propriétaire. Le service assemble
les entrées réelles — irrigations de la semaine toutes saisons, météo sans
actualisation, eau, pompes, matériel, limites, réglages, calcul précédent,
arbitrage validé — et fait tourner le moteur. Sept tests de persistance :
réglages enregistrés, journalisés, refusés quand absurdes, cache invalide
ramené aux valeurs de départ ; calcul enregistré puis remplacé, décision
unique, isolation, statut « expirée » à la lecture, créneau vide et statut
inconnu refusés par la base ; le service sur une ferme de test en base —
deux créneaux de 10 mm à 24 h d'écart, 0,6 m³ chacun, lus tels quels ; un
second calcul qui remplace les proposées et garde la validée, dont
l'irrigation planifiée réduit le besoin ; un calcul vide sans objectif, avec
le motif. Trouvé et corrigé au passage : le fournisseur météo utilisait une
propriété de paramètre TypeScript que Node ne sait pas retirer, ce qui
rendait tout service qui lit la météo intestable sous Node. **Fusionnée le
soir même (#110).**

**Troisième PR, 29 septembre 2026 — les actions, la validation et le recalcul
quotidien.** La validation d'une proposition
(`lib/services/planning-validation-service.ts`) crée une irrigation planifiée
ordinaire par le circuit de « Planifier » : couverture recalculée et comparée
à la proposition, pompe vérifiée par la 3.2, limite journalière vérifiée par
la 2.8, volume inconnu sous limite refusé, irrigation créée puis proposition
marquée validée avec l'identifiant de l'irrigation ; expirée, remplacée,
décidée ou d'un autre propriétaire : refus sans rien créer. Le refus d'une
proposition ne décide qu'une fois. Les actions serveur
(`app/irrigation/planning-actions.ts`) : calculer, lire, régler, valider
une, plusieurs ou toutes les propositions données — chacune avec sa réponse,
un refus n'arrêtant pas les suivantes —, refuser ; propriétaire de la
session, saison vérifiée. Le recalcul quotidien suit la synchronisation
météo du matin dans la même route interne, exploitation par exploitation,
un échec journalisé sans nommer personne. Pour que la validation passe par
la même garde que « Planifier » et se teste sous Node, la garde de la limite
journalière à la création est déplacée dans un service, l'action l'important
d'où elle l'importait ; et le résultat de création d'une irrigation nomme
désormais l'irrigation créée. Quatre tests de persistance : validation avec
pompe, montants et lien ; pas deux fois ; refus expiré, remplacé, autre
propriétaire, réglage changé ; limite journalière qui garde la validation
comme elle garde « Planifier » ; liste des exploitations du recalcul. Les
actions ne sont encore appelées par aucun écran : c'est la 3.6. **Fusionnée
le soir même (#111).** Le moteur est développé ; sa preuve de fin demande
encore la recette réelle sur une semaine de la ferme, avec l'écran de la 3.6.

**Recette réelle, 29 septembre 2026 au soir** (`docs/recette-planning.md`),
sur la version déployée, semaine du 28 septembre : 60 propositions en
quatre secondes depuis l'écran. Ce qui est juste, vérifié à la main : les
goutte-à-goutte (10 mm en 43 min, 0,48 m³, puis 7,2 mm 24 h plus tard), les
rampes de serre (15 mm en 1 h 30, 3,84 m³, puis 5 mm ; le tunnel 1 à 10 mm
après l'aspersion du matin, retenu par l'espacement puis par la pompe), la
pompe (7,68 puis 7,33 et 7,35 m³/h, jamais plus de 8, quatre rampes de bloc à
la fois), la réserve (de 0 à 57 m³, jamais sous le minimum ni au-dessus de
60), les plages, une plage qui passe minuit rangée sous son jour. Ce qui ne
va pas, au jugement du porteur : les rampes de bloc au réglage « 5 planches »
arrosent à 7,5 mm/h au centre et 2 mm/h au bord ; la règle R11 (D-024,
point 4) prend pour référence une planche de bord — à besoin égal, la
première par ordre de nom —, la rampe s'arrête à 2 h quand le centre atteint
R5, et le moteur revient chaque nuit pour le reste du bord : 60 mm au centre
pour 17,2 demandés, 130,956 m³ proposés pour 84,178 m³ demandés, réserve
projetée à 0 dès vendredi, et les blocs 3, 8 et fleurs 3 sans créneau parce
que leur première planche, atteinte à 1,5 mm/h par la rampe voisine, tombe
sous l'espacement R7 chaque nuit. 🔶 **Décision demandée** : R13, la part
du débit nominal d'un matériel en dessous de laquelle une planche ne
commande pas l'arrosage (ni référence de dose, ni R6, ni R7 ; eau reçue
comptée ; reste affiché « portée du matériel insuffisante »), 50 % proposé.
Deux défauts d'explication, à corriger avec R13 : le motif « temps de
pompage insuffisant » mis par défaut quand aucune plage ne reste, même par
espacement ; le niveau projeté de la réserve affiché au moment du placement
et non à la fin du plan (57 m³ dimanche à côté de 0 m³ vendredi). Le moteur
n'est pas recevable sur cette ferme avant la décision et une seconde
recette ; l'écran, lui, a tenu.

**R13 tranchée le 29 septembre 2026 au soir (D-025), PR de la portée
ouverte dans la nuit.** Contrat d'abord : R13 dans les réglages, un cas
limite, la note « La portée » et la décision 13. Dans le moteur
(`demand.ts`, `engine.ts`) : chaque planche arrosée par un matériel
*commande* ou non selon la part R13 du taux le plus fort ; le matériel qui
sert une planche se choisit parmi ceux qu'elle commande, sinon « portée du
matériel insuffisante » ; la planche la mieux arrosée qui garde un besoin
fixe la dose, à taux égal le besoin le plus élevé (R11) ; R6 et R7 ne
comptent que les planches qui commandent, pour les propositions comme pour
les irrigations réelles ; un reste sans cause reçoit son vrai motif —
portée, dose sous le minimum, ou pompe — ; « espacement » et « plus de
plage » remplacent le « temps de pompage » mis par défaut ; le niveau
projeté de la réserve se relit sur le plan fini, ce qui a révélé et corrigé
un accesseur qui rendait l'heure du minimum au lieu du niveau. Réglage R13
à l'écran, dans le pli des réglages ; un réglage enregistré avant R13 prend
sa valeur de départ à la lecture. Cinq tests de la portée sur les chiffres
de la ferme (`tests/planning-reach.test.ts`) : une rampe à profil tourne une
fois pour son centre, 3,648 m³ en 2 h ; le débordement de 1,5 mm/h sur le
bloc voisin ne bloque plus sa rampe, réel ou proposé ; sans plage restante,
le motif dit l'espacement ou la fin de la semaine ; le niveau projeté est
celui du plan fini ; la part se valide et décide qui commande. Les treize
tests du moteur et les deux cents semaines d'invariants passent inchangés.

**Seconde recette réelle, le même soir à 21 h 20, PR #114 déployée.** Sur
les mêmes données que la première, réserve à 30 m³ laissée telle quelle pour
comparer : 49 propositions, 69,243 m³ au lieu de 130,956, budget « 92,661 m³
mobilisables pour 70,72 demandés, servi 100 % », temps de pompage manquant
à zéro, 99 planches non servies toutes chiffrées — 72 « portée du matériel
insuffisante », 27 « sous la dose minimale » —, calcul en 3 s. Le bloc 10 a
son unique créneau de 2 h à 15 mm et 3,648 m³ ; chaque bloc de même ; les
blocs 3, 8 et fleurs 3 sont servis la première nuit ; pompe jamais au-dessus
de 8 m³/h, plages et espacement tenus. Mais le rejeu à la main des 49
créneaux sur la réserve retrouve les niveaux affichés jusqu'à 4,15 m³
mercredi 00 h 51, puis la réserve est à sec à 01 h 25 et le plan tire
21,12 m³ qui n'existent pas jusqu'à 06 h 42 — sept rampes et douze
goutte-à-goutte affichés « 0,00 m³ projetés » — pendant que le résumé dit
« Manque d'eau 0,00 m³ ». Cause lue dans `supply.ts` : le niveau est borné à
zéro à chaque rupture avant d'être comparé au minimum de sécurité, qui vaut
0 sur la ferme ; le manque vaut donc toujours 0, et le test d'invariant lit
le même niveau borné. Le contrat, lui, est clair : « pas 40 m³ la première
nuit ». **Sa preuve de fin attend une correction** — niveau affiché borné,
faisabilité jugée sur le niveau non borné par zéro du début du créneau à la
fin de l'horizon, test sur les chiffres de la ferme qui échoue d'abord,
invariant rejoué sans la borne — **puis une troisième recette.** Détail dans
`docs/recette-planning.md`.

**Avancement, 2 octobre 2026 au soir.** La garde est corrigée (PR #125,
fusionnée et déployée le 3 octobre) : la projection qui juge est bornée par la
capacité seule et court du début du créneau à la fin de l'horizon ; un créneau
qu'attendre l'apport ne sauve pas est raccourci par bissection à la plus
longue durée que la réserve accepte, sinon refusé ; le niveau affiché reste
borné par zéro. Le test des chiffres de la ferme — 30 m³, 0,511 m³/h,
minimum 0 — échouait avant la correction, 48,51 m³ tirés la première nuit pour
39,78 disponibles, et passe après ; l'invariant est rejoué sans la borne. Au
passage, une carte validée ou refusée relue avec un calcul plus récent porte
la date de son calcul. Règle précisée dans `docs/planning-contract.md`
(point 5 « L'eau », note « La garde de la réserve »). **Reste la troisième
recette** : attendu, les vagues des blocs décalées aux nuits suivantes au
rythme du forage.

**Troisième recette réelle, 5 octobre 2026, sur la version déployée**
(`docs/recette-planning.md`, « Troisième recette »), dans le navigateur du
porteur, précédée d'une lecture seule le 4 octobre. Le recalcul du matin et
le lundi d'une nouvelle semaine sont constatés : plans « recalcul du matin »
de 06 h 15 les 4 et 5 octobre, celui du 5 sur la semaine nouvelle, 37
créneaux, 38,26 m³, 73 planches non servies toutes chiffrées, budget
« 112,62 m³ mobilisables pour 36,716 demandés ». Les 37 créneaux rejoués à
la main sur la réserve retrouvent les niveaux affichés à 0,02 m³ près, de
25,619 m³ lundi minuit à 59,997 dimanche, jamais sous 0 ni au-dessus de
60 ; « Manque d'eau 0,00 m³ » est vrai cette fois ; la pluie prévue de
mercredi et jeudi, au-dessus de R3, est laissée passer ; la pompe ne dépasse
jamais 8 m³/h ; R6 et R7 tiennent. Le recalcul à la demande prend 1,99 puis
1,90 s depuis le navigateur ; le refus et la carte d'un calcul antérieur
datée (PR #125) sont vérifiés. Mais la semaine ne met pas la réserve en
pénurie : **la garde (point 19) n'est prouvée que par le test des chiffres
de la ferme**, à constater sur une semaine sèche ou avec une observation
basse de la réserve, sur le mot du porteur. Cinq constats au jugement du
porteur (points ouverts 29 à 33) : la météo actualisée à l'ouverture de la
page a porté la pluie prévue à 15,7 mm, le reste brut de plein champ sous
le seuil de 5 mm, et les 26 créneaux de plein champ ont disparu du plan
recalculé sans trace ; la réserve part de l'observation du 25 septembre
prise telle quelle, sans l'apport des dix jours écoulés ; une proposition
refusée est reproposée à l'identique, contre la lettre du contrat ; le
réglage R1 n'agit pas, le calcul se faisant à 06 h 15 ; deux motifs
d'explication inexacts. **Le moteur fait ce que le contrat dit sur cette
semaine ; sa clôture est au jugement du porteur.**

**Quatrième recette réelle, 5 octobre 2026 au soir, la pénurie fabriquée**
(`docs/recette-planning.md`, « Quatrième recette »), sur le mot du porteur —
données expérimentales, à remettre en état —, dans son navigateur, sur la
version déployée. Observation de la réserve à 25 m³, puis six calculs à
l'attendu écrit avant : forage indisponible, minimum de sécurité à 20 puis
40 m³, limite de prélèvement du forage à 10 m³/jour, limite journalière
d'irrigation à 10 m³/jour du mardi au dimanche (scénario 4 du contrat), R2 à
0 % pour ramener le plein champ dans le besoin ; ferme remise en état, le
recalcul final retrouvant le plan du départ. La garde tient sur la ferme :
jamais sous le minimum, 0,001 m³ quand il vaut 0, 20,00 et 40,00 exactement
quand il est relevé ; le stock consommé au litre près ; les créneaux
raccourcis ou décalés à l'heure exacte où l'apport comble le manque ; les
vagues décalées aux nuits suivantes au rythme du forage, ce que la recette
attendait ; le budget stock − minimum + apport, plafonné par la limite de
prélèvement ; la part égale R9 comme cible ; la limite journalière comme règle
forte, aucun jour limité au-dessus de 10 m³. **Le point 19 est fermé.** Le
porteur a tranché les points 29 (le logiciel expose les faits annoncés,
l'utilisateur décide, D-028), 30 (observer la réserve avant de se fier au
plan) et 32 (R1 retiré, D-029, PR ouverte le soir même). Trois constats
nouveaux, points 34 à 36 : le temps de calcul sur le site varie de 3 s à plus
de 45 s pour le même état ; sous limite journalière, la coupe est nommée
« stock et ressources insuffisants » et la cible ignore le lundi sans limite,
contre le scénario 4 ; la part égale est une cible, la dernière planche
examinée reçoit 0 % quand les autres ont 30 %, et « Manque d'eau » ne vaut pas
« demandés moins placé ». Le point 31 est tranché le soir même (D-030) : le
créneau refusé est exclu pour le reste de la semaine, le contrat est corrigé,
le moteur lira les refus dans la 3.7. **La clôture de la 3.5 reste au jugement
du porteur, les points 31 (moteur à faire), 33, 35 et 36 ouverts à son contrat
ou à son écran.**

**8 octobre 2026** : les quatre PR du 5 octobre (#135 à #138) fusionnées par
le porteur vers 21 h et déployées, déploiement vérifié. Recette du retrait de
R1 sur la version déployée, dans le navigateur du porteur : sur ordinateur, le
pli « Réglages du planning » ouvert d'un clic, dix-neuf champs R2 à R13, aucun
champ R1, la note du recalcul du matin affichée, un résumé sans heure ; à
390 px, rendu dans un cadre de 390 px inséré dans la page, la fenêtre
maximisée ayant ignoré le redimensionnement, note lisible et aucun débordement
horizontal ; point 32 fermé, constat de l'assistant. Point 28 fermé : 101 ms
sur la CI, budget du test ramené à 500 ms (D-031, PR #144 fusionnée et
déployée le soir même).

**9 octobre 2026** : sur la liste des points en attente de son jugement, le
porteur tranche d'un coup — point 36, fraction réservée à chaque planche en
pénurie (D-037) et écart du manque d'eau expliqué à l'écran sans changer le
calcul (D-038) ; point 40, historique aligné sur le jour de pose de l'objectif
(D-039) ; points 33 et 35 à corriger ; clôture de la 3.5 après les points 33,
35 et 36. Points 33 et 35 corrigés le jour même (PR #156 fusionnée et déployée
le jour même) : la contrainte limitante nomme les matériels qui tenaient la
pompe au départ voulu ou la prennent à la fin, lus au moment du conflit et non
une milliseconde avant le départ ; le motif du moment reste celui qui a fixé
le jour, l'espacement l'emportant sur la pluie ; la coupe sous limite
journalière porte le motif « limite journalière » et le résumé le dit, et la
limite ne borne plus le budget de la semaine dès qu'un jour de l'horizon est
sans limite. Contrat précisé avant le code, quatre tests du moteur rouges
d'abord. Le fichier de tests du moteur étant à 594 lignes comptées pour une
limite de 600, la ferme de test passe d'abord dans
`tests/support/planning-fixtures.ts` par une PR de restructuration seule
(`chore/ferme-de-test-du-moteur`, PR #157 fusionnée et déployée le jour même).
Point 36 corrigé le jour même, à sa suite (PR #158 fusionnée et déployée le
jour même) : un registre des parts par chaîne d'eau au budget fini, le créneau
borné à ce que ses parts paient, le débordement pris sur l'eau non attribuée
puis sur les parts de ses propres planches, les parts non reçues libérées en
fin de tour et redistribuées par la conduite ; sous les cartes, une note
chiffre l'écart entre demandé, placé et manque d'eau sans changer le calcul.
Mécanisme écrit au contrat avant le code, trois tests rouges d'abord. Reste,
avant la clôture par le porteur, sa recette du point 36 sur le site, sur la
version déployée — faite le 10 octobre, ci-dessous. Point 40 corrigé le jour
même, hors 3.5 (PR #159 fusionnée et déployée le jour même) : l'historique
compte un objectif à partir de son jour de pose, la règle vivant en un seul
endroit avec le tableau des besoins. Point 34 instrumenté le jour même sur son
mot (PR #160 fusionnée et déployée le jour même) : plutôt qu'une piste moteur,
chaque calcul de la semaine et chaque affichage de la page écrivent leurs
durées par phase, en millisecondes entières, sans identifiant de personne ;
règle au contrat du planning, chronomètre à horloge injectable, deux tests
rouges d'abord ; la lecture est expliquée pas à pas dans
`docs/publication.md`. Journaux lus le soir même par l'assistant dans le
Chrome du porteur, sur son mot : trois recalculs à la demande sur la ferme en
455 à 545 ms de calcul et 498 à 577 ms de ré-affichage, 1,65 à 1,83 s
d'invocation pour 2,3 s vus du navigateur, aucune phase longue ni variable, le
3 s à 45 s non reproduit, tous les instantanés en cache ; 429 d'OTF sur
l'actualisation forcée ; la cause reste à nommer, la piste d'une lecture OTF
en direct au moment du clic à surveiller dans les mêmes journaux ; le porteur
tranche le soir même : attendre une occurrence, aucune correction avant
(registres PR #161 fusionnée et déployée le jour même).

**10 octobre 2026** : recette du point 36 faite sur le site, sur la version
déployée, par l'assistant dans le Chrome du porteur, sur son « reprends le
travail », pénurie fabriquée et données remises en état (cinquième recette de
`docs/recette-planning.md`) : forage indisponible, minimum de sécurité relevé
à 16 puis 20 m³ ; à 50 % puis 28 % de part, les quatre tunnels reçoivent
chacun leur fraction, le dernier examiné — celui qui restait sec le 5 octobre
— compris, la somme des créneaux ne dépasse pas le budget, la réserve s'arrête
exactement à son minimum, la ligne de budget dit la part ; la note du manque
d'eau s'affiche à 28 % pour 0,002 m³ qui sont un résidu d'arrondi des créneaux
à la seconde entière, sous un libellé qui nomme une autre cause : point 41,
tranché l'après-midi, ci-dessous. Trois recalculs en 1,83 à 2,50 s, le 3 s à
45 s du point 34 ne s'est pas produit. La clôture de la 3.5, suspendue aux
points 33, 35 et 36, est au jugement du porteur (registres PR #163 fusionnée
et déployée le jour même).

**10 octobre 2026, après-midi** : point 41 tranché par le porteur (D-040, « je
suis ta recommandation pour le point 41 ») et corrigé le jour même en une PR
`fix/` à part : la note ne paraît, pour l'eau placée à côté en plus ou en
moins, qu'au-delà du résidu d'arrondi des secondes — un centième de millimètre
par planche et par créneau qui l'arrose, au prix de la surface mouillée de
l'application, et au moins un litre — ; le manque pour une autre raison garde
son seuil d'un litre ; calcul du manque, ligne de budget et parts inchangés.
Contrat « Interface » précisé avant le code ; deux tests rouges d'abord, sur
les chiffres de la ferme (quatre créneaux de 2 008 s à 10 mm/h sur 896 m² : la
note doit se taire, et reparaître au-delà des 9 L de résidu) et sur la ferme
de test du moteur (5,12256 m³ de budget pour les tunnels, un résidu de 2 L sur
512 m²) ; contrôles de la branche verts. PR #164 fusionnée à 13 h 15 et
déployée à 13 h 21 ; recette sur le site ci-dessous (registres PR #164).

**10 octobre 2026, 13 h 55, clôture.** Recette du point 41 faite de 13 h 23 à
13 h 34 sur le site, sur la version déployée, par l'assistant dans le Chrome
du porteur (sixième recette de `docs/recette-planning.md`) : la pénurie de T2
du matin refaite à l'identique, forage indisponible et minimum de sécurité à
20 m³, 5,00 m³ mobilisables : mêmes quatre créneaux de 5,6 mm pour 4,998 m³,
même réserve à 20,002 m³ au plus bas, même manque de 12,92 m³, même part de
28 %, et aucune note sous les cartes là où la version du matin écrivait
« l'écart tient à 0,002 m³ de besoin couverts par une eau comptée sur une
surface plus petite que celle de leur propre matériel » ; données remises en
état par l'écran, plan du matin retrouvé, deux recalculs en 1,5 s. Le porteur
tranche, sur quatre questions : point 4 fermé (« Fermer le point 4 »), points
36 et 41 fermés (« Fermer les deux »), point 34 laissé en veille, non
bloquant, à rouvrir à la première occurrence dans les journaux (« Le laisser
en veille, non bloquant »), sous-tranche 3.5 close (« Oui, clore la 3.5 »). Au
regard de la preuve de fin du bloc : les scénarios du contrat et les deux
cents semaines d'invariants verts, le calcul de la ferme à 101 ms pour un
budget de 500 ms (D-031), les tests de persistance Q2, et six recettes réelles
sur la ferme — trois en pénurie fabriquée — dont les constats sont tranchés ;
restent au moteur de la 3.7 la lecture des refus (point 31, D-030) et, en
veille, le temps de calcul du point 34. La 3.7 ne commence que sur le
« vas-y » du porteur (registres PR #165, fusionnée à 14 h 19 et déployée à
14 h 25 le jour même).

### 3.6 — Interface du planning

Vue semaine sur ordinateur et à 390 px, lecture des justifications, conflits
visibles, ajustements manuels (déplacer, réduire, refuser, ajouter), validation
qui crée des irrigations planifiées 2.7. Aucune règle métier dans les
composants : l'interface appelle le moteur et les services.

Preuve de fin : parcours navigateur Q5 étendus au planning ; recette 390 px
sans débordement horizontal ; tests des fonctions pures de présentation ;
aucun fichier au-dessus de la limite de taille fixée en Q3.

**Avancement, 29 septembre 2026 au soir — PR ouverte.** Contrat d'abord :
section « Interface (3.6) » et notes de mise en œuvre dans
`docs/planning-contract.md`. La présentation pure
(`lib/domain/planning/presentation.ts`, cinq tests) : libellés des statuts et
des motifs, semaine en jours à la ferme — une plage qui passe minuit
appartient au jour où elle commence —, résumé, planches non servies,
ajustement d'une proposition (la durée suit la dose au prorata, la fin suit le
début), formulaire des réglages dans les deux sens et son résumé d'une ligne.
L'écran (`app/irrigation/planning/`, feuille `styles/planning.css`) : en-tête
avec le dernier calcul, son déclencheur et les hypothèses ; six cartes de
résumé ; budget d'eau par chaîne ; les sept jours avec leurs propositions,
chacune une carte — créneau, matériel, dose, volume ou « volume inconnu »,
pompe ou « non vérifiée », statut, et d'un clic la justification et les
planches avec leur besoin avant et après — ; « Valider », « Ajuster »,
« Refuser » par proposition, « Valider les N propositions du jour » par jour,
« Valider toute la semaine » ; « Ajouter un créneau à la main » qui ouvre le
formulaire « Planifier » ; la liste « Non placé » avec les motifs ; le pli
« Réglages du planning » R1 à R12 avec l'historique. La page sert le dernier
plan et les réglages avec le reste de ses données ; le plan se relit au retour
de l'onglet, sans recalcul. Le service de validation accepte un ajustement
par les mêmes gardes (un test de persistance de plus) ; deux actions de plus :
validation ajustée, historique des réglages. **Parcours P10** aux deux
largeurs : objectif posé sur la semaine précédente, plage horaire réglée,
plan calculé, justification lue, proposition ajustée à 6 mm puis validée
jusque dans les irrigations à venir, jour validé, proposition refusée, liste
« Non placé », cible tactile, remise en état. Trois gestes sur l'existant :
la mesure de cible tactile de P7 partagée dans le support des parcours, le
formulaire d'irrigation qui écoute la demande « Planifier » du planning, et
P9 qui retrouve sa propre ligne dans l'export — les irrigations annulées de
P10 y passent devant. **Fusionnée et déployée le soir même (#112).**

**Close le 29 septembre 2026 au soir.** Recette réelle sur la ferme
(`docs/recette-planning.md`) : calcul en 4,0 s, ajustement d'une proposition
validé en 2,0 s jusque dans « À venir ou à terminer » (165 L = 5 mm × 33 m²,
note « ajustée »), refus en 0,8 s, annulation en 3,0 s, lecture à 390 px sur
la version déployée sans débordement (document 373 px pour 388), bouton
« Valider » de 44 px. La preuve de fin est faite : parcours P10, 390 px,
tests de présentation, aucun fichier au-dessus de la limite.

### 2.11 — Pose datée et stockage du matériel (✅ close par le porteur le 30 octobre 2026)

Rattachée à la tranche 2, qui a créé le placement du matériel, et placée avant
la 3.7. Constat du porteur, le 27 octobre 2026 : un goutte-à-goutte se pose
pour quelques semaines, s'enlève, se range et se repose ailleurs ; le logiciel
ne connaît qu'une position par saison, sans date, et « Retirer la position »
est refusé dès que le matériel a servi à une irrigation (point ouvert 43).

**Contrat écrit le jour même**
(`docs/equipment-placement-periods-contract.md`, D-043), relu et confirmé par
le porteur le jour même, un message expliquant toujours le refus d'une
validation (règle 14). En bref : la pose a une date de pose et, une fois
retirée, une date de retrait ; un matériel sans pose ouverte est stocké ;
retirer, déplacer ou reposer n'efface rien ; besoins, faisabilité et planning
ne comptent que le matériel posé ; une irrigation planifiée sur un matériel
retiré est signalée, jamais supprimée ; une date se reporte dans le passé,
jamais dans le futur. La règle vaut pour tout le matériel, rampes comprises.

**Place et modèle.** En 16 de l'ordre d'exécution, avant la 3.7. Opus 5.5 ·
Très élevé — pas de règle agronomique nouvelle, mais un changement qui touche
le modèle de données, l'historique, les besoins et le planning à la fois, où
une erreur fausserait l'historique sans se voir. Code en trois PR : domaine,
persistance, calculs et écran ; recette dans le navigateur du porteur en
Sonnet 5.5 · Moyen.

**Avancement.** PR 1 sur 3, fusionnée et déployée le 27 octobre 2026 au soir
(#180) : le domaine (`lib/domain/equipment-placement-periods.ts`) — état
posé, stocké ou jamais posé, contrôle des dates de pose et de retrait, pose
ouverte à un instant, blocage d'une irrigation planifiée et d'une
proposition, messages —, avec treize tests tirés des onze scénarios du
contrat. PR 2 sur 3, ouverte le même soir : l'enregistrement en base —
migration 0018 (dates de pose et de retrait sur la pose courante, registre
des poses en ajout seul), retrait devenu stockage même après une irrigation,
déplacement qui ferme une pose et en ouvre une, irrigation refusée sur un
matériel stocké, irrigation planifiée qui ne démarre ni sur un matériel
stocké ni reposé ailleurs (règle 13) —, onze tests de persistance, et une
correction du domaine : une irrigation en cours se reconnaît à son minuteur.
PR 2 fusionnée par le porteur et déployée le 27 octobre 2026 à 21 h 33 (#181),
quatre jobs verts, migration 0018 appliquée.

Le 29 octobre 2026, sur la recommandation de l'assistant acceptée par le
porteur, la PR 3 est découpée en deux. **PR 3a, les calculs** : une
proposition du planning dont le matériel a été retiré ou reposé depuis le
calcul se refuse avec le message de la règle 14, qui nomme le matériel, la
date du retrait et l'heure du calcul ; une validation de la journée valide les
autres et donne ce motif sur la carte de celle-ci ; et, sur la décision D-044
du porteur prise le même soir, une irrigation planifiée que la règle 13
empêche de démarrer ne compte plus dans les besoins, la faisabilité, le
planning, les réserves, la limite journalière ni la pompe, jusqu'à ce que le
matériel soit reposé au même endroit. Tests : un test du domaine, quatre tests
de persistance et de service, dont les scénarios 6 et 8. PR 3a fusionnée par
le porteur et déployée le 29 octobre 2026 à 22 h 17 (#187), quatre jobs verts.
**PR 3b, fusionnée et déployée le même soir à 22 h 48 (#188)** : l'écran
(états, dates de pose et de retrait, « Retirer (stocker) », « Reposer »,
historique des poses, signal des irrigations planifiées, parcours navigateur
aux deux largeurs) et la saisie après coup sur la pose de son heure (règle 12,
scénario 9), qui a besoin de pouvoir dater une pose dans le passé : écrite
d'abord dans la 3a, elle y refusait une irrigation saisie pour une heure
antérieure à une pose enregistrée le jour même, ce que le parcours P3 a
montré. La 3b ajoute le parcours P11 (retirer, stocker et reposer un
goutte-à-goutte, aux deux largeurs) et adapte P6 et P8 aux nouveaux textes ;
les parcours datent leur pose du 1er janvier de la saison.

**Recette réelle passée le 30 octobre 2026** (`docs/recette-2.11.md`), dans le
Chrome du porteur, sur un matériel d'essai posé, retiré, reposé et déplacé à
des dates choisies puis supprimé, la 2.11 n'effaçant rien : treize
vérifications conformes, ordinateur et 390 px, ferme revenue à l'état de
départ. Le réglage « minimal » des treize rampes était déjà celui de la rampe
bloc 1. Un défaut ancien, sans lien avec la 2.11, trouvé pendant la recette :
une date de début incomplète ou vide ferme la page d'irrigation (point ouvert
44), corrigé le jour même sur le choix du porteur, dans une PR à part (#190),
déployée à 13 h 01. Correction constatée sur le site le jour même, dans le
Chrome du porteur : date de début vidée ou tapée chiffre par chiffre, dans
« Déjà réalisée » comme dans « Planifier », la page reste là ; rien
enregistré. Deux écarts mineurs relevés au passage, sans rien d'enregistré à
tort : le volume estimé à 0 L quand la date ne se lit pas (point ouvert 45) et
le bouton « Planifier l'irrigation » actif sans date (point ouvert 46).
Point 44 fermé par le porteur le jour même. Les cinq PR Dependabot sont
regroupées en une PR le même jour. Le porteur tranche le jour même les points
45 (« il faut marquer inconnu ») et 46 (« rendre le bouton inactif sans
date ») ; tous deux corrigés le jour même. En retirant pour de vrai son
goutte-à-goutte, le porteur voit un retrait daté de la minute même refusé
comme futur, l'horloge de son ordinateur avançant sans doute de quelques
secondes sur celle du serveur (point ouvert 47) : une date en avance de deux
minutes au plus vaut désormais maintenant, corrigé le jour même sur son mot.
Son goutte-à-goutte retiré pour de vrai par l'écran, le porteur ferme le point
43 le jour même. Les corrections des points 45, 46 et 47 sont constatées sur
le site le jour même, dans son Chrome (`docs/recette-2.11.md`) ; l'horloge de
son ordinateur concordait alors avec celle du serveur, si bien que la cause du
point 47 n'est pas confirmée. Le porteur ferme les points 45 à 47 le jour
même. Il close la sous-tranche le soir même (« Ok, vas-y, ferme-la »), sans
constat séparé de la lisibilité sur son téléphone.

Preuve de fin : les onze scénarios du contrat en tests, les tests de
persistance, un parcours navigateur aux deux largeurs, une recette réelle sur
la ferme.

### 3.7 — Suivi d'exécution et replanification

Réaction aux événements réels : irrigation partielle, annulée ou en retard,
pluie observée différente de la prévision, stock corrigé, restriction
nouvelle, besoin modifié. Recalcul, comparaison proposé contre validé,
notification par le Worker Push existant. L'historique réel n'est jamais
modifié. Le moteur lit les décisions du maraîcher : un créneau refusé est
exclu des calculs suivants de la semaine, le besoin placé ailleurs (D-030,
point ouvert 31).

Preuve de fin : scénarios de replanification testés, idempotence d'un
recalcul sans changement, le refus de la rampe du tunnel 4 rejoué en test
(D-030), tests de persistance, parcours navigateur, recette réelle sur une
semaine d'exploitation.

**Cadrage, 30 octobre 2026 au soir.** Contrat `docs/replanning-contract.md`
écrit avant tout code, à partir du contrat du planning, de D-030 et de la
2.11, sur le constat du code de `main` : le plan ne se recalcule que le
matin et à la demande, le moteur ne lit pas les refus, aucune suggestion
n'existe sur un arrosage validé, « en retard » n'existe pas, le Worker de
notification ne connaît que la fin du minuteur. Six questions posées au
porteur avec une recommandation chacune, **toutes tranchées le soir même à
21 h 19 (D-051)** : recalcul automatique sur événement, une proposition
reproduite gardant son identité ; suggestions « Réduire » ou « Annuler » au
seuil de la dose minimale R4 ; restriction posée après coup, réduction
suggérée priorité basse d'abord ; retard à 30 minutes, réglage R14 ; deux
notifications par l'alarme existante du Worker, aucun réglage Cloudflare ;
recette réelle dès la mise en ligne sur son « vas-y ». Le moteur ne gagne
aucune règle agronomique nouvelle : il lit les refus et réutilise ses
propres règles pour la dose utile ; aucun arrosage validé n'est modifié
sans le geste du maraîcher. Découpage en cinq PR : lecture des refus (ferme
le point 31), recalcul sur événement, suggestions, retard et notifications,
écran et parcours P12. Brouillon commencé en Opus 5.5 · Élevé par le choix
du coordinateur, écart signalé au porteur à l'ouverture ; sur son mot à
21 h 04, passage en Fable 5.1 · Très élevé, le réglage de cette ligne, avant
la relecture (D-049). La 2.11 close le soir même, le code commence à son
tour.

**Première PR de code, le 31 octobre 2026.** Après le déplacement sans
changement de la description de la contrainte limitante hors du moteur
(#208, fusionnée et déployée à 02 h 02 ; le moteur comptait 593 lignes de
code pour une limite de 600), le service passe au moteur les créneaux
refusés de la semaine, le placement les évite comme une plage horaire (R8),
le besoin reste entier et se place ailleurs ou se lit « non placé » avec le
motif « créneau refusé » ; le cas de la rampe du tunnel 4 est rejoué en
test, la persistance d'un calcul à l'autre aussi. Aucune règle agronomique
nouvelle, aucune migration, aucun changement d'écran. Le point 31 se ferme
après recette sur le site, sur la version déployée.

**Deuxième PR de code, le 31 octobre 2026.** La lecture des refus fusionnée
et déployée à 02 h 17 (#209). Après chaque événement de la règle 4 —
irrigation planifiée, modifiée, démarrée, saisie après coup, terminée,
partielle, reliquat annulé, annulée ; pluie au pluviomètre ; niveau de
réserve observé, débit appliqué ; limite journalière, objectif, seuil,
priorité ou besoin à la main, arbitrage ; matériel posé, réglage changé,
retiré ; proposition refusée ou validée —, le serveur recalcule le plan de
la semaine courante après sa réponse (`waitUntil`), nomme l'événement dans
l'en-tête (« calculé le … (après la pluie saisie au pluviomètre) »), garde
l'identité des propositions reproduites à l'identique ; deux calculs
croisés ne se détruisent pas, le plus récent fait foi ; un échec laisse
l'événement enregistré et l'écran dit « Plan antérieur à … — le recalcul a
échoué, recalculez ». Migration 0019, additive (`trigger_event`, table
`irrigation_plan_events`, 46 tables). La pause ou la reprise d'un minuteur,
un réglage du planning, la météo et un événement d'une autre semaine ne
font pas recalculer.

**Troisième PR de code, le 31 octobre 2026.** Le recalcul sur événement
fusionné et déployé à 02 h 34 (#210). À chaque calcul, le moteur recalcule la
dose utile de chaque arrosage validé encore à venir, avec les règles du
jour, et suggère : « Annuler » sous la dose minimale R4, « Réduire à X mm »
quand la dose prévue dépasse la dose utile d'au moins la dose minimale,
jamais allonger ; un matériel retiré ou reposé ailleurs fait suggérer
« Annuler » avec la date du retrait ; une limite journalière posée après
coup signale le jour en défaut et fait suggérer de réduire jusqu'à la
limite, priorité basse d'abord. « Garder » tait une suggestion jusqu'à ce
qu'un calcul en fasse une autre (registre `irrigation_plan_suggestion_keeps`,
migration 0020, additive, 47 tables). Les suggestions sont enregistrées
avec le calcul ; rien à l'écran avant la cinquième PR.

**PR 3 bis, le 31 octobre 2026.** Les suggestions fusionnées et déployées à
03 h 01 (#211). Après chaque calcul, le service compare le nouveau plan au
dernier enregistré de la semaine et garde la lecture dans le résumé du
calcul : les propositions apparues, retirées, déplacées ou de dose changée,
appariées par matériel et réglage, la plus proche en heure d'abord ; les
suggestions nouvelles sur les arrosages validés ; les planches entrées dans
« Non placé » ou sorties ; le manque d'eau avant et après. Rien au premier
calcul de la semaine ; les calculs antérieurs se relisent sans réécriture.
Aucune migration : le résumé est déjà un JSON. Le pli à l'écran vient avec
la cinquième PR.

**PR 4a, le 31 octobre 2026.** « Ce qui a changé » fusionné et déployé à
03 h 20 (#212). Une irrigation planifiée non démarrée une tolérance après son
heure est « en retard » ; tout son créneau passé sans démarrage, « non
faite ». La tolérance est le réglage R14, 30 minutes au départ, par
exploitation, avec son historique comme les autres réglages, dans le pli
« Réglages du planning » ; un réglage enregistré avant se lit avec 30, sans
réécriture. Le signal se calcule à la lecture, rien n'est enregistré, le
passage en retard ne lance aucun calcul ; son eau ne change pas — la part du
créneau qui reste à venir, puis plus rien — ; le logiciel n'annule jamais.
Le libellé sur la carte et les notifications viennent avec les PR suivantes.

**PR 4b, le 31 octobre 2026.** Le retard et R14 fusionnés et déployés à
03 h 38 (#213). Deux notifications, et deux seulement, par l'alarme
existante du Worker Push, inchangé : l'arrosage en retard — une irrigation
planifiée reçoit à sa création ou à sa modification une alarme pour son
début plus R14, que le démarrage efface et que l'annulation ou la
modification annule d'abord — et les suggestions du calcul du matin — après
le calcul du matin seulement, une alarme immédiate pour l'exploitation quand
une suggestion non gardée porte sur un arrosage des prochaines 24 heures,
une par calcul, jamais après un geste à l'écran ni après un recalcul sur
événement. Les irrigations planifiées avant cette PR n'ont pas d'alarme de
retard ; un changement de R14 ne touche que les suivantes. Colonne
`late_alarm_due_at` (migration 0021, additive).

**PR 5, le 31 octobre 2026.** Les notifications fusionnées et déployées à
06 h 17 (#214). L'écran, dans la section « Planning de la semaine », sans
réorganisation : le pli « Ce qui a changé depuis le calcul du … », une
lecture ; les suggestions sur les arrosages validés, chacune avec sa raison
et ses deux boutons — « Appliquer » passe par l'annulation ordinaire ou la
modification en mode durée de l'irrigation planifiée, « Garder » la fait
taire jusqu'à un autre calcul — ; le signal « En retard » ou « Non faite »
sur la carte de l'irrigation planifiée dans « À venir ou à terminer », avec
« Recalculer le plan ». Les libellés vivent dans
`lib/domain/planning/follow-up.ts`, testés. Le parcours P12, aux deux
largeurs : une pluie saisie au pluviomètre et le plan recalculé seul, une
proposition refusée et le besoin replacé hors du créneau refusé, une limite
journalière posée après coup et la suggestion « Annuler » appliquée jusque
dans « À venir », la remise en état ; 28 parcours. Reste la recette réelle
sur la ferme, sur le « vas-y » du porteur, avec des événements fabriqués sur
les données expérimentales remises en état (contrat, décision 6) ; la 3.7
se ferme après.

**Recette réelle, le 31 octobre 2026.** L'écran fusionné et déployé à
06 h 39 (#215) ; la recette faite le jour même, de 10 h 44 à 10 h 51, dans le
Chrome du porteur, sur son « vas-y » (`docs/recette-3.7.md`) : le plan se
recalcule de lui-même après chaque événement et nomme son déclencheur, le
pli suit, le moteur lit les refus — le point 31 prouvé sur le site —, les
suggestions « Annuler » sous une limite posée après coup, « Garder » et
« Appliquer » font ce que le contrat dit. Trois défauts au jugement du
porteur, corrections proposées sur son mot : les cartes des arrosages annulés
restées « Validée » et reproposées en double (le plan ne lisait pas l'état
de l'irrigation, défaut antérieur à la 3.7) ; le message « Suggestion
appliquée » qui s'efface avec la suggestion ; « déplacée » à l'identique à la
minute ; et une mesure de pluie saisie qui ne se retire pas, 3 mm restés sur
la ferme. La 3.7 se ferme à son jugement, après ces corrections.

**Les quatre corrections, le jour même.** Sur le mot du porteur (« Oui, les
quatre », 11 h 15), une PR de correction (#220) : la carte d'un arrosage
validé lit l'état réel de l'irrigation — « Annulée », « Réalisée »,
« Partielle » —, le registre joignant l'irrigation à la proposition, une
annulée hors du compte des validées et de leur volume ; le message
« Suggestion appliquée » dans le bandeau de la section, qui reste quand la
suggestion s'en va avec le recalcul ; « Proposition déplacée » jugée à la
minute, comme l'écran montre les heures ; « Retirer la mesure » dans « Pluie
mesurée », qui efface la mesure du jour et fait réanalyser le plan comme une
pluie saisie. Le parcours P12 vérifie la carte « Annulée », « 0 validée » et
le message dans le bandeau. La 3.7 se ferme au jugement du porteur, après sa
lecture sur le site.

**Clôture, le 31 octobre 2026.** La PR #220 fusionnée à 12 h 05 sur le
« vas-y » du porteur et déployée à 12 h 14 ; vérification sur la ferme de 12 h
15 à 12 h 17 dans le Chrome du porteur : les deux cartes des arrosages annulés
lisent « Annulée » et sortent du compte (« 0 validée », 39,52 m³ au lieu de
45,504 m³), les 3 mm fabriqués du 31 octobre retirés par « Retirer la mesure »
(semaine revenue à 0,9 mm, plan recalculé à 12 h 16 « après la pluie saisie au
pluviomètre »), plus aucune ligne « déplacée » à heures identiques, rien
d'autre changé. **La 3.7 close par le porteur le jour même à 12 h 23**
(« vas-y ») ; le point 31 fermé. Deux détails à son œil, non bloquants : le
fond très clair des cartes « Annulée », le champ « Millimètres » qui ne montre
pas la valeur déjà saisie pour le jour choisi. Les deux corrigés le
7 novembre 2026, avant la 3.8, sur ses choix (les cartes « Annulée » rangées
avec les refusées, les pastilles pâles en gris moyen bordé ; le champ qui
montre la mesure déjà saisie, « 0 » compris). Le point 6 (la dose des tunnels
montée après une pluie saisie) reste une lecture de l'assistant conforme à
D-038, sans décision nouvelle du porteur.

### 3.8 — Réorganisation globale interface et ergonomie

Cahier des charges, section 25 : regrouper les fonctions par usage, simplifier
la navigation, ordinateur et smartphone, sans modifier les règles métier ni
dégrader les performances. Ne démarre qu'après Q6 et 3.6, ni avant que la 3.5
et la 3.7 soient terminées et que le porteur en ait été explicitement averti :
il veut vérifier cette refonte lui-même, de fond en comble, et s'y consacrer
(consigne du 9 octobre 2026).

**Intention ajoutée le 7 novembre 2026 (D-066)** : à la connexion, l'utilisateur
coche les fonctionnalités dont il a besoin et l'interface masque les autres
(filtre), pour ne pas surcharger ceux qui n'ont pas besoin de tout.

**Redéfinie par le porteur le 7 novembre 2026 (D-067)** : plus de mode simple
ni de mode complet, un seul mode ; une liste de fonctionnalités à cocher, et ce
qui n'est pas coché n'est ni affiché ni pris en compte ; les données dont une
fonctionnalité cochée a besoin restent affichées et à renseigner. **Contrat
écrit le jour même** (`docs/feature-selection-contract.md`) sur ses douze
réponses : dix cases avec leurs dépendances, une case décochée ignorée et ses
données gardées, cocher entraîne le nécessaire, un choix pour toute la ferme
fait à la première ouverture puis dans « Réglages » (les fermes existantes
gardent tout coché, un bandeau les prévient), une page par case avec la
navigation de la charte, un « ? » par page et une bulle « d'où vient ce
chiffre » qui ne recalcule jamais. Vingt et une précisions tranchées par
la recommandation, que le porteur juge sur le site en ligne. Avant le code,
trois petites corrections chacune dans sa PR (icône de la page, cartes
« Annulée » et pastilles pâles, champ « Millimètres »). **Mandat du porteur,
7 novembre 2026, 13 h 47** : toute la 3.8 construite en autonomie jusqu'au
déploiement, questions tranchées par la recommandation, sans maquette ; il
juge l'ergonomie en ligne et fait son retour. Code en sept PR, une à la fois :
la PR 1, la liste des cases et l'enregistrement du choix, sans effet visible
(#271, déployée) ; la PR 2, une page par case et le menu de la charte
(#272, déployée) ; la PR 3, le choix des cases à l'écran (#273, déployée) ;
la PR 4, les traitements et les notifications suivent le choix (#274,
déployée) ; la PR 5, le « ? » de chaque page (#275, déployée) ; la PR 6,
les bulles « d'où vient ce chiffre » (#276, déployée). Le porteur a vérifié
le site en ligne le 7 novembre 2026 au soir ; la PR 7 porte le premier lot
de ses retours (précisions P36 à P46 du contrat, dont la migration additive
0028 des marges de gel), en ligne le 7 novembre 2026 à 22 h 28 ; le porteur
a confirmé le 8 novembre que les dessins des espèces d'Ouvre ta ferme
s'affichent en ligne. **Close par le porteur le 8 novembre 2026 à 20 h 21**
(« On va clôturer la 3.8 pour l'instant, quitte à ce que je fasse des
modifications ultérieurement ») : ses modifications éventuelles passeront
chacune par une PR. L'écran d'arbitrage d'une pénurie présenté comme un
plan d'assolement (retour du 7 novembre) est décidé par le porteur le
8 novembre 2026 à 20 h 40 : dans la 3.9, maquette d'abord.

Preuve de fin (section 9 du contrat, qui remplace la précédente : le choix
s'enregistre et se lit, donc `lib/` et `db/` changent, sans qu'aucune formule
ni règle d'un contrat existant change) : tests du domaine, de la persistance,
des traitements et des bulles ; parcours navigateur existants adaptés à leur
page et verts, trois parcours nouveaux ; temps de chargement de la première
page mesuré avant et après sans dégradation ; recette sur ordinateur et à
390 px par le porteur sur le site en ligne, qui juge et fait son retour.

### 3.8 bis — Calculateur d'irrigation

Contrat écrit et validé par le porteur le 6 novembre 2026
(`docs/irrigation-calculator-contract.md`, D-061), sur le cahier des charges
validé le même jour : l'utilisateur saisit ce qu'il connaît, le logiciel
calcule le mm/h ou le profil, montre son calcul et étiquette le résultat
« calculé », « estimé », « mesuré » ou « saisi ». Le moteur ne change pas ;
l'efficacité s'applique une fois, dans le calculateur. Cinq questions
tranchées sur la recommandation.

**Codé la nuit du 7 au 8 novembre 2026** sur le mandat du porteur
(« enchaîner les chantiers en autonomie »), en une PR, Opus 5.5 · Élevé
(D-070) : la case « Calculateur d'irrigation », qui entraîne Matériel et
placement ; les quatre méthodes, la correction de pression et les quatre
exemples dans `lib/domain/irrigation-calculator/` ; la provenance dans une
table à part (migration additive 0029), décidée au serveur par la même règle
que l'écran ; le bouton, le calculateur et l'étiquette dans le formulaire des
réglages ; parcours P25 aux deux largeurs. Neuf précisions tranchées sur la
recommandation (section 16 du contrat). Le porteur avait son ordinateur
éteint cette nuit-là ; **il l'a relue en ligne le 8 novembre 2026 et l'a
validée telle quelle à 11 h 25** (« Ok, ça me paraît réaliste. Je valide
comme ça. »). Les ajouts de réalisme proposés le même jour (pertes à 90 % en
goutte-à-goutte, largeur mouillée selon le sol, débit de la pompe, baisse de
débit le long de la ligne, pression en tête de réseau) sont écartés par lui
(« Non, laisse tomber »). Deux défauts d'affichage vus sur sa capture sont
corrigés le jour même : les unités au bord droit des cases, et plus
d'étiquette tant que le résultat est inconnu.

Preuve de fin : les cas chiffrés de la section 15 du contrat en tests (faits),
tests de persistance de la provenance (faits), parcours navigateur (P25,
fait), recette à 390 px (P25 au téléphone), relecture du porteur (faite,
validée le 8 novembre 2026).

### 3.8 ter — Créneaux protégés nommés

Contrat écrit et validé par le porteur le 6 novembre 2026
(`docs/protected-slots-contract.md`, D-062), idée n° 9 de la comparaison avec
Tlaloc. L'exploitant nomme des plages horaires (« Lavage des légumes »),
chaque semaine par jours, pour tout le matériel ; le moteur les évite comme un
créneau refusé, sans exception, et un besoin qui ne tient pas reste « non
placé » avec le motif nommé. Un arrosage déjà validé qui y tombe reçoit la
suggestion « Annuler » ou « Réduire » de la 3.7 ; une irrigation réelle ou un
ajout à la main n'est jamais refusé. Réglage à l'écran, historisé, par
exploitation ; aucun créneau au départ. Sept questions tranchées par le
porteur. Code en cinq lots, Opus 5.5 · Max.

**Code commencé la nuit du 7 au 8 novembre 2026** sur le mandat du porteur
(« Cette nuit, je veux que tu enchaînes les chantiers en autonomie »),
chaque question tranchée par l'option recommandée et consignée (section 13
du contrat, D-071). PR 1 (#282, déployée), le module de domaine
(`lib/domain/planning/protected-slots.ts`) : la saisie d'un créneau, ses
instants chaque semaine (passage de minuit, veille comprise, changement
d'heure), l'union des créneaux qui se chevauchent ou se touchent, le
découpage d'une plage horaire autour d'eux ; six précisions (S1 à S6) ;
sans effet sur le plan tant que le moteur ne le lit pas (PR 2).

PR 2 (#283, déployée), le placement : le moteur découpe chaque plage horaire
autour des créneaux protégés, puis autour des refus ; un créneau commence à
la fin d'un créneau protégé, ou s'arrête avant lui si la dose minimale y
tient ; la justification nomme le créneau évité, et un besoin qui ne tient
nulle part se lit « non placé », motif « créneau protégé : <nom> » ; sept
précisions (S7 à S13). Sans créneau, le plan reste celui d'avant, octet pour
octet. Le service ne passe encore aucun créneau : rien ne change sur le site
avant la PR 3.

PR 3 (#284, déployée), la persistance : migration additive 0030, deux
tables, les créneaux de l'exploitation et le journal de chaque version
(créé, modifié, supprimé, son auteur et sa date) ; la suppression est
logique ; la base refuse elle-même un créneau impossible ; le service relit
les créneaux à chaque calcul, pour l'exploitation du calcul seulement ; six
précisions (S14 à S19). Aucun créneau n'existe au départ et l'écran qui les
saisit est la PR 5.

PR 4 (#285, déployée avec le correctif qui suit), les arrosages
validés et le réel : un arrosage validé qui tombe dans un créneau protégé
reçoit « Réduire » à la partie avant, comptée à la minute entière, si elle
porte la dose minimale, ou « Annuler » ; la suggestion se combine aux autres
raisons comme dans la 3.7, et « Garder » la fait taire jusqu'à un calcul qui
en fait une autre ; une irrigation réelle faite pendant un créneau en
vigueur à son début porte le signal « Faite pendant le créneau protégé
« Lavage » » sur sa carte de l'historique ; six précisions (S20 à S25). Sans
créneau, neuf plans de référence restent identiques octet pour octet. Aucun
créneau ne se saisit encore : rien ne change sur le site avant la PR 5.

Correctif du journal (#286, déployée), défaut de la PR 3 que la CI de
`main` a montré le 8 novembre 2026, juste après la fusion de #285 : une
suppression refusée, le créneau venant d'être supprimé dans la même
milliseconde, recopiait encore la ligne supprimée au journal, contre S15
(« un geste refusé n'écrit rien »). La version d'une suppression s'écrit
désormais avant le geste, à sa condition même, la ligne encore active ; un
test à l'horloge arrêtée reproduit le défaut et le garde.

PR 5 (#287, déployée), l'écran et le geste manuel : la section « Créneaux
protégés » dans le pli « Réglages du planning », chaque créneau sur une
ligne (« Lavage · mardi et jeudi · de 21:00 à 23:00 »), créé, modifié, ou
supprimé avec confirmation ; il vaut au prochain calcul, et « Recalculer le
plan » le prend tout de suite ; le journal de ses versions se lit sans
nommer personne. « Planifier » avertit d'un arrosage qui tombe dans un
créneau, sans le bloquer (cas 14) ; décocher le Planning compte aussi les
créneaux enregistrés. Parcours P26 aux deux largeurs ; sept précisions
(S26 à S32). Le code des créneaux protégés est terminé. **Relu en ligne par
le porteur le 8 novembre 2026 à 11 h 28** (« Ça a l'air de marcher. ») ;
**3.8 ter close par lui le 13 novembre 2026 à 21 h 48**, sur une carte de l'assistant (« Clôturer aussi la 3.8 ter et la 3.8 quater ? » :
« Clôturer les deux »), des retouches restant possibles après l'audit final.

Preuve de fin : les dix-sept cas de la section 8 du contrat en tests, plan de
référence inchangé sans créneau, tests de persistance, parcours navigateur,
recette à 390 px.

### 3.8 quater — Audit ergonomique : quatorze améliorations

Audit du module en ligne fait le 7 novembre 2026 (version 3.8 avec la PR 7,
ferme réelle, onze pages au téléphone et à l'ordinateur) :
`/mnt/project-files/audit-ergonomie/audit-ergonomie-module-2026-11-07.md`,
captures dans le même dossier. **Le porteur retient les quatorze propositions
et veut qu'elles soient faites** (7 novembre 2026, D-069) : elles sont
décidées, pas des idées. Les lots 1 et 2 sont en ligne ; le lot 3 a son
contrat (`docs/audit-ergonomie-lot3-contract.md`, D-076), sa PR 1 est en
ligne et sa PR 2, qui réunit les PR 2 et 3 prévues, est codée.

Place : après la deuxième passe de la refonte (D-068, codée, #279), la 3.8 bis
et la 3.8 ter, **avant la 3.9**, parce que la 3.9 fait sa recette finale sur
le code terminé. Un seul chantier de code à la fois.

| Lot | Points de l'audit | Modèle · effort |
| --- | --- | --- |
| 1 · petits points sans risque | 7 titres de pages et page 404 en français ; 4 tri naturel et recherche dans les listes de planches ; 9 saison cachée là où elle ne sert à rien, commune de la météo une seule fois ; 11 historique : « Réalisées » par défaut | Opus 5.5 · Élevé |
| 2 · gros gain au quotidien | 2 téléphone (écran utile plus haut, barre du bas à quatre entrées et « Plus ») ; 1 page « Aujourd'hui » ; 3 zone unique « Fiabilité du calcul » avec les gestes pour corriger | Opus 5.5 · Très élevé |
| 3 · le reste | 5 planning (action contre bruit) ; 6 arrosages (message en clair, « Annuler » rangé, « Fait comme prévu ») ; 8 vocabulaire technique ; 10 alertes météo (modèles en un clic) ; 12 espèces sans référence en tête ; 13 réserve du sol (bouton « Observer ») ; 14 accessibilité | Opus 5.5 · Très élevé |

Règles qui s'appliquent à tous les lots :

- Multi-fermes : chaque bloc se construit à partir des fonctionnalités cochées
  (3.8, D-067) ; rien n'est propre à la ferme du porteur.
- La page « Aujourd'hui » (point 1) reprend l'idée n° 3 (résumé du matin, en
  écran) et « Fait comme prévu » (point 6) l'idée n° 1 des améliorations mises
  de côté ; la zone « Fiabilité » (point 3) en est l'idée n° 6. Elles cessent
  d'être mises de côté.
- Les points 1, 2, 3, 5, 6 changent la structure ou les règles d'affichage : un
  contrat court (Sonnet 5.5 · Moyen) précède chaque lot 2 et 3, avec les
  questions de choix posées une par une au porteur ; le lot 1 n'en demande pas.
- Le menu du téléphone du point 2 se règle d'après la maquette validée de la
  deuxième passe (le rapport n'a pu voir que la page « Matériel »).
- Non vérifié par l'audit : première ouverture d'une ferme neuve, contrastes
  mesurés, lecteur d'écran, mode sombre ; à mesurer dans le lot 3 (point 14).

Preuve de fin de chaque lot : les cas du contrat (ou, pour le lot 1, de la
liste ci-dessus) en tests, parcours navigateur aux deux largeurs, recette à
390 px, relecture du porteur sur la version en ligne.

**Lot 1, codé la nuit du 7 au 8 novembre 2026** sur le mandat du porteur
(« enchaîner les chantiers en autonomie »), en une PR, Opus 5.5 · Élevé.
Chaque précision non agronomique est tranchée par l'option recommandée
(D-072) ; elles restent modifiables à sa relecture :

- E1 (point 7) : l'onglet porte le nom de la page puis « Irrigation »
  (« Planning de la semaine · Irrigation ») ; la première ouverture,
  « Choisissez vos fonctionnalités · Irrigation » ; une adresse sans titre
  propre garde « Irrigation · Ouvre ta ferme ».
- E2 (point 7) : toute adresse inconnue du site répond « Page introuvable »
  (statut 404), en français, avec l'en-tête et le menu de la ferme, et un
  bouton vers sa première page cochée (« Revenir à « Arrosages » » quand
  Arrosages est cochée) ; une ferme qui n'a jamais ouvert le module va au
  choix des fonctionnalités ; une session illisible, à l'entrée du module.
  Rien n'est lu d'Ouvre ta ferme.
- E3 (point 4) : l'ordre naturel (B9-9 avant B9-10, BF-0 à BF-5, la planche
  zéro en premier), sans majuscules ni accents, deux noms égaux départagés
  par leur identifiant ; il range le périmètre des objectifs, les filtres
  de l'historique, l'inventaire du matériel et l'aperçu « Apport calculé par
  heure », la planche du filet d'ombrage et la planche de référence d'une
  aspersion. Le plan garde l'ordre d'Ouvre ta ferme, qui est celui du
  terrain, et la liste « Parcelle » du plan garde son choix par défaut.
- E4 (point 4) : le périmètre d'un objectif se range en groupes, « Ferme et
  parcelles » puis un groupe par jardin ou abri (« bloc 1 · Clémentière »
  quand la ferme a plusieurs parcelles) ; une recherche tapée au-dessus, sans
  majuscules ni accents, chaque mot devant se trouver, dit combien elle
  trouve ; le choix en cours reste dans la liste. Les groupes et la
  recherche tiennent lieu du choix en deux temps (jardin puis planche) que
  l'audit proposait au téléphone ; les filtres de l'historique le font déjà.
- E5 (point 9) : le choix de la saison disparaît d'Alertes météo, qui vaut
  pour l'exploitation, et de Réglages quand la correspondance des espèces
  n'y est pas (ni « Besoin par culture » ni « Alertes cultures » cochée) ;
  la saison reste dans l'adresse et suit vers les autres pages.
- E6 (point 9) : la commune ne se change que dans Réglages ; « Objectifs et
  besoins » garde la météo de référence (la commune, les dates de mise à
  jour, « Actualiser la météo ») et le lien « Changer la commune dans
  Réglages ».
- E7 (point 11) : la liste de l'historique a trois onglets avec leur
  nombre : « Réalisées », par défaut (faites en entier ou arrêtées en
  cours), « Planifiées », « Toutes » (la liste d'avant, annulées comprises) ;
  les cumuls ne changent pas ; une liste vide de réalisées signale les
  planifiées.
- E8 (point 11) : l'export suit l'onglet et le dit sur son bouton
  (« Exporter CSV · réalisées, du 02/11/2026 au 08/11/2026 », « novembre
  2026 » pour un mois, « saison 2026 » pour la saison) ; un lien d'export
  d'avant, sans onglet, exporte tout, comme avant.
- E9 (point 11) : « Saisir la pluie » s'affiche sous une pluie réelle
  incomplète, et à la place de « Donnée indisponible » dans l'écart à
  l'objectif quand seule la pluie lui manque (un objectif existe) ; il mène
  au bloc « Pluie mesurée » d'« Objectifs et besoins », et n'apparaît pas si
  cette page n'est pas cochée.

Vérifié par les tests (`tests/audit-ergonomie-lot1.test.ts`,
`tests/db/irrigation-history-status-filter.test.ts`) et le parcours P27
aux deux largeurs. Non vérifié : la relecture du porteur sur la version en
ligne et l'affichage sur sa ferme réelle (190 périmètres), son navigateur
étant éteint cette nuit.

**Lot 1 en ligne** : #288 fusionnée le 8 novembre 2026 à 04 h 16
(`777879b`), déployée à 04 h 29 (run 42441986250, quatre jobs réussis,
aucune migration, Workers inchangés).

**Lot 1 relu et validé par le porteur le 8 novembre 2026** (« c'est bon »),
consigné par la PR 2 du lot 2 : les neuf précisions E1 à E9 restent telles
quelles ; E4 vaut aussi au téléphone, où le périmètre d'un objectif garde
ses groupes par jardin et sa recherche.

**Lot 2, contrat écrit le 8 novembre 2026** (`docs/audit-ergonomie-lot2-contract.md`,
D-073, Sonnet 5.5 · Moyen) sur le mandat du porteur : les quatorze précisions
F1 à F14 sont tranchées par la recommandation, aucune question agronomique
n'est réservée. Points 2 (barre du bas à quatre entrées et « Plus », saison
dans la ligne du titre, bandeau des alertes système replié, tuiles en deux
colonnes, planning replié), 1 (page « Aujourd'hui », sans case, première du
menu : gel des trois jours, retards, à faire, eau) et 3 (zone « Fiabilité du
calcul », liste fermée de cinq données avec leur geste). Code en trois PR,
une à la fois, Opus 5.5 · Très élevé : PR 1 le téléphone (P28), PR 2 le
domaine, PR 3 les écrans (P29). Aucune migration (0031 libre). Contrat en
ligne : #289 fusionnée le 8 novembre 2026 à 04 h 48 (`eec491e`), déployée à
05 h 02 (run 42444235434, quatre jobs réussis, documents seuls).

**Lot 2, PR 1 (le téléphone) codée le 8 novembre 2026** sur le même mandat,
en Opus 5.5 · Très élevé. Mesurée d'abord à 390 px sur la ferme de
démonstration (un matériel posé, le plan calculé) : aucun défilement
horizontal ; le premier champ d'« Arrosages » commençait à 942 px, sous le
premier écran de 844 px ; le planning faisait 6,3 écrans. Après : le premier
champ à 771 px avec le bandeau du choix des fonctionnalités que la ferme de
démonstration garde (au-dessus de la barre du bas sur une ferme qui l'a
fermé, P28), le planning à 4,8 écrans. Fait : la barre du bas à quatre
entrées et « Plus » (F6, `lib/domain/features/phone-bar.ts`), qu'un champ
atteint au clavier ne passe jamais dessous, la saison
dans la ligne du titre (F7), le bandeau « Alertes système non disponibles »
replié en point sur la cloche après un premier affichage (F10,
`lib/domain/system-alerts-banner.ts`, souvenir sur l'appareil), le planning
replié (F11, `lib/domain/planning/phone-week.ts`), les tuiles de totaux de
l'historique et de l'aperçu du matériel sur deux colonnes, les pastilles
d'aide « i » et « Actualiser » à 44 px ; la ligne d'état était déjà faite
par la deuxième passe. Huit précisions de plus tranchées par la
recommandation (F15 à F22, section 9 du contrat) : la barre jusqu'à 600 px,
les noms courts, la place d'« Aujourd'hui » tenue par la page suivante
jusqu'à la PR 3, ce qui compte comme retard dans le planning, le jour à
venir ouvert quand aujourd'hui n'a rien, l'en-tête d'un jour replié, le
bandeau replié sur la seule page des arrosages au téléphone, et les cibles
portées à 44 px ici (le reste au point 14 du lot 3). La charte (point 7) dit
« quatre entrées et Plus ». Vérifié par les tests
(`tests/audit-ergonomie-lot2-telephone.test.ts`) et le parcours P28 aux deux
largeurs ; P0, P10, P12, P22, P23 et P27 ouvrent « Plus » ou déplient un
jour au téléphone. Non vérifié : la relecture du porteur sur la version en
ligne, l'affichage sur sa ferme réelle et sur un vrai téléphone, le lecteur
d'écran.

**PR 1 en ligne** : #290 fusionnée le 8 novembre 2026 à 11 h 15 et
déployée à 11 h 30 (run 42470683962, quatre jobs réussis, aucune
migration), consigné par la PR 2.

**Lot 2, PR 2 (le domaine « Aujourd'hui » et « Fiabilité du calcul »)
codée le 8 novembre 2026** sur le même mandat, en Opus 5.5 · Très élevé,
sans écran. `lib/domain/today/reliability.ts` est la fonction unique de la
zone « Fiabilité du calcul » (F5) : la liste fermée des cinq données
(volume d'une réserve, pluie réelle, sol jamais observé, espèces sans
rattachement, plan à recalculer), chacune avec sa phrase, sa conséquence
et son geste, cinq lignes montrées et les autres derrière un pli, la phrase
calme quand tout est à jour, les seuils de 7 jours, 7 jours et 48 heures
écrits dans le texte du « ? » (F8). `lib/domain/today/today-view.ts` et
`today-irrigations.ts` font les cinq blocs de la page « Aujourd'hui »,
chacun présent seulement si sa case est cochée (F3) : le gel des cultures
et les alertes de l'exploitation des trois jours (une prévision absente ne
se lit jamais « pas de gel »), les irrigations en retard et non faites, ce
qui est à faire aujourd'hui, l'eau des réserves et des ressources limitées,
la fiabilité ; la ligne du dernier calcul du plan ; la pastille du menu
(F12) ; l'existence de la page (F1). `lib/services/today-service.ts`
rassemble les lectures existantes sans requête nouvelle vers Ouvre ta
ferme ; une case décochée n'est pas lue. Huit précisions de plus tranchées
par la recommandation (F23 à F30, section 9 du contrat). Vérifié par les
tests (`tests/audit-ergonomie-lot2-aujourdhui.test.ts`, cas 4 à 16 ;
`tests/db/today-service.test.ts`, cas 20, l'isolation entre deux fermes).
Rien n'est encore affiché : la page, la zone, la pastille et la réécriture
des avertissements des pages par la même fonction (F9) viennent avec la
PR 3 (P29). Non vérifié : la relecture du porteur, les données de sa ferme
réelle.

**PR 2 en ligne** : #291 fusionnée le 8 novembre 2026 à
11 h 46 et déployée à 12 h 01 (run 42472817833, quatre
jobs réussis, aucune migration).

**Lot 2, PR 3 (les écrans) codée le 8 novembre 2026** sur le même mandat,
en Opus 5.5 · Très élevé. La page `app/irrigation/aujourdhui/` lit le
modèle de la PR 2 et l'affiche : la ligne du dernier calcul du plan (un
lien vers le planning quand il n'est pas calculé), puis les cinq blocs dans
l'ordre du contrat, chacun en une ligne calme quand il n'a rien à dire ; la
barre rouge de la charte quand un gel est annoncé ; les boutons existants
« Démarrer maintenant » et « Recalculer le plan », après lesquels la page
se relit, et « Ouvrir » vers la carte de chaque irrigation ou proposition.
La zone « Fiabilité du calcul » montre cinq lignes au plus, « Voir les
n autres » et « Voir moins », et chaque geste mène à la carte même : la
réserve sur « Ressources et pompes », le jardin sur « Réserve du sol »
(déplié et amené à l'écran), la proposition sur le planning ; son « ? »
écrit les seuils. « Aujourd'hui » est la première page du menu et la page
d'arrivée de `/irrigation`, d'une page non cochée, du premier choix des
cases et de la page introuvable (F31) ; elle n'a pas de choix de saison et
lit toujours la saison du jour (F32). La pastille du menu, en ambre,
compte les lignes de fiabilité et les retards ; sur les autres pages, elle
est lue après l'affichage dans les données déjà gardées, jamais d'Ouvre ta
ferme (F33), et son nombre est dit dans le nom du lien. Douze précisions
de plus tranchées par la recommandation (F31 à F42, section 9 du contrat).

**Avertissements des pages touchés (F9, F41)**, liste faite en lisant le
code au début de la PR 3 : un seul avertissement d'une page dit la même
chose qu'une ligne de la zone, « Pluie réelle incomplète » du tableau des
besoins (`app/irrigation/irrigation-needs-dashboard.tsx`) ; il concerne la
page seule, reste en place et dit désormais la conséquence de la fonction
(`ACTUAL_RAIN_CONSEQUENCE`, « Sans elle, le besoin est surévalué. »).
Aucun n'est remplacé par une ligne « Voir sur Aujourd'hui », faute de
doublon : le planning sans calcul (« Calculer le plan de la semaine »), le
volume « Non renseigné » des ressources, le sol « inconnue » de la jauge
et la liste « sans référence Kc » de Réglages sont des états de leur page,
pas des avertissements ; ils ne changent pas.

Vérifié par les tests (pages et menus, page d'arrivée, saison du jour,
lien des alertes, ancres, aide de la zone, pastille sans météo) et le
parcours P29 aux deux largeurs : les cinq blocs dans l'ordre sur une ferme
neuve qui coche tout, la pastille égale au nombre de lignes, « Recalculer
le plan » qui retire sa ligne et la pastille qui baisse, « Observer le
sol » qui ouvre le jardin, une cuve sans volume corrigée depuis sa ligne,
une alerte de gel fabriquée en test et sa barre rouge, la page en deux
écrans au téléphone ; P0, P22, P23, P27 et P28 suivent la nouvelle page
d'arrivée. Non vérifié : la relecture du porteur, sa ferme réelle, un vrai
téléphone, le lecteur d'écran.

**PR 3 en ligne** : #293 fusionnée le 8 novembre 2026 à
12 h 47 et déployée à 13 h 01 (run 42477289518, quatre jobs
réussis, aucune migration). **Le lot 2 est en ligne.**

**Retours du porteur du 8 novembre 2026**, après sa relecture en ligne, en
une petite PR hors lot. La liste « Non placé » du planning de la semaine
est repliée par défaut : son titre garde le nombre de planches (« Non placé
(37 planches) ») et une flèche vers le bas la déplie, à toutes les
largeurs ; une semaine où tout est servi garde sa phrase. Les « i » du
planning, qui prenaient le dessin des boutons de la section, redeviennent
des ronds de 24 px. Sur « Matériel et placement », le plan de la parcelle
vient en premier ; la fiche de la planche choisie reste juste dessous
(choix de Claude, dit au porteur : sinon elle tomberait sous l'aperçu),
puis l'aperçu « Apport calculé par heure ». Vérifié par un test du titre
et par P0 (l'ordre des deux carrés), P10 (le pli fermé, son titre, sa
cible de 44 px), P12 et P26 (la liste dépliée avant de lire un motif).

**Retours du porteur, suite : « Besoin par culture »**, en une seconde
petite PR. Chaque carte de culture et d'espèce dit qu'elle s'ouvre (« Voir
le détail » et une flèche vers le bas, « Replier » une fois ouverte), et
une phrase sous chaque liste dit ce qu'on y trouve. La place vide à droite
du nom d'une culture porte son résumé, choisi par le porteur le 8 novembre
2026 sur la recommandation (« Kc, racines et séries ») : « Kc de 0,50 à
1,10 · racines jusqu’à 0,60 m · 3 séries de la saison », sous le nom au
téléphone. Les Kc sont ceux qui comptent aujourd'hui, surcharges
comprises, avant abattement ; la racine est la plus profonde du profil en
vigueur, une profondeur progressive par sa fin, les 30 cm proposés dits
comme tels ; une série compte par son espèce ou par son exception, une
fois. Vérifié par les tests du résumé et par P20 (la carte fermée, son
résumé et sa place aux deux largeurs). **En ligne** : #296 fusionnée le
8 novembre 2026 à 13 h 49 et déployée à 14 h 03 (run 42482021262, quatre
jobs réussis, aucune migration).

**« Aujourd'hui » en tableau de bord** (D-074,
`docs/aujourdhui-tableau-de-bord-contract.md`). Après sa relecture en
ligne, le porteur veut la page « beaucoup plus graphique et agréable à
regarder, tout en étant plus compréhensible », un véritable tableau de bord,
son entrée de menu détachée dans un encart différent, et un bouton « Tout
est fait » pour qui a arrosé sans le chrono. Maquette validée par lui le
8 novembre 2026 à 12 h 25 ; « Tout est fait » enregistre chaque irrigation
telle que prévue (son choix du même jour). Opus 5.5 · Très élevé, son
choix. Aucun calcul ne change : la page dessine des valeurs déjà calculées.
Neuf précisions T1 à T9 tranchées par la recommandation (section 7 du
contrat). Trois PR, une à la fois :

- **PR 1, le contrat et le domaine, codée le 8 novembre 2026** : les valeurs
  à dessiner dans `lib/domain/today/` (la frise du jour et le repli des
  retards par jour, les trois jours de météo sur une échelle commune, les
  cuves et les prélèvements, la semaine pondérée par la surface pour la
  ferme et par jardin, la réserve du sol par jardin, l'état de chaque
  donnée de fiabilité, la date, la phrase de résumé et ses pastilles) et le
  service qui lit en plus le tableau de la semaine quand « Objectifs et
  besoins » est cochée. L'écran ne change pas. Vérifié par
  `tests/aujourdhui-tableau-de-bord.test.ts` et la suite complète.
  **En ligne** : #297 fusionnée le 8 novembre 2026 à 14 h 40 et déployée à
  14 h 53 (run 42486074151, quatre jobs réussis, aucune migration).
- **PR 2, les écrans, codée le 8 novembre 2026** : la page en grille de la
  maquette (l'en-tête et ses pastilles, les tuiles de la semaine, « Votre
  journée » avec la frise et les cartes, la météo dessinée, l'eau de la
  semaine et la réserve du sol par jardin, les cuves, l'anneau de la
  fiabilité), l'encart « Aujourd'hui · Tableau de bord » en tête du menu et
  les pages sous « Arroser », « Équiper », « Surveiller », le bouton rond de
  la barre du téléphone. Cinq précisions de plus (T10 à T14). Vérifié par
  `tests/aujourdhui-menu.test.ts`, P29 mis à jour et P30, P0, P22, P27 et
  P28. **En ligne** : #298 fusionnée le 8 novembre 2026 à 15 h 08 et
  déployée à 15 h 24 (run 42488341591, quatre jobs réussis, aucune
  migration).
- **PR 3, « Tout est fait », codée le 8 novembre 2026** : la fonction du
  domaine `lib/domain/done-as-planned.ts`, reprise par le geste « Fait comme
  prévu » du lot 3, la liste par jour de la confirmation, l'écriture tout ou
  rien par irrigation, l'action serveur qui rejuge chacune, la confirmation
  et le mode « Planifiée, faite comme prévu » de l'historique. Quatre
  précisions de plus (T15 à T18). Vérifié par
  `tests/aujourdhui-tout-est-fait.test.ts`, `tests/db/done-as-planned.test.ts`,
  P29 et P30 complété. **En ligne** : #299 fusionnée le 8 novembre 2026 à
  15 h 40 et déployée à 15 h 56 (run 42490966130, quatre jobs réussis,
  aucune migration).
- **Retour du porteur après la mise en ligne, 8 novembre 2026** : « ça veut
  dire quoi les carrés rouges ? ». La légende de la frise oubliait « Non
  faite » ; elle dit désormais chaque couleur présente sur la frise du jour,
  et seulement celles-là, avec le statut des cartes (précision T19).
  Vérifié par `tests/aujourdhui-tableau-de-bord.test.ts` et P30. **En
  ligne** : #302 fusionnée le 8 novembre 2026 à 17 h 50 (`e542313`) et
  déployée à 17 h 51 (run 42501901101, le job de déploiement réussi, les
  contrôles sautés comme le veut D-075).

**Lot 3, contrat court validé par le porteur le 8 novembre 2026**
(`docs/audit-ergonomie-lot3-contract.md`, D-076) : points 5, 6, 8, 10, 12, 13
et 14, en trois PR une à la fois (planning et arrosages ; gestes par ligne ;
mots simples et accessibilité), Opus 5.5 · Très élevé. Une seule question
agronomique, tranchée par le porteur : les trois modèles d'alerte météo
(gel sous 3 °C, forte chaleur au-dessus de 33 °C, pluie au-delà de 15 mm,
trois jours, modifiables). Aucune migration, aucun calcul changé.

- **PR 1, le planning et les arrosages (points 5 et 6), codée le 8 novembre
  2026** : sur le planning, les cartes de tête « À valider », « Faites »,
  « En retard » (le retard lu sur l'irrigation validée, avec la règle de la
  page des arrosages), les planches non servies rangées par motif, les
  planches sans matériel dites en action vers « Matériel » au-dessus du
  pli, les codes des règles dans l'infobulle « Pour les experts » ; sur
  « Arrosages », le formulaire sans matériel présélectionné, la faisabilité
  en phrase d'action (sans bouton : le moteur ne calcule aucune solution),
  « À traiter » en tête puis une ligne par irrigation et par jour, la carte
  sous « Voir la fiche », « Annuler » dans le menu « … », et « Fait comme
  prévu » sur une ligne passée, ici et sur « Aujourd'hui », avec une
  confirmation d'une ligne. Dix précisions F52 à F61. Vérifié par
  `tests/audit-ergonomie-lot3.test.ts`, `tests/db/planning-service.test.ts`,
  P31a et les parcours P2, P7, P10, P11, P12, P26 et P28 mis à jour. **En
  ligne** : #301 fusionnée le 8 novembre 2026 à 17 h 23 (`db8d342`) et
  déployée à 17 h 24 (run 42499644714, le job de déploiement réussi, les
  contrôles sautés comme le veut D-075, aucune migration).
- **PR 2, les PR 2 et 3 réunies (points 12, 13, 10, 8 et 14), codée le
  8 novembre 2026** (minutes Actions comptées) : dans Réglages, les espèces
  à rattacher en tête, « n espèces à rattacher sur T », la phrase de
  conséquence, la recherche par nom et « Rattacher comme… », une seule
  culture du jeu commun proposée d'après le nom, toujours confirmée ; sur
  « Réserve du sol », « Observer » sur chaque ligne inconnue et les jardins
  de plein champ pareils rangés en une phrase dépliable ; sur « Alertes
  météo », trois modèles tant qu'il n'y a aucune alerte, l'état des
  notifications de cet appareil avec « Activer sur cet appareil », la note
  du gel à 2 m repliée ; « Besoin en eau par culture » en clair, trois
  replis « Pour les experts », un seul tableau des K_abri ; dans
  « Matériel », le réglage séparé des planches couvertes et une ligne de
  sens sous « Chevauchements » et « Cumul maximal » ; « Aller au contenu »,
  toute cible à 44 px au téléphone, le contraste mesuré sur chaque texte
  des douze pages (deux textes corrigés). Dix précisions F62 à F71 ; mode
  sombre et lecteur d'écran non vérifiés (F50). Vérifié par
  `tests/audit-ergonomie-lot3-gestes.test.ts`, P31b, P31c et les parcours
  P14, P16, P17 et P31a mis à jour. **En ligne** : #303 de l'archive
  fusionnée le 8 novembre 2026 à 18 h 56 (`d350c06`) et déployée à 18 h 57
  (run 42507465264, le job de déploiement réussi, les contrôles sautés comme
  le voulait D-075, aucune migration). **Lot 3 complet, validé par le
  porteur le 8 novembre 2026 à 19 h 20** (« ça me semble bon »).

**3.8 quater close par le porteur le 13 novembre 2026 à 21 h 48**, sur une carte de l'assistant (« Clôturer aussi la 3.8 ter et la 3.8 quater ? » :
« Clôturer les deux »), des retouches restant possibles après l'audit final.

### 3.9 — Scénarios, tests de pénurie, recette et publication

Jeux de données réalistes, non-régression complète, revue de sécurité des
frontières et de l'isolation, recette finale ordinateur et mobile, publication,
tag de version.

Preuve de fin : `docs/recette-tranche-3.md`, CI verte, tag, registre et
journal des changements à jour.

**Contrat écrit et validé le 30 octobre 2026** (`docs/shortage-contract.md`,
D-052), écrit sur la règle du point 17 des instructions, en Fable 5.1 · Max,
le réglage de la roadmap vérifié à l'ouverture. Vingt-huit scénarios chiffrés
S1 à S28 sur la ferme de test — les sources du manque, les trois conduites
R9, la part réservée (D-037), la semaine qui avance, l'isolation —, chacun
avec son attendu, sa vérification et son état ; trois jeux de données (la
ferme en chiffres des tests, étendue ; la ferme de démonstration et un
parcours P13 « Planifier en pénurie » ; la ferme réelle pour la recette
seulement, rien d'exporté ni de versionné) ; la non-régression complète ; la
revue de sécurité des frontières et de l'isolation en sept points ; la
recette finale `docs/recette-tranche-3.md`, ordinateur et 390 px ; la
publication en `v0.2.0`, tag annoté après déploiement vérifié, sur le mot de
clôture du porteur. Huit questions posées au porteur avec une
recommandation ; il les accepte toutes le jour même (« d'accord avec
tout. ») : un arbitrage validé réserve ses allocations sans redistribution ;
le budget annoncé retire d'abord le manque sous le minimum et montre la part
placée à côté de la part visée ; les priorités de la recette finale sont
posées par lui ce jour-là ; les planches reportées ne passent devant qu'après
un événement ; une part sous la dose minimale est placée le dimanche comme
hors pénurie ; la recette finale se joue en pénurie fabriquée sur la ferme
réelle, les trois conduites, sur son « vas-y » ; R2 et R9 restent des
informations ; aucune règle nouvelle entre abri et plein champ. Aucune règle
agronomique inventée : les quatre décisions qui précisent une règle
deviennent quatre PR `fix/`, test rouge d'abord. Code en sept lots
(registres ; règles tranchées ; tests des scénarios dans
`tests/planning-shortage.test.ts` ; parcours P13 et protocole ; corrections
de la revue de sécurité ; recette finale ; PR de clôture puis tag) ; rien de
codé. Réévaluations promises à la 3.9, à faire à sa clôture : Vinext (D-015,
recommandée close « risque levé » si la version stable tient), le temps de
rendu (D-017), le point 34. Registres inscrits le 31 octobre 2026.

**Code commencé le 8 novembre 2026 au soir**, en Opus 5.5 · Max, sur le
dépôt public `module-irrigation-otf-public`, après la clôture de la 3.8 et
les trois lots de l'audit. Le lot 2 se code une règle à la fois, une PR
`fix/` chacune, le contrat du planning précisé avant le code et un test
rouge d'abord ; les tests des scénarios vont dans
`tests/planning-shortage.test.ts` et
`tests/planning-shortage-scenarios.test.ts` (F98).

- **Correction 1 sur 4, l'arbitrage validé en parts réservées** (décision 1,
  D-077, en ligne le 8 novembre 2026 à 21 h 21, #11 de ce dépôt) : sous un arbitrage 3.4 validé, chaque
  allocation devient la part réservée de sa planche, par le mécanisme de la
  part de D-037, sans redistribution entre planches ; la dernière planche
  examinée reçoit son allocation comme la première (S13 : le tunnel 4 ne
  reçoit plus 0 mm). Quatre précisions F72 à F75 tranchées par la
  recommandation : seules les allocations sont des parts ; quand une chaîne
  ne peut pas fournir toutes ses allocations (une limite journalière, que la
  faisabilité ne compte pas), chacune est réduite dans la même proportion ;
  le plan porte un champ `arbitration`, absent sans arbitrage, et le
  planning dit sous les cartes du résumé l'eau allouée, sa réduction et ce
  que les planches allouées ne peuvent pas recevoir ; « ne peut pas être
  reçu », c'est la part restée non dépensée. Aucune migration.
- **Correction 2 sur 4, le budget net du manque sous le minimum, la part
  visée et la part placée** (décision 2, D-079, en ligne le 8 novembre 2026 à 22 h 03, #12 de ce dépôt) :
  le budget d'une réserve sous son minimum retire d'abord le manque, comme
  la garde compte les apports ; les parts se répartissent alors entre toutes
  les planches (S3 sur la ferme de test : les tunnels 3 et 4 ne recevaient
  rien, 26,23 m³ annoncés pour 11,23 m³ que la garde laisse passer). La
  ligne de budget montre, niveau par niveau, la part visée et la part placée,
  « — » pour un niveau sans demande. Quatre précisions F76 à F79 tranchées
  par la recommandation : les règles du placement ne changent pas, seuls le
  budget, les fractions et les parts qui en découlent ; la part placée est
  l'eau utile placée rapportée à la demande du niveau ; sous le report, la
  part visée compte zéro pour une planche reportée ; « — » sans demande, et
  un calcul enregistré avant garde sa ligne. Aucune migration.
- **Correction 3 sur 4, le report sans bascule d'un calcul à l'autre**
  (décision 4, D-080, en ligne le 9 novembre 2026 à 3 h 23, #13 de ce dépôt) : sous la conduite
  « report », les planches reportées ne passent devant qu'au calcul qui suit
  un événement ; sans événement, le calcul garde la file du précédent et
  reproduit son plan (S12 : un second calcul sans événement reportait
  d'autres planches). Quatre précisions F80 à F83 tranchées par la
  recommandation : l'événement est celui de la règle 4 de la 3.7, inscrit
  depuis le calcul précédent, la météo du matin n'en étant pas un ; le plan
  retient la file qu'il a suivie ; la file est vide au premier calcul de la
  semaine ; le motif dit « passe en tête après le prochain événement » au
  lieu de « au prochain calcul ». Aucune migration.
- **Correction 4 sur 4, la part du dernier jour** (décision 5, D-081, en
  ligne le 12 novembre 2026 à 13 h 14, #14 de ce dépôt) : le dernier jour de la semaine, une part sous la dose
  minimale est placée tant qu'une plage reste, comme un reste hors pénurie,
  sous la conduite comme sous un arbitrage validé (S18 : sur la ferme du
  point 36 à 26 % de sa demande, le calcul du dimanche ne plaçait les deux
  rampes qui versent à côté qu'à 2,3 mm au lieu de 4,8 et 4,9, et 1,1 m³
  restait dans la réserve ; sous arbitrage, rien n'était placé pour elles).
  Quatre précisions F84 à F87 tranchées par la recommandation : « le
  dernier jour », c'est la plage qui commence le dimanche, quand c'est la
  première que le matériel peut prendre, un calcul plus tôt dans la semaine
  attendant comme avant ; la part placée est celle que ses parts paient
  quand le matériel est examiné, sans attendre la redistribution de fin de
  tour ; le motif reste « la part de la semaine réservée à ses planches » ;
  sous arbitrage, le même chemin. Aucune migration.
- **L'écran d'arbitrage présenté comme un plan d'assolement** (retour du
  porteur du 7 novembre 2026) : décidé par le porteur le 8 novembre 2026 à
  20 h 40 (D-078), dans la 3.9, après les quatre corrections ; sa maquette,
  soumise au porteur le 8 novembre 2026 à 22 h 55, validée par lui le
  9 novembre 2026 à 11 h 40 ; **en ligne** le 12 novembre 2026 (#17 ; D-083, F92 à F97). Le moteur reçoit une
  allocation par planche, quel que soit l'écran qui la produit : la
  correction 1 n'en dépend pas.
- **Lot 3, les scénarios de pénurie en tests du moteur** (D-084, écrit le
  9 novembre 2026, en ligne le 12 novembre 2026 à 15 h 09, #18 de ce
  dépôt) : sans changer aucun comportement, un test rouge y étant
  un défaut corrigé à part. S3, S12, S13 et S18 l'étaient par les quatre
  corrections ; S2, S4, S10 étendu, S23, S24, S26 (un relevé) et
  l'isolation S28 tiennent ; S7, S8 et S9 en partie ; S6 et S20 non. Huit
  défauts relevés, points ouverts 51 à 58 : la limite journalière d'un
  arrêté dépassée par un créneau à cheval sur minuit (S5, trouvé en
  reproduisant le point 54) ; la tuile « Manque d'eau » à
  zéro sur un stock inconnu ; une pompe archivée qui laisse son matériel
  proposé ; une source inactive nommée « stock et ressources
  insuffisants », une réserve inactive annoncée mobilisable ; la limite de
  prélèvement d'une source dépassée (4 m³ un mercredi pour 2) ; la coupe
  d'une source nommée comme celle d'une réserve ; le manque d'une planche
  compté en entier sous son premier motif ; les parts refaites sur le
  reste après une validation en pénurie. Cinq précisions F98 à F102
  tranchées par la recommandation : un second fichier de tests ; aucun
  test rouge ni sauté dans ce lot, chaque test rouge entrant avec sa
  correction ; les fixtures étendues (`fromReserve`, `withDirectChain`,
  les invariants de chaque pompe et de la réserve) ; S26 en relevé ; S28
  au service, l'arbitrage au dépôt. Chaque défaut se corrige dans sa PR
  `fix/`, après la PR de ce lot, du plus sérieux au plus léger : 58, 54 et
  55 ensemble, 57, 56, 52 et 53 ensemble, 51.
- **Les limites par jour** (points ouverts 58, 54 et 55, D-085, corrigés le
  9 novembre 2026, en ligne le 12 novembre 2026 à 15 h 42, #19 de ce
  dépôt) : la limite journalière d'irrigation et la limite de
  prélèvement d'une source se jugent jour par jour depuis le début du
  créneau ; il s'arrête à l'heure où le reste d'un de ses jours s'épuise,
  et part à minuit quand son premier jour est déjà plein, si sa plage
  continue ; la coupe d'une source porte le motif nouveau « limite de
  prélèvement », compté en manque d'eau. Cinq précisions F103 à F107
  tranchées par la recommandation, dont la part de chaque jour comptée à
  la part de la durée, et la limite de prélèvement ajoutée aux invariants
  des tests. Aucune migration.
- **L'eau déjà validée** (point ouvert 57, D-086, corrigé le 9 novembre
  2026, en ligne le 12 novembre 2026 à 16 h 14, #20 de ce dépôt) : les
  parts se calculent sur tout le reste de la semaine, l'eau
  que les irrigations planifiées de la chaîne d'une planche lui donneront
  encore comptant comme déjà placée dans sa part ; valider en pénurie ne
  refait plus le partage, et sous un arbitrage l'allocation compte cette
  eau. Le cas limite — un arrosage validé au-delà de la part de sa
  planche — tranché par le porteur le 9 novembre 2026, selon la conduite
  choisie :
  la conduite se rejoue, cette planche servie de ce qu'elle a reçu, et
  l'eau libérée en fin de tour suit la même règle. Précisions F108 à
  F112. Aucune migration.
- **L'eau et le temps de pompage à la fois** (point ouvert 56, D-087,
  corrigé le 9 novembre 2026, en ligne le 12 novembre 2026 à 16 h 45,
  #21 de ce dépôt) : le manque d'une planche se partage entre
  ses motifs, son besoin moins sa part de la fin du calcul sous le motif
  de la coupe, en manque d'eau, le reste sous le motif du placement. S6
  entier en test. Précisions F113 à F115. Aucune migration.
- **L'origine indisponible** (points ouverts 52 et 53, D-088, corrigés le
  9 novembre 2026, en ligne le 12 novembre 2026 à 17 h 13, #22 de ce
  dépôt) : une chaîne dont rien ne peut venir d'ici dimanche —
  pompe habituelle archivée, réserve ou ressource inactive, ressource hors
  de sa période — n'entre dans aucun partage ; ses planches portent
  « origine d'eau ou pompe indisponible » avant la conduite, sa ligne de
  budget le dit sans eau mobilisable, et les matériels d'une pompe
  archivée forment une chaîne à part. Précisions F116 à F119. Aucune
  migration.
- **Le manque d'eau non chiffré** (point ouvert 51, D-089, corrigé le
  9 novembre 2026, en ligne le 12 novembre 2026 à 17 h 45, #23 de ce
  dépôt) : quand l'eau d'une chaîne servie est inconnue, la
  carte « Manque d'eau » dit « non chiffré », ou « au moins X m³ », au lieu
  d'un zéro ; la ligne de résumé du téléphone de même. Précisions F120 à
  F122. Correction d'affichage seule.
- **Le pli des changements sur une eau inconnue** (point ouvert 59,
  D-090, corrigé le 9 novembre 2026, en ligne le 12 novembre 2026
  à 18 h 18, #24 de ce dépôt) : la comparaison retient les chaînes
  servies à l'eau inconnue de chaque calcul, et le pli écrit le manque de
  chaque côté comme la carte, sans écart chiffré. Précisions F123 et
  F124. Aucune migration.
- **Une pompe et un matériel archivés** (point ouvert 62, D-094, corrigé
  le 9 novembre 2026, avant le lot 4 dont les parcours l'ont relevé ; en
  ligne le 12 novembre 2026 à 18 h 47, #25 de ce dépôt) : au
  téléphone, les boutons d'une carte de pompe et « Matériels archivés »
  font 44 px ; une pompe archivée se distingue par son fond, sans voile
  sous 4,5:1 ; P31c le mesure sur une ferme neuve. Précisions F136 à
  F138. Correction d'affichage seule.
- **Le motif de la dose en pénurie** (point ouvert 61, D-092, corrigé le
  9 novembre 2026, en ligne le 12 novembre 2026 à 19 h 54, #27 de ce
  dépôt) : la dose d'une planche dont la cible est sous son
  besoin dit « la part de la semaine réservée à ses planches », et non « le
  besoin restant » ; sa contrainte limitante ne passe qu'après celles du
  moment. Précisions F132 et F133. Aucune migration.
- **La fiche d'une pompe et les ressources changées** (point ouvert 60,
  D-093, corrigé le 9 novembre 2026, en ligne le 12 novembre 2026
  à 20 h 26, #28 de ce dépôt) : après chaque enregistrement réussi,
  le panneau des ressources le signale, et la gestion des pompes relit son
  tableau au serveur ; une réserve créée paraît aussitôt dans la fiche
  d'une nouvelle pompe. Précisions F134 et F135. Aucune migration.
- Le parcours de pénurie du lot 4 prend le prochain numéro libre : P13 est
  devenu celui des alertes météo (5 bis). C'est **P32**, écrit le
  9 novembre 2026 (D-091, F125 à F131 ; en ligne le 12 novembre 2026
  à 19 h 22, #26 de ce dépôt) avec le protocole vide de
  `docs/recette-tranche-3.md` et les deux tests du moteur de S21, qui
  manquaient ; deux défauts relevés en l'écrivant, à corriger chacun dans
  sa PR avant la revue de sécurité : la carte d'une ligne en pénurie
  justifie sa dose par « le besoin restant » quand c'est la part de sa
  planche (point ouvert 61), et la fiche d'une pompe ne voit une réserve
  créée qu'après le rechargement de la page (point ouvert 60).
- **La revue de sécurité** (lot 5, D-095, faite le 9 novembre 2026, en
  ligne le 12 novembre 2026 à 20 h 58, #29 de ce dépôt) : les
  sept points de la section D de `docs/recette-tranche-3.md`, chacun avec
  son constat et son verdict, sans défaut. Trois tests d'isolation à deux
  fermes écrits là où il en manquait — les poses d'un matériel et leur
  registre, l'événement en attente du plan, les saisies du sol — et une
  garde de `LOCAL_DEMO_USER`, que la compilation retire du paquet de
  production. La configuration Access se lit avec le porteur, à la
  recette. Précisions F139 à F142.
- **La surface mouillée inconnue en pénurie** (point ouvert 63, D-097,
  corrigé le 12 novembre 2026, relevé le jour même en comparant les deux
  moteurs ; en ligne, #30) : une planche dont le passe-pied n'est pas
  renseigné, sous une aspersion, n'entre dans aucun partage, jamais
  comptée zéro ; la ligne de budget dit « au moins X m³ demandés (N
  planches au volume inconnu) » ; en pénurie ou sous un arbitrage validé,
  aucun créneau au volume inconnu n'est proposé, motif « volume inconnu en
  pénurie », comme sous une limite journalière. Précisions F143 à F146.
  Aucune migration. Relevé en chemin, le point ouvert 64 : le manque d'une
  telle planche compte 0 m³ dans les totaux du plan.
- **Le manque au volume inconnu dans les totaux** (point ouvert 64, D-098,
  corrigé le 12 novembre 2026 au soir, dans la nuit voulue par le porteur ;
  en ligne, #31) : le manque d'une planche dont la surface mouillée est
  inconnue n'entre dans aucun total, pas même à zéro ; elle compte à part,
  et la carte du manque que son motif aurait grossi, « Manque d'eau » ou
  « Temps de pompage manquant », écrit « au moins X m³ », ou « non
  chiffré », son sous-titre la nomme, comme la ligne du téléphone et le pli
  des changements ; la note du manque d'eau se tait. En pénurie, son manque
  reste sous « volume inconnu en pénurie ». Précisions F147 à F150. Aucune
  migration.
- **Les invariants étendus, en ligne** (#32 ; E2 de la recette finale,
  D-099, écrits le 13 novembre 2026) : un second test, `tests/planning-invariants.test.ts`,
  joue deux cents semaines tirées au hasard avec une seconde chaîne d'eau,
  un arbitrage validé, une planche à la surface mouillée inconnue, des
  créneaux refusés et des arrosages validés ; `assertInvariants` vérifie
  en plus les créneaux refusés et compte l'eau déjà arrosée ou validée
  sous la limite journalière. Aucun défaut. Précisions F151 et F152.
- **La recette finale** (lot 6, le 13 novembre 2026, sur `ac14f6b`,
  `docs/recette-tranche-3.md`) : la lecture sur données réelles conforme
  (« Tous OK » du porteur) ; la configuration Access lue, et le
  contournement de la route interne retiré sur son ordre (D-100) ; la
  pénurie fabriquée sur la ferme réelle, B1 à B13, conforme, OK du
  porteur, B10 non jouée parce qu'un refus ne se défait pas, la ferme
  remise en état ; le téléphone, C1 à C4, joué par l'assistant à sa
  demande, OK ; les scénarios S1 à S28 chacun avec sa preuve ; Vinext,
  risque levé (D-101) ; deux points ouverts non bloquants, 65 (le
  planificateur météo près de son délai) et 66 (la basse servie autant que
  la normale sous un minimum de sécurité). **Close sur le mot de clôture
  du porteur, le 13 novembre 2026 à 19 h 28** (« Clôturer, fermer 49 à 64 ») : la
  3.9 et la Tranche 3, les points ouverts 49 à 64 fermés ; le tag `v0.2.0`
  posé à 20 h 58 sur `70477a4`, le commit de fusion de la PR de clôture
  (#33), déployée à 19 h 58.

## 4. Chantier transversal Q — Socle qualité

Issu de l'audit. Objectif : que la qualité constatée aujourd'hui soit garantie
par l'outillage et non par la discipline, avant que le planning n'ajoute
plusieurs milliers de lignes.

| N° | Sous-tranche | Modèle · effort | Ferme le risque |
| --- | --- | --- | --- |
| Q0 | Hébergement pilotable sur Cloudflare | Fable 5.1 · Très élevé | publication manuelle incompatible avec la méthode ; absorbe la partie hébergement de 4.7 |
| Q1 | Gouvernance et règles | Fable 5.1 · Élevé | R6, règles du cahier des charges absentes d'`AGENTS.md` |
| Q2 | Tests d'exécution de la persistance | Fable 5.1 · Très élevé | R1 |
| Q3 | Frontières outillées | Fable 5.1 · Très élevé | R4 |
| Q4 | Dépendances et hygiène Git | Opus 5 · Élevé (révisé le 20 septembre 2026 ; les versions s'accordent ou non, les tests passent ou non) | R5 |
| Q5 | Parcours navigateur automatisés | Opus 5 · Très élevé — outillage transverse, un parcours passe ou échoue | R2 |
| Q6 | Découpage des fichiers concentrateurs | Opus 5 · Très élevé — contexte étendu, aucun changement de comportement, protégé par Q2 et Q5 | R3 |

### Q0 — Hébergement pilotable sur Cloudflare (✅ close le 3 octobre 2026)

Décidée le 18 septembre 2026 (D-016) après le constat que la publication sur
OpenAI Sites est manuelle, via Codex, et que le site en ligne était en retard
sur `main`. Contrat complet dans `docs/hosting-migration-contract.md` : Worker
et base D1 dans le compte du porteur, Cloudflare Access pour la connexion,
déploiement par GitHub Actions à chaque fusion, export et import des données,
décommission de Sites en quatre phases. Adresse en `.workers.dev`.

Avancement : phase 1 engagée le 18 septembre 2026, Worker déployé à
`module-irrigation-otf.lechampdelaurore.workers.dev`, base D1 créée et migrée,
authentification Access écrite et testée ; Access configuré le 19 septembre
(équipe `damp-wind-3566`, application protégeant le Worker, contournement sur
`/api/internal`, retiré le 13 novembre 2026, D-100) ; connexion et lecture OTF réelle validées par le porteur :
phase 1 close. Phase 2 exécutée le 19 septembre : 375 lignes importées,
comptages identiques sur 38 tables, identité remappée. Phase 3 engagée le
19 septembre : secrets régénérés, Workers repointés par liaisons de service,
déclenchement météo reçu par la nouvelle adresse, synchronisation météo
réussie après ressaisie de la clé, job de déploiement automatique écrit,
activé et exercé avec succès (PR #27) ; première écriture réelle faite, point
de non-retour franchi ; plan Workers payant souscrit après une erreur de
limite de calcul (D-017). Phase 4 exécutée le 19 septembre : code Sites et
route d'export retirés, une seule cible de compilation. Protocole de recette
3.4 déroulé sur la nouvelle adresse et clos le 25 septembre 2026. **Q0 close le
3 octobre 2026** : après quatorze jours sans incident, le porteur a supprimé le
site Sites depuis son compte ChatGPT ; l'ancienne adresse répond 404 le soir
même, la nouvelle redirige vers Cloudflare Access.

Preuve de fin : celle du contrat, dont le déploiement automatique visible dans
GitHub Actions, les comptages identiques par table, la synchronisation météo
du lendemain et le protocole de recette 3.4 déroulé sur la nouvelle adresse.

### Q1 — Gouvernance et règles (✅)

Réalisée le 19 septembre 2026.

- ✅ `AGENTS.md` complété : règles métier invariantes du cahier des charges
  (prévu, estimé, observé ; objectif en mm par semaine ; écart et ET0 ;
  pondération des mm par la surface ; pluie mesurée prioritaire ; restriction
  qui bloque le nouveau mais jamais le réel ; série culturale recevant la
  totalité des mm ; trois contraintes distinctes des ressources ; unités
  explicites), interdits (nombre magique d'unité, duplication d'une règle,
  changement opportuniste, refactor mêlé à une fonctionnalité, ET0 dans le
  besoin, « terminé » non exécuté), règles de sécurité (le porteur seul
  manipule ses secrets), règles de PR (l'assistant ouvre, le porteur fusionne).
- ✅ Définition de « terminé » exigeant les preuves : dans `AGENTS.md`, qui
  fait foi (la section 10 y renvoie), et dans le modèle de PR
  `.github/pull_request_template.md` sous forme de liste à cocher.
- ✅ Décision Git : GitHub unique source de vérité (D-011) ; publication
  automatique à chaque fusion depuis Q0 (D-016, `docs/publication.md`).
- ✅ Protection de `main` appliquée le 18 septembre 2026 (D-013) et relue par
  l'API ; GitHub CLI installé et connecté sur le poste du porteur.
- ✅ `.nvmrc` à `22.13.0` (version de la CI), `.gitattributes` imposant LF
  pour mettre fin aux avertissements CRLF sous Windows, tag `v0.1.0` sur
  l'état de `main` après Q0, neuf branches distantes déjà fusionnées
  supprimées, suppression automatique des branches fusionnées activée sur le
  dépôt.

Preuve de fin : fichiers relus par le porteur à la fusion de la PR, règles de
protection en place, CI verte.

### Q2 — Tests d'exécution de la persistance (✅)

Engagée le 19 septembre 2026, contrat `docs/persistence-tests-contract.md`.
Première PR : point d'accès unique `db/binding.ts` (remplacement mécanique de
`env.DB` dans les quatorze dépôts), résolveur de modules pour exécuter le
code applicatif sous Node, adaptateur D1 sur `node:sqlite` avec ses tests,
tests complets de `workspace-repository`, test de dérive de schéma.
Deuxième PR : les treize fonctions exportées d'`irrigation-event-repository`
sur le vrai SQL (cycle complet au minuteur avec horloge simulée, immuabilité,
isolation, révisions optimistes rejetées par les déclencheurs, alarmes Push,
avertissements), fixtures créées par les dépôts de matériel. Troisième PR :
les seize fonctions de `water-management-repository` (objectifs hydriques et
récurrence, préférence et verrou météo, géocodage, valeurs quotidiennes,
pluie manuelle, limite journalière) et le cache OTF. Les trois dépôts
prioritaires de la preuve de fin sont couverts. Quatrième PR : besoins par
planche et seuil, arbitrages (révision de faisabilité, relecture idempotente,
invalidation), historique par période et périmètre, synchronisation météo
nocturne (cibles, verrou, résultat par espace). Cinquième PR : matériel
(huit fonctions : création, réglages et courbes, modification, archivage,
duplication, suppressions protégées par l'historique) et positions (une par
matériel et saison, règles de type, suppression protégée). Sixième PR :
groupes de jardins (copie de saison en saison), ressources en eau (ressources,
réserves, limites, corrections de volume, liaisons sans cycle, alimentation par
défaut) et pompes (origines, archivage, pompe par défaut, usages sur une
période). Les quinze dépôts sont couverts ; preuve de fin atteinte le
19 septembre 2026. Deux défauts révélés par les tests sont corrigés dans des PR
séparées : retrait de la pompe par défaut d'un matériel refusé par une clé
étrangère, contrainte des besoins par planche inefficace sur une valeur
absente.

- Introduire un point d'accès unique à D1 (`db/binding.ts`) remplaçant
  l'import direct de `env` dans les quinze dépôts ; changement mécanique
  vérifié par le typage.
- Adaptateur de test reproduisant l'interface D1 (`prepare`, `bind`, `first`,
  `all`, `run`, `batch`) au-dessus de `node:sqlite`, déjà utilisé par le test
  de migration, avec les 14 migrations rejouées avant chaque suite.
- Tests prioritaires : isolation entre deux propriétaires ;
  immuabilité d'une irrigation terminée ou annulée ; révisions optimistes
  (`water_budget_revision`, `hydraulic_revision`) avec rejet d'une écriture
  périmée ; limite journalière atomique ; cycle complet planifiée, démarrée,
  pause, reprise, arrêt anticipé, confirmation partielle ; cache OTF par
  utilisateur et saison.
- Test de dérive schéma contre migrations : les tables et colonnes de
  `db/schema.ts` doivent correspondre exactement à la base migrée.

Preuve de fin : `tests/db/*.test.ts` verts en CI, au moins un test par
fonction exportée de `irrigation-event-repository`,
`water-management-repository` et `workspace-repository`, puis extension aux
autres dépôts ; aucun changement de comportement.

### Q3 — Frontières outillées (✅)

Engagée le 19 septembre 2026, contrat `docs/boundaries-contract.md`.
Première PR : `lib/` réparti en trois zones par ses imports réels,
`lib/domain` (32 modules purs), `lib/services` (16, orchestration et accès
aux dépôts) et `lib/adapters` (5, OTF, météo, démonstration) ; 222 chemins
d'import réécrits, typage, 404 tests et compilation inchangés. Exception
assumée : six modules du domaine importent en type seulement des
enregistrements de `db/`, à déplacer en Q6. Deuxième PR : règles ESLint
d'import par zone (`@typescript-eslint/no-restricted-imports`, types
tolérés là où le contrat le dit), `max-lines` à 600 en avertissement (sept
fichiers signalés, liste de Q6), huit tests négatifs et positifs exécutant
ESLint sur des extraits placés dans chaque zone ; quatre déclarations
rapatriées dans le domaine pour que la matrice tienne (contrat OTF, journée
du tableau de bord, export d'historique, contrat de synchronisation météo).
Troisième PR : module unique de conversion `lib/domain/units.ts` (volumes,
débits, durées, sans arrondi), soixante-deux facteurs remplacés dans
vingt-six fichiers, règle interdisant `3600` et `60000` partout et
`1000` comme facteur, avec ses tests négatifs. Quatrième PR : journaliseur
unique `lib/adapters/log.ts`, `knip` en dépendance et en CI (fichiers,
exports et dépendances inutilisés bloquants), `db/index.ts` supprimé,
69 exports ramenés à des déclarations locales et neuf symboles morts
supprimés. Q3 close le 19 septembre 2026 ; preuve de fin atteinte.

- Séparer `lib/domain` (pur : aucune dépendance à React, Next,
  `cloudflare:workers`, `db/`) de `lib/services` (orchestration) et
  `lib/adapters` (OTF, météo). Déplacement vérifié par le typage.
- Règles ESLint d'import par zone : `lib/domain` ne peut importer que
  `lib/domain` ; les composants client ne peuvent importer `db/` qu'en type ;
  `db/` n'importe jamais `app/`.
- Module unique de conversion d'unités dans `lib/domain` ; règle interdisant
  les facteurs `1000`, `3600`, `60000` en dehors.
- Journaliseur unique remplaçant les cinq copies.
- Règle `max-lines` à 600 lignes, avec exceptions listées (`db/schema.ts`,
  types générés), en avertissement d'abord, en erreur après Q6.
- Détection de code mort et de dépendances inutilisées (knip) en CI.

Preuve de fin : un import interdit fait échouer le lint (cas négatif
documenté), knip vert, CI verte, aucune modification de comportement.

### Q4 — Dépendances et hygiène Git (✅ close le 20 septembre 2026)

- **Tailwind** ✅ (19 septembre 2026) : tranché le 18 septembre 2026, retrait.
  L'interface n'utilise aucune classe utilitaire Tailwind : 308 des 311 noms
  de classes sont définis dans la feuille maison, les trois restants n'avaient
  aucune règle. Tailwind ne servait que par sa remise à zéro des styles du
  navigateur. Fait : les deux paquets et l'import retirés, remise à zéro
  recopiée figée dans `app/preflight.css`, trois noms de classes orphelins
  supprimés, comparaison avant et après de `/irrigation` à 1 280 px et à
  390 px sur 1 561 éléments sans aucune différence de styles calculés ni de
  géométrie, feuille compilée identique hors couches Tailwind inutilisées
  (D-012). La stratégie de style de l'interface réorganisée se décidera en
  3.8, sous protection de Q5.
- **Drizzle** ✅ (19 septembre 2026) : `drizzle-orm` en dépendance de
  développement, seul `db/schema.ts` l'importe pour le test de dérive ;
  politique écrite dans `docs/migrations-contract.md` (D-018) : migrations SQL
  manuscrites, additives, relues, jamais modifiées après fusion. La génération
  (`drizzle-kit`, `db:generate`, `drizzle.config.ts`, instantanés
  `drizzle/meta/`) est retirée, une sonde ayant montré qu'elle produirait une
  migration destructive fausse.
- **Wrangler** ✅ : une seule version, `4.127.1`, racine et Workers (constaté
  le 19 septembre 2026).
- **PR Dependabot par lots**, état constaté le 18 septembre 2026 : #12 types
  Workers ✅ repris le 20 septembre 2026 dans une branche du dépôt
  (`4.20260515.1` vers `5.20260916.1`, contrôles et Workers verts), PR
  Dependabot fermée ; #13 Vite 8.3.0, échec de typage
  TS2321 dans `vite.config.ts`, à traiter avec les greffons Vinext et
  Cloudflare dans un même lot ✅ le 20 septembre 2026 : l'échec de typage
  disparaît dès que les greffons montent avec Vite, et `pnpm dev` redémarre
  sans contournement, le greffon `1.56.0` embarquant un runtime du
  18 septembre 2026 compatible avec la date du Worker ; #4 React et `@types/react` ✅ le 20 septembre 2026, traités en lot avec
  `react-dom`, `@types/react-dom` et `react-server-dom-webpack`, tous en
  `19.3.0` : recette visuelle sans aucun écart, 1 575 éléments identiques en
  styles calculés et en géométrie à 1 280 px comme à 390 px ; #6
  `@block65/webcrypto-web-push` 2.0.0 ✅ le 20 septembre 2026 : la version
  majeure ne change rien à l'usage qu'en fait le Worker, aucun ajustement de
  code n'a été nécessaire et les contrôles passent. Deux tests appelant le vrai
  chiffrement sont ajoutés, l'ancienne suite le remplaçant par un leurre.
  Essai réel fait par le porteur le 20 septembre 2026, après déploiement de
  cette version : notification reçue et lisible sur téléphone.
- **Réglages du dépôt** ✅ (19 septembre 2026) : suppression automatique des
  branches fusionnées, alertes de vulnérabilités Dependabot et correctifs de
  sécurité automatiques activés.
- **Vinext** ✅ (20 septembre 2026) : le retard de sept bêtas est rattrapé,
  `1.0.0-beta.3` vers `1.0.0-beta.10`, dans le lot Vite avec `vite` `8.3.0`,
  `@cloudflare/vite-plugin` `1.56.0`, `@vitejs/plugin-rsc` `0.5.35`, `wrangler`
  `4.135.0` partout et les types Workers `5.20260918.1`. Aucune version stable
  n'existe encore ; le risque reste accepté et consigné (D-015), avec suivi
  régulier et réévaluation à la 3.9. — 1er octobre 2026 : la version stable
  `1.0.0` est en place (PR #121, qui remplace la PR Dependabot rouge #116).
- **Mises à jour du 1er octobre 2026** ✅ : six PR Dependabot fusionnées par
  le porteur, une à la fois, après la montée de vinext : types Workers
  `5.20260927.1`, `next` `16.3.6`, `@vitejs/plugin-react` `6.1.1`,
  `@types/node` `22.20.4`, `actions/upload-artifact` 7 et TypeScript
  `6.0.3` partout, examinée avant fusion. Journal et points ouverts 20 et 21
  dans `docs/ETAT_DU_PROJET.md`.
- **Mises à jour du 8 octobre 2026** ✅ : `knip` 6.39.0 fusionné par le porteur
  (#142) ; les quatre autres PR Dependabot du 7 octobre reprises en une seule
  PR du dépôt, pour un seul déploiement — `eslint-config-next` 16.3.8,
  `drizzle-orm` 0.45.3, `vite` 8.3.2, `vinext` 1.0.1 —, avec `next` 16.3.8
  (#147, ouverte par Dependabot après la fusion de #142), correctif de
  sécurité ; PR #148 fusionnée et déployée le soir même, treize alertes de
  développement restantes. Contrôles complets, parcours compris. Journal dans
  `docs/ETAT_DU_PROJET.md`.
- **Lot eslint 10 du 22 novembre 2026** ✅ en ligne le 22 novembre 2026 à
  12 h 13 (#174, fusionnée à 11 h 40, run 45013604410, cinq jobs verts ;
  D-292), lot à part rangé
  depuis le 9 novembre 2026, sur le « vas-y » du porteur, en Opus 5.5 ·
  Élevé (dépendances et configuration) : `eslint` 9.39.4 → 10.15.0,
  typescript-eslint 8.68.0 → 8.73.0 dans le verrou ; `minimatch` 10.2.6
  quitte l'arbre et `pnpm audit` ne le signale plus. Trois greffons de
  `eslint-config-next` acceptés hors de leur plage déclarée, après
  comparaison des signalements sous eslint 9 et 10 ; deux épinglages sans
  objet levés (`brace-expansion@5`, `js-yaml@4`) ; configuration ESLint
  inchangée. Reste, dans un lot à part, `next` 16.4.3 → 16.4.6 (sept
  alertes modérées du paquet de production).
- **Lot `next` 16.4.6 du 22 novembre 2026** ✅ en ligne (D-296), le lot à part
  rangé par D-292, couvert par le « vas-y pour tout » du porteur, en
  Opus 5.5 · Élevé (dépendances et configuration) : `next` et
  `eslint-config-next` 16.4.3 → 16.4.6 ; dans le verrou, les paquets
  `@next/*` suivent et `nanoid` 3.3.19 quitte l'arbre. Les sept alertes
  modérées de `next` sont fermées : `pnpm audit` ne signale plus rien.
  Aucun code ni aucune configuration ne change. Fusionné le 22 novembre
  2026 à 14 h 59 (#179), **en ligne à 15 h 21** (run 45030394463 vérifié job
  par job : les cinq jobs verts, aucune migration).

Preuve de fin, atteinte le 20 septembre 2026 : `pnpm check`, compilation et
contrôles des deux Workers verts à chaque lot ; recette visuelle sans écart
pour Tailwind et pour React ; serveur de développement local réparé ;
notification réelle reçue sur téléphone ; les six PR Dependabot ouvertes sont
traitées et fermées ; `ETAT_DU_PROJET.md`, `CHANGELOG.md` et `DECISIONS.md` à
jour, avec les décisions D-018 et D-019 ajoutées en cours de route.

Alertes de vulnérabilité, état au 20 septembre 2026 : vingt-cinq au matin, une
quinzaine le soir. Celles qui restent proviennent toutes de dépendances de
développement, `undici` et `ws` tirés par Wrangler et Miniflare, `js-yaml` par
l'outillage. Elles s'exécutent sur le poste et dans la CI, jamais dans le
Worker déployé, et leur correction dépend d'une version de Wrangler qui ne les
embarque plus. À surveiller lors des mises à jour suivantes ; aucune action
possible aujourd'hui. — Rectifié le 1er octobre 2026 : `pnpm-workspace.yaml`
épingle lui-même `undici` et `ws` à des versions vulnérables, ce qui bloque
Dependabot ; une action est possible, consignée au point ouvert 20 de
`docs/ETAT_DU_PROJET.md`. — Fermé le 2 octobre 2026 : l'épinglage de `ws`
est levé, celui d'`undici` relevé à 7.29.1 avec sa raison et sa condition de
retrait ; vingt-trois alertes attendues fermées à la fusion, onze transitives
restantes (`brace-expansion` ×6, `fast-uri` ×3, `js-yaml` ×1, `fflate` ×1),
à suivre avec les lots Dependabot.

### Q5 — Parcours navigateur automatisés (✅ close le 20 septembre 2026)

- Playwright en mode `OTF_DATA_SOURCE=mock` et `LOCAL_DEMO_USER=true`, base
  locale migrée ; la manière d'appliquer les migrations à la base locale
  n'est pas documentée aujourd'hui et fait partie du travail.
- Quatre parcours issus de la recette de tranche 2 : irriguer maintenant avec
  minuteur, planifier puis annuler, saisir une irrigation déjà réalisée,
  consulter les cumuls et exporter le CSV. Chacun sur ordinateur et à 390 px,
  avec contrôle de l'absence de débordement horizontal.
- Job CI séparé, captures conservées comme artefacts.

Preuve de fin, atteinte le 20 septembre 2026 : job « Parcours navigateur » vert
sur les PR et sur `main`, douze vérifications aux deux largeurs en une minute
et demie, très en deçà des cinq minutes visées. Les quatre parcours existent,
la base locale se remet à zéro avant chaque exécution, et un fournisseur météo
de démonstration ferme la dernière source de hasard. Traces et captures des
parcours en échec sont conservées comme artefacts. — Depuis le 2 octobre
2026, ce job est requis par la protection de `main` (D-026) : une PR aux
parcours rouges ne se fusionne plus.

Aléa constaté le 5 octobre 2026 pendant les contrôles de la PR du point 28
(point 37 de l'état) : le parcours P9, largeur ordinateur, clique l'onglet
« Par série » deux secondes après un rechargement, et la trace montre les
modules de la page encore en chargement après le clic ; 23 sur 24 deux fois de
suite, 1 sur 1 rejoué seul. Le piège du premier clic est connu depuis la
deuxième PR de Q5 ; la parade de `ouvrirParClic` ne couvre pas le clic qui
suit un rechargement. Corrigé le 8 octobre 2026 sur le mot du porteur : après
son rechargement, P9 clique l'onglet par `ouvrirParClic` jusqu'à ce qu'il soit
sélectionné ; l'aide et le contrat disent qu'un rechargement remet le parcours
dans la situation du premier clic ; les parcours P1, P4 et P6, qui rechargent
aussi la page, ont été vérifiés : P1 attend que son minuteur avance avant de
cliquer, preuve équivalente ; P6 ne fait que lire ; P4, dont le premier geste
pouvait être de feuilleter l'historique, ouvre et ferme d'abord la bulle
d'aide, comme P7 à son départ, corrigé dans la même PR ; suite complète 24 sur
24 réussis en local ; PR #145 fusionnée et déployée le 8 octobre 2026 au soir.

Deux constats consignés pendant l'écriture des parcours, sans correction de code
car aucun n'est un défaut : les cumuls et l'historique sont rendus par le
serveur et ne se recalculent pas quand une irrigation est enregistrée ailleurs
dans la page, un retour sur la page suffisant à les rafraîchir ; et l'écran
désactive l'enregistrement d'une irrigation dont la fin précède le début, plutôt
que d'accepter puis de se plaindre.

Dépendance à l'heure constatée les 8 et 9 novembre 2026, pendant les PR des
corrections 3 et 4 de la 3.9 (points 48 à 50 de l'état), sur `main` comme sur
les branches : la nuit après minuit, P4, P9 et P31 échouaient, les parcours
écrivant leurs dates à l'heure de la machine, UTC en intégration continue ;
le lundi, P12 voyait le champ de la pluie mesurée vidé par une réponse en
retard, une course réelle de la page. Corrigé le 9 novembre 2026 (D-082), en ligne le 12 novembre 2026 (#15) :
le contrat ferme l'heure comme quatrième source de hasard, les parcours
écrivent à l'heure de la ferme, une irrigation cherchée dans la semaine en
cours finit à la minute précédente, la page ne garde que la réponse du
dernier jour choisi, et P12 joue la course à chaque passage. Reste le
dimanche soir (point 48), cause à établir.

Suites à cheval sur minuit, le 26 novembre 2026 au soir (point ouvert 71) :
le déploiement de #237 et la PR #238, commencés avant minuit et finis
après, échouaient sur P63 à l'ordinateur, P12 et P37 au téléphone. P63
comparait la page à l'heure relevée à son début ; P12 et P37 lisaient sur
la ferme commune ce que les parcours d'avant minuit avaient écrit la
veille (une pluie de 0 mm, des objectifs vidés). Corrigé le 27 novembre
2026 (D-355, F1093 à F1096), en Opus 5.5 · Élevé : P63 admet chaque jour
entre son début et sa lecture et dit hors jeu ce que minuit lui retire,
P12 cherche un jour sans mesure à l'avant-veille du jour qu'il note, P37
joue l'objectif sur une ferme propre. Les trois échecs reproduits sur
`main` sans attendre minuit, verts avec la correction. **En ligne le
28 novembre 2026 à 15 h 28** (#259, run 46150424037, les cinq jobs verts).

Parcours dépendant du jour, le lundi 30 novembre 2026 (point ouvert 72) :
« Parcours navigateur » rouge sur toute branche, P40 mesurant « Semaine » à
4 605 px au téléphone pour 4 500 et P67 son premier niveau à 1 841 px pour
1 750 ; aucune horloge de test n'existait. Corrigé le 30 novembre 2026
(D-362, F1116 à F1118), en Opus 5.5 · Élevé : une horloge fixée réservée
aux parcours (témoin `horloge-des-parcours`, point d'entrée
`e2e-worker.ts`, jamais déployé), P67 et la hauteur de « Semaine » de P40
joués le jeudi 26 novembre 2026 à 10 h, le jour des mesures, sur une ferme
neuve : 1 687 et 2 244 px. Budgets inchangés ; un vrai lundi matin, le
premier niveau mesure 1 841 px, au porteur d'en juger. Le test daté des
alertes cultures (#267) est repris à l'identique.

Icône de l'onglet, le 22 novembre 2026 (D-298) : la page ne déclarait
aucune icône ; un navigateur ordinaire demandait `/favicon.ico`, absent du
site, et recevait 404, ce que le navigateur sans tête des parcours ne fait
pas. La page déclare `/favicon.svg` ; P0 vérifie qu'elle est déclarée et
répond 200, rouge sans la correction.

Installation sur le téléphone, le 24 novembre 2026 (D-302) : le porteur ne
pouvait pas installer le module. Le navigateur demandait le manifeste sans
la session Cloudflare Access (balise sans `crossorigin="use-credentials"`,
que `vinext` n'écrit pas), et le manifeste ne nommait qu'une icône SVG. La
page déclare le manifeste elle-même avec l'attribut ; le manifeste nomme
des PNG de 192 et 512 pixels et une icône à masque. Le porteur a choisi un
logo, une goutte dont le bas montre des planches et leurs goutteurs, mis
partout : onglet, application installée, iPhone, notification de fin
d'irrigation, site public. `tests/web-app-manifest.test.ts`, P0, le test du
service worker et celui du site le vérifient. **En ligne le 24 novembre 2026
à 11 h 25** (#185, run 45369110943) ; le porteur a installé le module sur son
téléphone (Android, Chrome) et confirmé le 24 novembre 2026 à 12 h 51 : « Tout
fonctionne. »

### Q6 — Découpage des fichiers concentrateurs (✅ close le 21 septembre 2026)

Contrat `docs/file-splitting-contract.md`, rédigé avant le code. Sans changement
de comportement, protégé par Q2 et Q5. Six fichiers dépassent la limite de 600
lignes posée par Q3, la feuille de style n'est pas concernée par cette règle
mais concentre 5 137 lignes.

- `app/irrigation/irrigation-event-manager.tsx` (1 459 lignes) : formulaire,
  minuteur, conflits et limites, alertes. ✅ 21 septembre 2026, neuf modules
  dans `app/irrigation/irrigation-manager/`, dont trois hooks.
- `app/irrigation/hierarchy-browser.tsx` (1 412 lignes) : navigation, plan,
  placements, panneaux. ✅ 21 septembre 2026, six modules dans
  `app/irrigation/hierarchy/`, dont le hook de placement.
- `db/irrigation-event-repository.ts` (1 355 lignes) : lecture, création et
  planification, cycle de vie, alarmes Push. ✅ 21 septembre 2026, découpé en
  dix modules dans `db/irrigation-event/`.
- `db/equipment-repository.ts` (793 lignes) : matériels, réglages, doublons,
  archivage. ✅ 21 septembre 2026, découpé en sept modules dans `db/equipment/`.
- `lib/domain/irrigation-history.ts` (726 lignes) : périodes, portées, cumuls,
  export. ✅ 21 septembre 2026, découpé en six modules dans
  `lib/domain/irrigation-history/`.
- `app/irrigation/irrigation-event-actions.ts` (642 lignes) : validation,
  limites, appels aux dépôts. ✅ 21 septembre 2026, cinq modules extraits dans
  `app/irrigation/irrigation-event/`.
- `app/irrigation/irrigation.css` (5 137 lignes) : un fichier par composant,
  ordre des règles conservé à l'identique. ✅ 21 septembre 2026, dix-huit
  fichiers dans `app/irrigation/styles/` ; la feuille compilée est identique
  octet pour octet, empreinte du fichier comprise.

S'y ajoute la fermeture de l'exception laissée par Q3 : les types
d'enregistrement descendent de `db/` vers `lib/domain` (décision D-020).

Neuf PR, listées dans le contrat (huit prévues, le composant d’irrigation
ayant pris la sienne).

Preuve de fin atteinte le 21 septembre 2026 : `max-lines` passée en erreur et
aucun fichier au-dessus de la limite, un test lisant le dépôt réel et non un
extrait ; 427 tests verts ; les douze vérifications des parcours navigateur
inchangées à chaque PR ; feuille de style compilée identique octet pour octet ;
aucune règle métier déplacée vers l'interface.

Chiffres de la sous-tranche : sept fichiers découpés, soixante et un modules
nouveaux, plus quatre modules de types descendus dans le domaine. Du plus long
— 1 459 lignes ramenées à 545 — à la feuille de style, 5 137 lignes en
dix-huit fichiers. Aucune ligne de code modifiée, vérifié à chaque PR par
comparaison ligne à ligne. Vingt-neuf déclarations rendues publiques par un
découpage sont redevenues locales : `knip` en a signalé vingt-huit, la
dernière — un type, que l'outil ne voit pas — a été trouvée à la main.

Deux constats consignés sans correction, conformément au contrat : le type
`IrrigationTimerState` est déclaré deux fois à l'identique dans le domaine, et
deux effets indépendants du composant d'irrigation ont changé d'ordre.

## 5. Extension — Suivi par série culturale (✅ close le 29 septembre 2026)

Cahier des charges, section 13. Condition de déblocage, écrite le 18 septembre
2026 : une route `GET` OTF versionnée et autorisée reliant chaque série aux
planches occupées, avec mètres linéaires, dates et identifiant stable
d'occupation.

**Débloquée le 26 septembre 2026.** L'API d'Ouvre ta ferme expose désormais
`/placeList`, `/seriesList`, `/taskList` et `/actionList`, sous la
portée `production:read` que la clé du module porte déjà. Trois des quatre
conditions sont remplies telles quelles ; la quatrième, les dates, ne l'est
pas directement : l'occupation se **recalcule** depuis les tâches, par la
règle d'OTF reprise à notre compte (D-021). Reconnaissance faite le jour même
sur la ferme du porteur — 254 séries, 397 emplacements, 161 planches
occupées dont 132 par plusieurs séries — et règle vérifiée sur trois séries.

Le contrat `docs/series-contract.md` fixe les routes ajoutées à la liste
blanche, la période d'occupation, l'attribution de la totalité des
millimètres de la planche à chaque série, la pondération par surface occupée,
les cumuls par série et les cas limites rencontrés sur la ferme. **Validé par
le porteur le 28 septembre 2026** (D-022) : fin de période à la dernière
récolte, surface mouillée selon le matériel, séries sans implantation et en
bloc ignorées sans affichage, lecture des tâches en une passe sous les quatre
appels par seconde. Il précède le cadrage 3.5.0, que la connaissance des
séries change.

### 5.0 — Surface mouillée en aspersion sur les planches (✅ close le 29 septembre 2026)

Décision D-022, règle 2 : en aspersion, la surface mouillée est la planche
**et** le passe-pied ; en goutte-à-goutte, la planche seule ; chaque
irrigation selon son propre matériel. Le module compte aujourd'hui la planche
seule quel que soit le matériel (`litersPerHourForBed` sur
`bed.areaSquareMeters`), donc sous-estime les m³ demandés à la ressource en
aspersion et fausse d'autant la faisabilité. Les millimètres affichés ne
changent pas ; les volumes, la consommation et la faisabilité changent.
Passe-pied inconnu : surface d'aspersion inconnue, signalée, jamais nulle
(D-003). **Contrat écrit le 28 septembre 2026,
`docs/wetted-surface-contract.md`** : deux surfaces jamais confondues — la
surface de la planche pondère les millimètres, la surface mouillée convertit en
volumes et débits —, une fonction unique du domaine, une colonne additive sur
les applications d'irrigation, et les lignes existantes gardent leur volume
(D-023, tranché le même jour par le porteur). **Validé par le porteur le
28 septembre 2026**, ses trois points de mise en œuvre compris : la plus
grande surface pour le besoin d'une planche portant les deux matériels, le
volume inconnu quand le passe-pied manque, le remplissage des lignes
existantes. Le code peut s'écrire, tests d'abord.

**Avancement, 28 septembre 2026 au soir — première PR de code fusionnée et
déployée (#100), sur deux.** Elle pose la règle en un seul endroit du domaine
(`wettedAreaSquareMeters` et `resolveBedWettedArea`,
`lib/domain/irrigation-calculations.ts`) et l'applique aux projections : le
panneau « Apport calculé par heure » compte le passe-pied en aspersion et
signale une planche sans passe-pied connu au lieu de la compter zéro ; le
besoin d'une planche porte sa surface mouillée et sa provenance, son volume
se calcule dessus, et la dose de la faisabilité fait l'aller-retour sur la
même surface ; « Voir le calcul » et le pied du « Pourquoi ? » montrent la
surface retenue ; le tableau des besoins se recalcule quand un placement
change. Huit tests nouveaux, les parcours P1 et P8 vérifient 22,5 m² et
36 m² sur N01 aux deux largeurs.

**Seconde PR, 29 septembre 2026** : la migration additive 0016 ajoute
`wetted_area_square_meters` aux applications d'irrigation et remplit les
lignes existantes avec leur surface de planche (D-023) ; chaque irrigation
enregistre désormais la surface mouillée de son matériel, et tout ce qui en
dérive la lit — débit demandé à la pompe, volumes des cartes, du journal d'eau,
des cumuls et de l'historique, limite journalière à la création et au
démarrage, eau planifiée des projections. Une planche sans passe-pied connu
donne un volume **inconnu et signalé** — « — », total marqué incomplet, débit
« non vérifié » —, jamais un volume sur la planche seule ; une irrigation
planifiée ou démarrée est refusée quand une limite journalière s'applique à
ses jours. Le détail d'une irrigation montre la surface mouillée retenue et la
nature du matériel. Constaté sur la version déployée après la première PR :
débit total 29,35 → 39,57 m³/h, rampes de serre à 1,28 et 2,56 m³/h, B1-1 à
26,4 m² mouillés, aucune planche sans passe-pied connu.

**Fusionnée et déployée le 29 septembre 2026 au matin (#102, `cfacdf5`),
recette réelle passée le jour même, étape close.** Constats de l'assistant sur
la version déployée, dans le navigateur du porteur, sur la ferme :

- aspersion « Rampe de serre tunnel 1 », réglage Standard, une heure
  enregistrée « déjà réalisée » : 8 planches, 10 mm ; historique « Surface
  concernée 96 m² », « Surface mouillée 128 m² — aspersion, planche et
  passe-pied », « Volume réel 1,28 m³ », « Débit demandé 1,28 m³/h ». À la
  main : 8 × (16 m × 0,75 m + 16 m × 0,25 m) = 128 m², × 10 mm = 1 280 L ;
  la planche seule aurait donné 0,96 m³ ;
- goutte-à-goutte « gag1 », réglage standard, une heure : 4 planches B1-0 à
  B1-3, 14 mm ; « Surface concernée 66 m² », « Surface mouillée 66 m² —
  goutte-à-goutte, planche seule », « Volume réel 0,924 m³ ». À la main :
  4 × 16,5 m² × 14 mm = 924 L ; en aspersion, la même heure aurait mouillé
  105,6 m² ;
- cumul de la semaine : 2,204 m³ = 1,28 + 0,924, surface irriguée 162 m² =
  96 + 66 (surface de planche, pas surface mouillée) ;
- les vingt-deux irrigations antérieures à l'étape, toutes en goutte-à-goutte
  sur gag1, gardent leur volume : surface mouillée 66 m² égale à la surface
  concernée, et chaque volume vaut encore ses millimètres × 66 m² — 683,84 mm
  → 45,134 m³ le 1er septembre, 595,51 mm → 39,303 m³ le 17 —, cumul saison
  87,352 m³ pour 24 irrigations ;
- aucune mention « surface mouillée inconnue », « volume inconnu » ni
  « passe-pied non renseigné » sur la page : tous les passe-pieds sont
  connus. La ferme n'avait aucune aspersion enregistrée avant l'étape ; la
  règle du remplissage (D-023) n'est donc prouvée sur données réelles qu'en
  goutte-à-goutte, et par le test de migration en aspersion.

Lecture à 390 px sur la version déployée, faite le même matin à la demande du
porteur : la fenêtre de l'extension refuse toujours de se redimensionner,
même après que le porteur a remis la sienne en fenêtre normale ; la page a
donc été chargée dans un cadre de 390 px de large à l'intérieur de l'onglet,
ce qui lui applique les règles d'affichage d'un téléphone — sans en avoir le
tactile ni l'agent utilisateur. Constaté : aucun débordement horizontal
(largeur de défilement 375 px) ; le panneau « Apport calculé par heure » en
une colonne, débit total 39,57 m³/h, gag1 924 L/h, rampe de serre tunnel 1
1,28 m³/h ; le formulaire « Déjà réalisée » avec son résultat calculé
« 8 planches · 1,28 m³ » ; les cartes de cumuls empilées, 2,204 m³ et
162 m² ; le détail des deux irrigations en colonne avec « Surface mouillée
128 m² — aspersion, planche et passe-pied » et « 66 m² — goutte-à-goutte,
planche seule ». Les deux irrigations d'essai restent dans l'historique de la
ferme (D-006, aucune suppression) : 29 septembre 2026, 6 h – 7 h sur le
tunnel 1 et 7 h – 8 h sur gag1.

### 5.1 — Suivi par série (✅ close le 29 septembre 2026)

Le développement suit la « Preuve de fin » du contrat : tests du domaine, du
connecteur et de la persistance, parcours navigateur, recette réelle sur trois
séries de la ferme. Il se fait en trois PR, tests d'abord : le connecteur et
l'instantané, le domaine des périodes d'occupation et des cumuls par série,
puis la vue « Séries » et l'export.

Modèle et effort recommandés : Fable 5.1 · Élevé.

**Première PR, 29 septembre 2026 — connecteur et instantané.** Cinq routes
`GET` rejoignent la liste blanche — `/actionList`, `/plantList`,
`/seriesList`, `/placeList`, `/taskList` —, la cinquième ajoutée au
contrat ce jour parce qu'une mise en culture ne porte que l'identifiant de
son espèce. Le connecteur n'envoie que les paramètres écrits dans son code,
jamais `season` aux tâches, et refuse une lecture au-delà du plafond de
pages au lieu de la tronquer. Le plan de culture de la saison suit dans la
même lecture atomique et entre dans l'instantané (`cropPlan`, nouvelle
version de clé de cache) : séries de la saison avec leurs mises en culture
nommées, emplacements sur des planches connues avec leur linéaire en mètres,
et les seules tâches de semis direct et de plantation des séries de la
saison, réduites à sept champs ; tout ce qui est écarté est compté. Les
semaines ISO d'Ouvre ta ferme (`AAAA-Wss`) ont leur module du domaine,
vérifié aux bords d'année. Les données de démonstration portent une
succession sur N01, une série à venir dont la plantation suit la date du
jour, des tomates en cours, une série sans implantation et une série en
bloc. Aucune période, aucun cumul, aucun écran : c'est la suite. **Fusionnée
et déployée le jour même (#104).**

**Seconde PR, 29 septembre 2026 — domaine et service.** La période
d'occupation se recalcule depuis les tâches (`lib/domain/series/occupation.ts`) :
implantation à la plus précoce des tâches de semis direct ou de plantation,
semaine réalisée si cochée sinon planifiée, tâche sans mise en culture valant
pour toutes ; fin à la dernière récolte, réalisée sinon attendue ; lundi et
dimanche en `Europe/Paris`, sans borne d'année civile ; pérenne au 1er janvier
de la saison ; à venir, en cours, terminée ; en bloc et sans implantation
ignorées avec leur motif. Les cumuls (`lib/domain/series/water.ts`) sont une
projection sur l'historique par planche : chaque série reçoit la totalité des
millimètres de ses planches sur sa seule période, deux séries la même semaine
les reçoivent chacune ; les millimètres se pondèrent par la surface de planche
occupée, les volumes s'additionnent sur la surface mouillée de chaque
irrigation au prorata du linéaire ; pluie au pluviomètre sinon réanalyse,
zéro sous abri, absente signalée ; objectif proratisé par jour sur les jours
écoulés, objectif restant à part ; écart = objectif − (irrigation + pluie) ;
ET0 à côté. Le contrat est corrigé de ce que 5.0 a tranché : la surface de
planche pondère, la surface mouillée convertit. Le service lit les irrigations
par instants toutes saisons confondues — le dépôt d'historique accepte
désormais une lecture sans saison, toujours bornée au propriétaire — et les
objectifs de la saison et de la précédente. Vingt-deux tests nouveaux, dont
un de persistance qui cumule un aillet implanté en novembre 2025 sur ses deux
saisons. **Fusionnée et déployée le jour même (#105).**

**Troisième PR, 29 septembre 2026 — la vue « Séries », l'export et le
parcours P9.** L'écran des cumuls gagne un commutateur « Par périmètre / Par
série » ; la vue par série se charge à la demande et se recalcule à chaque
ouverture. Une carte par série en cours ou terminée : nom, espèces,
implantation avec sa nature et sa semaine — réalisée ou planifiée —,
dernière récolte, planches et linéaire, période observée, puis irrigation en
millimètres et mètres cubes, pluie, objectif, écart, ET0 ; le détail donne la
surface occupée, le volume, la pluie disponible, l'objectif restant et, par
planche, linéaire, millimètres, volume, pluie et objectif. Les séries à venir
forment leur groupe, avec leur motif ; les séries en bloc et sans implantation
n'apparaissent pas mais sont comptées dans un avertissement, comme les
emplacements écartés à la lecture. Sans plan de culture lu, l'écran le dit et
renvoie à « Actualiser ». L'export CSV gagne la colonne « Séries » après les
planches : les séries qui occupaient les planches arrosées le jour de
l'irrigation. À 390 px, le tableau des planches devient une liste et les
mesures passent sur deux colonnes, sans défilement horizontal. Le parcours P9
joue tout cela sur les données de démonstration aux deux largeurs.
**Fusionnée et déployée le jour même (#106).**

**Recette réelle, 29 septembre 2026 au soir, sur la version déployée
(`docs/recette-series.md`).** Sur la ferme : 223 séries en cours ou terminées,
18 à venir, 13 non suivies — 11 sans implantation, 2 en bloc, les mêmes que la
reconnaissance du 26 septembre. Trois séries comparées à la main : Mâche #1
sur T1-8, en cours — semaines 37 → 43 comme dans Ouvre ta ferme, 10 mm et
0,16 m³ pour l'aspersion du matin, pluie 0 sous abri, objectif 80,7 mm et ET0
81,6 mm identiques à la vue par périmètre sur la même planche et la même
période, écart +70,7 mm ; Cosmos 2 sur 10 m de B1-2, terminée — semaines 19 →
38, 1 289,5 mm comme la planche et 9,671 m³ soit les 21,277 m³ de la planche
au prorata de 10 m sur 22, pluie absente et signalée ; Tomates primeurs à
Chloé sur T1-1 et T1-2, terminée — semaines 13 → 31, 0 mm. Un défaut trouvé et
corrigé le jour même : la ligne d'une planche affichait une pluie partielle
comme un total. Un point ouvert au jugement du porteur — la vue par périmètre
comptait la pluie sur une planche sous abri, la vue par série non — tranché le
9 octobre 2026 : la vue par périmètre applique la même règle (D-032, point
ouvert 11). **L'extension est close.** Reste, dans l'ordre de la roadmap, le
cadrage 3.5.0.

## 5 bis. Extension — Alertes météo paramétrables (✅ code commencé le 31 octobre 2026, recette validée le 6 novembre 2026)

Demande du porteur, consignée le 9 octobre 2026 sur son mot : « paramétrer des
alertes météo en fonction de critères renseignés par l'utilisateur ; par
exemple, envoyer une notification si la température minimale descend en
dessous de 5 °C ». Cette section relevait ce qui existe déjà, ce qu'un contrat
devait trancher avant le code, et proposait une place dans l'ordre
d'exécution.

**Contrat écrit et validé le 30 octobre 2026** (`docs/weather-alerts-contract.md`,
D-050). Le porteur a accepté le jour même les huit recommandations et les
choix faits en l'écrivant (« D'accord pour tout ») : critères de
l'exploitation sur la température minimale, la température maximale et la
pluie prévues du jour, déjà lues chaque matin ; pas de vent au départ, seul le
vent moyen étant lu ; « en dessous » et « au-dessus » stricts ; horizon de 1 à
7 jours, 3 par défaut ; évaluation après chaque écriture de prévisions, jamais
sur une valeur absente ; une seule alerte par critère et par jour visé ;
alertes enregistrées ; températures prévues conservées par une migration
additive ; route d'envoi immédiat au Worker Web Push ; encart près de la météo
de la semaine, le clic ouvrant la semaine du jour visé. L'alerte est une
information : elle ne touche ni le besoin, ni l'objectif, ni le planning. Code
en trois PR (domaine, persistance et envoi, écran), neuf scénarios chiffrés.

**Code commencé le 31 octobre 2026** sur le « vas-y » du porteur, en Opus
5.5 · Élevé. PR 1 sur 3, le domaine (`lib/domain/weather/weather-alerts.ts`) :
validation du critère, évaluation, répétition, texte de la notification,
alertes à enregistrer, scénarios 1 à 7 testés (#224, fusionnée et déployée).
Choix fait en codant : activer ou désactiver un critère n'en fait pas une
nouvelle version. PR 2 faite en deux : 2a, la route d'envoi immédiat du
Worker Web Push (`docs/push-worker-contract.md`, « Envoi immédiat », #225,
fusionnée et déployée), déployée avant que l'application l'appelle ; 2b, la
migration additive 0022 (températures prévues, critères et versions,
alertes), l'évaluation après chaque écriture de prévisions et les
scénarios 8 et 9 (#226, fusionnée et déployée). PR 3, l'encart « Alertes
météo » sous la semaine de la météo, la colonne « Températures prévues »,
la page ouverte sur `?week=…#weather` par le clic, le parcours navigateur
P13 (#227, fusionnée et déployée le 31 octobre 2026). La recette réelle
sur la ferme — un critère franchi par la prévision du jour, l'alerte reçue
sur le téléphone verrouillé, le clic qui ouvre la bonne semaine, aucune
seconde alerte à l'actualisation suivante — est **validée par le porteur le
6 novembre 2026** (« Oui, c'est bon, ça marche », 09 h 18) : la 5 bis est
close. Les deux paragraphes suivants sont le cadrage
du 9 octobre 2026, que le contrat remplace.

**Ce qui existe déjà.** La synchronisation météo de 06 h 15, heure de Paris
(`docs/weather-scheduler-contract.md`), lit pour chaque jour prévu les champs
gratuits de Visual Crossing — pluie, températures moyenne, minimale et
maximale, point de rosée, vent moyen, énergie solaire
(`docs/weather-contract.md`) — mais n'en conserve que la pluie et l'ET0
calculée (`irrigation_weather_daily_values`) : les températures ne sont pas
persistées aujourd'hui. Le Worker Web Push (`docs/push-worker-contract.md`)
délivre déjà des notifications par abonnement, aujourd'hui pour les seules
alarmes du minuteur ; un clic n'ouvre qu'une adresse interne à `/irrigation`.

**À trancher dans un contrat avant le code.** Un critère porte un champ météo,
un sens — en dessous, au-dessus —, un seuil avec son unité explicite (°C, mm,
km/h) et un horizon en jours ; il appartient à l'utilisateur et à son
exploitation. L'évaluation se fait après chaque synchronisation, sur les
prévisions, jamais sur une valeur absente : une donnée manquante ne déclenche
rien et le dit (D-003). Une alerte envoyée est enregistrée — critère, jour
visé, valeur prévue, heure d'envoi — ; la règle de répétition, une fois par
jour visé ou à chaque changement de la prévision, reste à choisir. Soit les
champs utiles sont persistés par une migration additive (D-018), soit
l'évaluation se fait au moment de la synchronisation ; le contrat choisira.
Questions pour le porteur : les champs offerts au départ, la température
minimale au moins ; l'horizon en jours ; la répétition ; l'écran où se règlent
les critères ; ce qu'ouvre le clic sur la notification.

**Place et modèle.** Après la 3.7 et avant la 3.8, en 17 de l'ordre
d'exécution, puis en 18 depuis le 27 octobre 2026, la 5 ter passant devant,
puis en 19 le même jour, la 2.11 passant devant la 3.7, puis en 20 le 30
octobre 2026, la 5 quater et la 5 ter passant devant,
parce que la fonctionnalité ne dépend pas du planning et que la
réorganisation 3.8 rangera son écran avec les autres ; place proposée le 9
octobre 2026 et confirmée par le porteur le jour même. Modèle · effort : Opus
5.5 · Élevé — fonctionnalité délimitée sous contrat écrit, tests et CI jugent ;
les seuils agronomiques, eux, sont ceux du porteur. Contrat écrit en Opus 5.5
· Moyen, le 30 octobre 2026, sur le mot du porteur.

## 5 ter. Extension — Réserve du sol (✅ close le 14 novembre 2026 ; demandée le 27 octobre 2026, code commencé le 6 novembre 2026)

Demande du porteur, le 27 octobre 2026 : renseigner la réserve facilement
utilisable (RFU) que donnent les analyses de sol, et la voir là où se décide
l'arrosage, pour savoir si le plein du sol est fait. Le logiciel n'avait
jusque-là aucune représentation du sol : le mot « réserve » y désigne la
réserve d'eau de la ferme.

**Contrat écrit le jour même** (`docs/soil-reserve-contract.md`, D-041),
relu et validé par le porteur le 31 octobre 2026 (D-053). En bref, dans son
état du 27 octobre : la RFU se saisit par
parcelle, avec une valeur propre possible par jardin ou abri, en mm par
mètre de sol (D-046) ; la capacité d'une planche vaut la RFU par cm fois
la profondeur racinaire de sa culture ; la jauge part d'une observation du
maraîcher, un curseur par parcelle ou par jardin, puis suit la pluie,
l'irrigation et la consommation, l'ET0 multipliée par un coefficient
réglable, remplacée le 30 octobre par l'ETM ;
sous abri, la pluie vaut 0. La jauge est une information, estimée jusqu'à
maintenant et prévue jusqu'à dimanche ; elle n'entre ni dans le besoin ni dans
le planning (D-010, D-028).

**Révisé le 30 octobre 2026** sur le complément « jauge RFU » du porteur
(D-047, section datée à la fin du contrat). La consommation devient l'ETM de
la 5 quater ; le coefficient réglable disparaît. La RFU du sol vaut la RFU du
laboratoire corrigée des cailloux : 62 mm/m × 0,82 = 51 mm/m pour la ferme,
18 % de cailloux estimés par le porteur. Un abri sans analyse prend la RFU
de sa parcelle, marquée « non mesuré ». Profondeurs racinaires de départ
fournies par le porteur (ITAB), la moitié au premier stade, 30 cm proposés
pour une culture sans valeur. Un seuil de déclenchement par culture,
capacité × (1 − min(1 ; p / 0,5)) d'après la part utilisable p de la FAO-56
— le complément écrivait la formule inversée, corrigée sur le choix du
porteur —, les jours avant le seuil, la dose conseillée et le drainage
s'affichent. Le complément faisait remonter une planche sous son seuil dans
les priorités ; le porteur choisit « Information seulement » : la jauge ne
change ni priorité ni dose.

**Relu et validé le 31 octobre 2026** par le porteur, question par
question (D-053, section datée à la fin du contrat). Les seuils se calculent
sur une part de référence de 2/3, celle du CRIIAM, au lieu de 0,5 ; la part
p de la FAO-56 vaut pour toutes les cultures qui en ont une (pomme de terre,
carotte et concombre avaient été oubliés), le poireau et le chou kale
prennent celle de leur famille, une culture sans valeur 0,5. Les profondeurs
des vingt cultures de référence absentes de la fiche ITAB viennent d'une
recherche documentaire du même jour, la méthode de Geisenheim surtout. La
moitié de profondeur au premier stade est confirmée, sauf le poireau et les
cultures pérennes. Un abri prend la RFU de sa parcelle sans mention ; le
curseur de parcelle ne règle que le plein champ, avec quatre repères. Sur un
complément du porteur, la jauge continue sur une planche sans culture, avec
le modèle de sol nu de la FAO-56 et six états de surface à coefficients
réglables ; elle n'est inconnue qu'au départ et sur un trou de données ;
aucun conseil d'arrosage avant plantation. Les choix du 27 octobre sont
confirmés, sauf le curseur de parcelle ; une erreur de calcul est corrigée.

**Ce qui reste ouvert.** Rien dans ce contrat ; ce qui dépend de la 5 quater
(rattachement des espèces, durée du premier stade, Kc avant la levée) se
règle à sa relecture. La profondeur de calcul des
62 mm de l'analyse de la ferme n'est plus ouverte : le porteur transmet le 30
octobre 2026 la réponse du laboratoire, 62 mm sur 1 m, et tranche que la RFU
s'exprime toujours en mm par mètre (D-046) ; point ouvert 42 fermé.

**Place et modèle.** En 18 de l'ordre d'exécution depuis l'insertion de la
2.11, après la 3.7 et avant la
5 bis et la 3.8 ; en 19 depuis le 30 octobre 2026, après la 5 quater dont
elle consomme l'ETM, choix du porteur ; son domaine se code après celui de la
5 quater. Contrat écrit en Opus 5.5, sur le mot du porteur, sans
passer par Fable ; relu le 31 octobre 2026 en Opus 5.5 · Très élevé. Code en
quatre PR, le domaine en deux (planches cultivées, puis planches sans
culture), la persistance, puis l'écran : Opus 5.5
· Très élevé pour le domaine, règle agronomique sous contrat écrit dont
l'erreur serait discrète ; Opus 5.5 · Élevé pour la persistance et l'écran.

**Révision du 3 novembre 2026 (D-056).** Sur un complément du porteur, la
profondeur racinaire devient une profondeur par stade pour toutes les
cultures, construite par une règle (0,15 ou 0,20 m au départ, croissance
linéaire jusqu'à la fin de « début + développement », maximum ITAB ou petite
valeur FAO-56), à vérifier à la tarière ; elle remplace la moitié de profondeur
au premier stade. Tomate 0,65 m, courgette et concombre 0,50 m ; melon et
asperge plafonnés à 0,60 m ; plafond de sol facultatif par parcelle. Les
seuils de D-053 sont gardés (la formule du complément était la formule
inversée de D-047), ainsi que la répartition de fin de culture (scénario 28).

Preuve de fin : les quarante et un scénarios du contrat en tests, les tests de
persistance, un parcours navigateur aux deux largeurs, une recette réelle sur
la ferme.

**Code commencé le 6 novembre 2026, sur mandat (D-060).** Le porteur demande
ce jour-là de réaliser seul la 5 ter, la pastille « eau en trop », la
5 quinquies et la refonte ergonomique, en répondant à chaque question par
l'option recommandée ; chaque choix est consigné dans le contrat et dans
D-060. La 3.8 reste hors de ce mandat. PR 1, le domaine
(`lib/domain/soil-reserve/` : le sol, les profils racinaires, le modèle de
sol nu, la jauge jour par jour, les signaux), faite en une seule PR, la jauge
étant continue entre culture et sol nu : les quarante et un scénarios du
contrat en tests (`tests/soil-reserve-crop.test.ts`,
`tests/soil-reserve-bare.test.ts`). Le seuil d'arrosage réglable (D-059) y
entre en deux modes : le seuil selon la culture par défaut, ou un % du plein
réglé par l'exploitation, de 20 à 80 % par pas de 5 %, 50 % proposés, le
seuil selon la culture restant rappelé. Dix-sept précisions faites en codant
sont consignées dans le contrat (section datée du 6 novembre 2026). PR 2, la
persistance, codée le jour même (migration additive 0025, `db/soil-reserve/`,
`tests/db/soil-reserve-persistence.test.ts`) : sept tables, dont six de
révisions immuables ; le jeu commun de trente et un profils racinaires écrit
avec sa source ; aucune valeur de sol écrite, chaque ferme saisit la sienne ;
dix précisions consignées dans le contrat. PR 3, l'écran, découpée en trois :
3a, les réglages du sol, codée le jour même (un pli « Réglages du sol » dans
le bloc « Réserve du sol » de la section « Planning de la semaine » : par
parcelle, la RFU du laboratoire, les cailloux et la RFU du sol calculée
pendant la saisie, la part de référence, TEW, REW, Ze, le plafond de sol, la
provenance et la source ; par jardin ou abri, sa valeur propre ; pour
l'exploitation, le seuil d'arrosage, les coefficients des états de surface et
la part de pluie sous paillage plastique ; parcours P18 aux deux largeurs ;
huit précisions consignées dans le contrat) ; 3b, le bloc par jardin, codé
le jour même (par parcelle, son curseur de plein champ ; par jardin ou abri,
le % du plein de maintenant, la planche la plus basse, le prévu jusqu'à
dimanche, son curseur ; par planche, son état sur sa capacité, son seuil, les
signaux, le drainage, les cultures, les mentions et, sans culture, son état
de surface déclaré ; parcours P19 aux deux largeurs ; neuf précisions
consignées dans le contrat) ; 3c, les profils racinaires dans la page
« Coefficients culturaux », codée le jour même (dans la carte de chaque
culture, la part p et la profondeur de chaque stade qui comptent, le jeu
commun rappelé à côté d'un profil de la ferme, un formulaire qui enregistre
un profil entier à partir d'un jour ; parcours P20 aux deux largeurs ; cinq
précisions consignées dans le contrat) ; 3d, l'état du jour enregistré chaque
matin et la dose au-delà de ce que le sol retient sur les propositions du
planning, codée le jour même (après la météo et l'ETM du matin, l'état des
sept jours d'avant de chaque planche ; sous chaque proposition encore
proposée, les mm qui dépassent ce que le sol peut encore retenir, perdus en
drainage ; deux précisions consignées dans le contrat). Puis la pastille
« eau arrosée en trop », codée le jour même sur le même mandat : en tête du
bloc « Réserve du sol », l'eau d'irrigation des sept derniers jours que le
sol n'a pas pu retenir, partagée avec la pluie au prorata des mm, en tout
puis par planche, en mm et en m³ ; sept points consignés dans le contrat
(« La pastille de l'eau arrosée en trop »). Les sept PR sont fusionnées et
déployées le 6 novembre 2026 (#245 à #251). **Recette réelle faite le
6 novembre 2026** sur son « vas-y » (`docs/recette-5-ter.md`) : le sol de
la Clémentière et une observation de 50 % enregistrés sur ses réponses,
cinq planches justes à la main ; un défaut trouvé, « maintenant » refusé
pour une observation quand l'horloge de l'appareil avance sur celle du
serveur, corrigé le soir même (deux minutes de tolérance, comme pour la
date d'une pose) ; le jugement agronomique et le contrôle des racines à la
bêche sous abri lui reviennent (D-014).

## 5 quater. Extension — Besoin en eau par culture et par stade (✅ close le 14 novembre 2026 ; demandée le 30 octobre 2026, relue le 31, code commencé le 5 novembre, persistance et écran commencés le 6)

Demande du porteur, le 30 octobre 2026 : retrouver dans la roadmap le calcul
du besoin selon la culture et son stade, qu'il avait envisagé au cadrage du
planning (D-024, point 11), puis le verser au dépôt à partir d'un document de
travail préparé par lui avec un autre assistant (sources CRIIAM Sud et
FAO-56, règles, tests chiffrés), sans code. Jusque-là, le sujet n'existait
que comme question ouverte (section 8) et comme « porte laissée ouverte » du
contrat du planning.

**Contrat écrit le jour même** (`docs/crop-water-need-contract.md`, D-045),
à relire par le porteur avant tout code. En bref : pour chaque planche qui
porte une culture et chaque jour, ETM = ET0 × K_abri × Kc × K_paillage ×
K_ombrage ; le Kc vient du CRIIAM Sud pour ses dix-sept légumes, en escalier,
sinon de la FAO-56 en trapèze, jamais les deux pour une même culture ; le
stade est celui que déclare le maraîcher, sinon il se calcule depuis la
semaine d'implantation avec des durées par défaut ; la somme des sept jours
donne un objectif hebdomadaire **proposé**, affiché à côté de l'objectif
saisi. Il n'entre dans le besoin que si l'utilisateur l'adopte, par une
révision d'objectif ordinaire au niveau de la planche ; écart, cumuls,
priorités, faisabilité et planning ne changent pas.

**Relecture du porteur, le 31 octobre 2026 (D-054).** Toutes les questions
du contrat tranchées, point par point, avec une recherche documentaire pour
ce qui n'avait pas de source (section datée du contrat) : dates de stade par
défaut des dix-sept cultures du CRIIAM selon la règle stricte (une phase de la
FAO par stade), corrigées par les sources — tomate 15 et 30 jours, melon
nouaison à 45, haricot 40 et 50, ail à J-45 et J-25, chou-fleur 35 et 50 au
printemps — ; mi-récolte et première récolte calées sur les semaines de
récolte d'OTF ; ail, oignon et fin de pomme de terre à rebours depuis la
récolte ; délais de levée par culture (pomme de terre 25 jours, semis direct
au tableau de Harrington à 15 °C) ; dates fixes, un jeu par saison ;
calendriers fixes pour l'artichaut, l'asperge et le fraisier (ce dernier
estimé, sans source), ces cultures restant sur leur planche après leur
dernière récolte jusqu'à la fin de leur calendrier, exception à D-022 ;
correspondance des 79 espèces de la ferme, par espèce avec exceptions par
série, analogies signalées, fleurs sans référence ; K_abri 0,8 réglable,
paillage × 0,9, lissage désactivé, ombrage codé désactivé et affiché comme
hypothèse ; **mode automatique non retenu**, D-010 inchangée ; sept choix
d'écriture confirmés. Contrat corrigé au passage : contradiction de la
tomate, durées du potiron, ligne « Crucifères », semaines de récolte d'OTF.
Sept scénarios ajoutés (15 à 21). La PR 0 des données de départ est faite
par cette relecture.

**Code commencé le 5 novembre 2026** sur le « vas-y » du porteur, en Opus
5.5 · Max. PR 1, le domaine (#235, `lib/domain/crop-water/`) : les cultures de
référence et leurs courbes (escalier du CRIIAM, trapèze de la FAO-56,
calendrier des pluriannuelles) avec leurs bornes, la correspondance des
espèces et la liste « sans référence Kc », les dates d'une culture tirées de
ses semaines d'Ouvre ta ferme, le stade du jour, calculé ou déclaré, le Kc du
jour avec les surcharges de la ferme, l'abattement et le lissage, l'ET0 du
jour avec sa nature, l'ETM et sa trace, le jour de planche, la proposition
de la semaine, son écart et ses alertes de cohérence, la révision d'objectif
que crée l'adoption, l'avertissement d'aspersion. Les scénarios 1 à 13 et
15 à 24 en tests ; le 14, la non-régression, par la suite existante, qui
passe sans changement. Rien n'est encore branché : ni base, ni écran. Deux
règles du contrat posées au porteur en codant, une question par message, et
tranchées par lui le soir même (D-057) : un stade déclaré recale le
calendrier des stades suivants au lieu de le figer ; la culture reste sur sa
planche jusqu'à la plus tardive de ses semaines de récolte, réalisées ou
attendues, aussi pour la jauge de la 5 ter, le suivi par série gardant sa
règle. Quinze précisions faites en codant, consignées dans le contrat,
modifiables avant la PR de l'écran. PR 1 fusionnée le 6 novembre 2026 à
00 h 25 (`01227cd`) et déployée à 00 h 41 (run 42129119461, quatre jobs
réussis).

**PR 2, la persistance, codée le 6 novembre 2026** en Opus 5.5 · Élevé, comme
le prescrit cette section : migration additive `0023_crop_water_need`,
treize tables et le jeu commun de 32 cultures de référence (dix-neuf du
CRIIAM, l'artichaut et le fraisier en deux types, treize de la FAO-56), avec
la source, la date du relevé et la source des dates par défaut ; la version
d'une culture commune propre à une ferme, ou une culture saisie par elle ;
les surcharges de Kc, les stades déclarés et les K_abri en révisions datées
que la base refuse de modifier ou d'effacer ; la correspondance des espèces ;
le paillage, les filets d'ombrage et les options ; l'ETM du jour par planche
avec sa trace, un jour bloqué n'écrasant jamais la dernière valeur valide.
Dépôts dans `db/crop-water/`, règles d'enregistrement dans
`lib/domain/crop-water/records.ts`, tests de persistance qui relisent le jeu
commun chiffre pour chiffre contre le contrat et rejouent les scénarios 1,
8 et 12 depuis la base. Dix précisions consignées dans le contrat,
modifiables avant la PR de l'écran. Aucune donnée de la ferme n'est écrite.
PR 2 fusionnée le 6 novembre 2026 à 01 h 16 (#236, `0bb0fe1`) et déployée à
01 h 24 (run 42135652593, quatre jobs réussis, migration 0023 appliquée en
ligne). Les quinze précisions du domaine sont validées par le porteur le
6 novembre 2026, toutes sur la recommandation ; les dix de la persistance, posées
une par une pendant le code de l'écran, le sont aussi le jour même.

**PR 3, l'écran, commencée le 6 novembre 2026** sur le « vas-y » du porteur,
en Opus 5.5 · Élevé, découpée en trois PR pour rester relisible : **3a**, la
page « Coefficients culturaux » — les tables des cultures de référence, la
correspondance des espèces de la saison par espèce et par série, la liste
« sans référence Kc » — et le parcours navigateur P14 aux deux largeurs ;
**3b**, la fiche de la planche — stade du jour, Kc, ETM, objectif proposé
face à l'objectif applicable, « Déclarer un stade », « Adopter la
proposition » avec son origine (migration additive) — et la valeur
« proposé » à côté de l'objectif de chaque planche ; **3c**, la fiche de la
série et l'avertissement de l'aspersion en début de cycle, les réglages
(K_abri, paillage, filets, options), les surcharges de Kc, les durées
propres à la ferme et l'ETM enregistrée chaque jour ; elle est découpée à
son tour le jour même en **3c**, les surcharges de Kc et les réglages,
**3d**, l'ETM enregistrée chaque jour et l'avertissement de l'aspersion, et
**3e**, la fiche de la série et les durées propres à la ferme. Puis la
recette réelle sur la ferme, sur son « vas-y ».

PR 3a fusionnée le 6 novembre 2026 à 09 h 46 (#237, `030e628`) et déployée
à 09 h 56 (run 42190102920, quatre jobs réussis, aucune migration).

**PR 3b codée le 6 novembre 2026** : sous le plan, la planche choisie a son
bloc « Besoin de la culture », semaine par semaine ; l'objectif applicable
y est lu par la règle même du besoin ; la proposition adoptée est
recalculée par le serveur et ne s'adopte que pour une semaine qui n'est pas
finie ; elle devient une révision ordinaire de l'objectif de la planche,
avec son origine (migration additive `0024_adopted_goal_origin`), et le
plan se recalcule. « Objectif proposé » paraît sous l'objectif de chaque
planche dans « Besoins d'irrigation ». La ferme de démonstration porte des
carottes en place le jour même sur V01, pour le parcours P15 aux deux
largeurs. Sept précisions consignées dans le contrat ; la place de la
valeur « proposé », dans « Besoins d'irrigation » plutôt que dans le
planning, choisie par le porteur le jour même. PR 3b fusionnée le
6 novembre 2026 à 10 h 22 (#239, `0946a61`) et déployée à 10 h 49 (run
42194501098, quatre jobs réussis, migration 0024 appliquée en ligne).

**Correspondance des espèces de la ferme saisie le 6 novembre 2026** (10 h
15 à 10 h 20), dans le navigateur du porteur et sur son « vas-y » : ses 78
espèces, selon la table du 31 octobre 2026 relue par lui le jour même (l'ail
sans exception, les chicorées frisée et scarole sur la salade d'été par
analogie, après une recherche documentaire).

**PR 3c codée le 6 novembre 2026** : sur la page « Coefficients
culturaux », chaque culture de référence montre ses surcharges de Kc à côté
des valeurs de la source et se surcharge à partir d'un jour, ou revient à la
source ; « Réglages du calcul » règle les options (lissage, ombrage) avec
une phrase qui dit ce que chacune fait, le K_abri de chaque abri, le
paillage plastique des planches de la saison et les filets d'ombrage.
Aucune migration ; parcours P16 aux deux largeurs ; huit précisions
consignées dans le contrat. PR 3c fusionnée le 6 novembre 2026 à 11 h 15
(#241, `995b1fb`), déployée avec la 3d à 12 h 20.

**PR 3d codée le 6 novembre 2026** : ce qui restait de l'écran est découpé
en 3d et 3e. La 3d enregistre chaque matin, après la météo et le planning,
l'ETM de chaque planche pour aujourd'hui et les sept jours d'avant, avec ce
qui l'a produite (la réanalyse remplace la prévision quand elle arrive), et
la fiche de la planche avertit d'un besoin probablement sous-estimé quand
une aspersion arrose une culture au premier stade du CRIIAM tous les trois
jours ou moins. Aucune migration ; cinq précisions consignées dans le
contrat. PR 3d fusionnée le 6 novembre 2026 à 12 h 08 (#242, `877019e`) et
déployée à 12 h 20, avec la 3c.

**PR 3e codée le 6 novembre 2026** : sur la page « Coefficients
culturaux », chaque culture du jeu commun règle ses durées pour la ferme
(délais de levée, début des stades en jours, phases et abattement de la
FAO, jours du calendrier), avec la valeur commune rappelée, et revient aux
durées communes ; dans la vue « Par série » de « Cumuls et historique »,
la fiche de la série montre, sur chacune de ses planches, le stade, le Kc
et l'ETM du jour, la proposition de la planche face à son objectif, et
déclare un stade pour toute la série. Aucune migration ; parcours P17 aux
deux largeurs ; huit précisions consignées dans le contrat, les trois qui
appelaient son choix tranchées par lui le jour même dans le sens codé. PR 3e
fusionnée le 6 novembre 2026 à 12 h 35 (#243, `dfcfa09`), déployée à
12 h 48. **Recette réelle faite le 6 novembre 2026** sur son « vas-y », en
lecture seule (`docs/recette-5-quater.md`) ; le jugement agronomique lui
revient (D-014).

**Place et modèle.** En 20 de l'ordre d'exécution, après la 5 bis et avant la
3.8, place recommandée par l'assistant et choisie par le porteur le 30
octobre 2026 ; en 18 depuis le soir même, avant la 5 ter qui consomme son
ETM et la 5 bis, sur le choix du porteur. Contrat écrit en Opus 5.5, sur le mot du porteur. Code en PR
courtes : PR 0, les données de départ sans code (durées et correspondance,
proposées par l'assistant, validées par le porteur), Opus 5.5 · Élevé ;
domaine, Opus 5.5 · Max (Fable 5.1 · Max avant D-055) — règle agronomique nouvelle qui peut finir dans
l'objectif, le porteur seul juge, erreur silencieuse ; persistance et écran,
Opus 5.5 · Élevé ; ~~mode automatique, s'il est retenu, Fable 5.1 · Très
élevé~~, non retenu le 31 octobre 2026 (D-054).

Preuve de fin : les vingt-quatre scénarios du contrat en tests, aucun résultat
changé dans les tests existants, les tests de persistance, un parcours
navigateur aux deux largeurs, une recette réelle sur la ferme.

## 5 quinquies. Extension — Alertes météo par culture (✅ close le 14 novembre 2026 ; code commencé le 6 novembre 2026)

Suite de la 5 bis. Les idées A1 (gel selon la sensibilité de chaque culture) et
A2 (retrait à l'arrosage avant récolte) de la comparaison avec Tlaloc ont été
validées par le porteur le 6 novembre 2026 ; il y a ajouté le même jour les
aspersions à reconsidérer (sans la partie mildiou du soir) et un **curseur de
microclimat** qui décale d'un coup tous les seuils d'alerte de gel.

**Contrat écrit et relu le 6 novembre 2026** (`docs/weather-crop-alerts-contract.md`,
D-058), à partir de `seuils-gel-legumes-etendus.md` (une cinquantaine de
cultures, valeurs à recontrôler à la source avant de coder). En bref : un seul
seuil de gel par espèce, les stades étant ignorés, avec une marge de 3 °C pour
les sensibles et de 2 °C pour les rustiques ; la laitue et le mesclun à −2 °C ;
les cultures à plusieurs valeurs à la plus prudente ; les cultures sans seuil
(fraisier, asperge, fleurs) sans alerte, avec une saisie par la ferme ; les
cultures sous abri alertées comme le plein champ ; une notification par jour
visé qui nomme les cultures concernées. Arrêt d'arrosage avant récolte :
ail 15 jours, pomme de terre 14, courges 10, melon 7, comptés depuis le
premier jour de la première semaine de récolte attendue. Aspersions : les
créneaux de jour sous abri, jugés au jour sur la température maximale (24 °C)
et le rayonnement moyen (400 W/m²). Information seulement (D-010) ; aucun
appel de plus vers Ouvre ta ferme.

**Place et modèle.** En 21 de l'ordre d'exécution, après la 5 ter, avant la
refonte ergonomique et la 3.8. Code en trois PR (domaine, persistance et
envoi, écran), Opus 5.5 · Élevé : fonctionnalité délimitée sous contrat, tests
et CI jugent, les seuils étant ceux du porteur. Contrat écrit en Sonnet 5.5 ·
Moyen. Preuve de fin : vingt scénarios en tests, isolation entre
exploitations, parcours navigateur aux deux largeurs, recette réelle sur la
ferme.

**Code commencé le 6 novembre 2026, sur mandat (D-060).** PR 1, le domaine
(`lib/domain/crop-alerts/`) : le jeu commun et le rattachement d'une espèce
ou d'une série, la présence d'une culture au jour visé, le gel avec la marge
et le curseur de microclimat, l'arrêt d'arrosage avant récolte, le jour
solaire et les aspersions à reconsidérer, les réglages et leurs bornes, les
textes des notifications. Dix-neuf des vingt scénarios du contrat en tests
(le treizième, l'isolation entre exploitations, se joue avec la
persistance) ; huit précisions consignées dans le contrat (« Précisions
faites en codant le domaine »). PR 2, la persistance et l'envoi : migration
additive 0026 (cinq tables, l'énergie solaire prévue du jour), le jeu commun
des seuils relu ligne par ligne contre le contrat, les saisies de la ferme
en révisions immuables, l'évaluation du gel et des aspersions après chaque
écriture de prévisions, des aspersions après un plan recalculé, du séchage
chaque matin, une alerte enregistrée avant son envoi ; le scénario 13 en
test ; huit précisions dans le contrat (« Précisions faites en codant la
persistance et l'envoi »). PR 3, l'écran : l'encart « Alertes cultures »
sous les alertes météo, avec les réglages et le curseur de microclimat, les
seuils de gel des cultures présentes ou à venir et leur correction, les
cultures sans seuil, les délais de séchage, les prochaines échéances et
l'historique ; parcours P21 aux deux largeurs ; huit précisions dans le
contrat (« Précisions faites en codant l'écran »). Les trois PR sont
fusionnées et déployées le 6 novembre 2026 (#252 à #254). **Recette réelle
faite les 6 et 7 novembre 2026** sur son « vas-y »
(`docs/recette-5-quinquies.md`) : ses 24 légumes rattachés
au jeu commun sur sa réponse ; la vraie alerte de gel du dimanche
8 novembre produite, mais refusée par le service d'envoi, son étiquette
portant une virgule ; corrigé le soir même, chaque notification passée au
contrat du service d'envoi en test (« Précisions faites à la recette
réelle » du contrat), corrigé le soir même (#258). L'alerte arrive ensuite
sur son téléphone, mais seulement à son réveil (00 h 09 pour 00 h 02), et la
toucher ne l'ouvre pas : chaque notification part désormais en priorité
haute, et le toucher amène le module au premier plan avant d'ouvrir la page
(`docs/push-worker-contract.md`, « Priorité et toucher »). À l'essai final
du 7 novembre 2026, l'alerte arrive à la minute de l'envoi sur son téléphone
verrouillé et sonne, et la toucher ouvre le module. Le jugement agronomique
lui revient (D-014), dont la présence de la patate douce et de la tomate sur
les planches en novembre, lue dans OTF.

## Refonte ergonomique — charte du module (✅ close le 14 novembre 2026 ; code commencé le 6 novembre 2026)

Charte validée par le porteur le 6 novembre 2026, d'après les maquettes de
`/mnt/project-files/charte-module/`, consignée dans `docs/charte-module.md`.
Chantier d'habillage, CSS seul, séparé de la 3.8, qui garde la
réorganisation de l'interface. Les trois polices (Bricolage Grotesque,
DM Sans, Open Sans) sont sous licence SIL OFL 1.1 : le module les héberge
avec leur `OFL.txt`.

**Code commencé le 6 novembre 2026, sur mandat (D-060)**, en trois temps qui
suivent l'ordre conseillé par la charte, chaque question tranchée par
l'option recommandée et consignée dans la charte (« Application ») :

- R1, les jetons, les polices hébergées, le fond, les blocs et les rayons :
  texte courant à 13 px aux deux largeurs, grandes sections blanches sur la
  feuille, gris et verts ramenés à ceux de la charte, rayon unique, deux
  ombres ; neuf précisions ; fusionné et déployé le 7 novembre 2026
  (#257).
- R2, les boutons, les onglets, les tableaux et les tuiles de totaux : quatre
  sortes de boutons, le bleu quittant les boutons ; l'onglet choisi souligné
  de vert ; les lignes alternées des tableaux ; les tuiles vert pâle, celles
  de la pluie en bleu eau ; cinq précisions ; fusionné et déployé le
  7 novembre 2026 (#263).
- R3, les couleurs d'état, le bleu eau et les icônes : les messages aux
  couleurs d'état de la charte, un seul bleu, celui de l'eau, le plan gardant
  ses couleurs ; deux symboles dessinés au trait ; la navigation de la charte
  (menu latéral, barre du bas) renvoyée à la 3.8, qui réorganise
  l'interface ; cinq précisions ; fusionné et déployé le 7 novembre 2026
  (#264). Un défaut trouvé le 7 novembre 2026 au contrôle de départ de la
  3.8 : nommé `app/irrigation/icon.tsx`, le composant des icônes suivait la
  convention des fichiers de métadonnées du cadre, qui en faisait l'image de
  l'onglet de la page ; chaque page la demandait et recevait une erreur 404,
  invisible au navigateur sans tête des parcours. Corrigé le jour même sur
  le choix du porteur (« avant la 3.8, chacun sa PR ») : renommé
  `line-icon.tsx`, un test interdit ces noms sous `app/`, et P0 demande
  lui-même les icônes et le manifeste que la page déclare.

**Relecture visuelle du porteur, le 7 novembre 2026** : l'ensemble lui plaît
et se lit bien, mais il ne voit pas de vrai changement, ni le rapprochement
attendu avec OTF. Les captures de la même page avant la refonte, après elle
et après la 3.8 (`/mnt/project-files/refonte-avant-apres/`) le confirment :
le module avait déjà un vert presque identique à celui d'OTF, et la refonte
ne déplaçait rien ; seuls le grand titre et la teinte du fond changent à
l'œil. **Deuxième passe, R4, décidée le jour même (D-068)** sur une maquette
validée par lui telle quelle (`/mnt/project-files/refonte-avant-apres/maquette/`,
détail dans `docs/charte-module.md`, « Deuxième passe ») : le plan sans
bandeau vert foncé, chaque parcelle en bloc blanc simple ; moins de cadres
dans les cadres ; les étiquettes écrites normalement au lieu de petites
majuscules grises ; le titre de la page à la taille de la charte (22,75 px,
20 px au téléphone) ; au téléphone, la barre anthracite d'OTF en haut ;
l'en-tête de l'ordinateur allégé, l'état des données d'OTF en une ligne, les
mesures de la planche en tuiles vert pâle. CSS et habillage seulement :
aucun calcul, aucun texte, aucune page ne change. Place : juste après la
3.8, avant la 3.8 bis, un seul chantier de code à la fois ; Opus 5.5 ·
Élevé. **Codée le 7 novembre 2026 au soir**, une fois la PR 7 de la 3.8
déployée : une barre du haut commune aux pages (`shell/topbar.tsx`), le
reste dans les feuilles de style ; la cloche du téléphone mène aux
réglages des notifications quand une case cochée en envoie ; le nom de la
ferme garde l'intitulé de la session, sans flèche, faute de choix de ferme
avant la tranche 4 ; les cadres dans les blocs deviennent des fonds
alternés, gris feuille puis blanc ; l'eau du jour passe en tuile vert pâle.
Les onze pages capturées aux deux largeurs sur les données de démonstration
et comparées à la maquette ; relecture du porteur à venir.

Preuve de fin : les tests et les parcours navigateur verts aux deux
largeurs ; la relecture visuelle du porteur ; pour R4, chaque page comparée
à la maquette aux deux largeurs, puis sa relecture.

## 5 sexies. Extension — Finitions, graphique des réserves du sol et vue satellite (🔶 inscrite le 13 novembre 2026, style refait, graphique codé, vue satellite close)

Trois chantiers demandés par le porteur entre le 8 et le 13 novembre
2026, tous trois **sans règle agronomique nouvelle**, inscrits ensemble
pour que la roadmap fasse foi sur leur ordre et leur réglage (D-107).
Chacun est une PR de code précédée, quand il en faut un, de la section de
contrat à verser dans la même PR ; le style démarre dès la fusion de ce registre sur le mandat
d'autonomie du porteur (13 novembre 2026), et un seul chantier de code à
la fois.

| N° | Chantier | État | Modèle · effort |
| --- | --- | --- | --- |
| S1 | Style « un peu plus joli » (R5) | 🟡 refait sur le dépôt public, en ligne le 14 novembre 2026 à 3 h 27 (#39, D-108) ; relecture visuelle du porteur à venir | Opus 5.5 · Élevé — habillage seulement, sous maquette validée, les tests de style et la CI jugent ; c'est la ligne des passes R3 et R4 |
| S2 | Graphique des réserves du sol (variante B) | 🟡 codé le 14 novembre 2026 sur le mandat d'autonomie du porteur (D-109), contrat versé, parcours P33 ; **en ligne** (#42, `72e6df6`, déployé le 14 novembre 2026 à 5 h 12, run 43554060404) ; relecture du porteur sur la version déployée | Opus 5.5 · Élevé — un affichage sous contrat écrit, aucun calcul nouveau, des tests et des parcours le jugent |
| S3 | Vue satellite de la parcelle (MapLibre et IGN) | ✅ contrat écrit le 14 novembre 2026 (D-110, `docs/satellite-view-contract.md`, F201 à F213), en ligne (#43), **validé par le porteur le 14 novembre 2026 à 15 h 41** ; **PR 1, le domaine, en ligne** (#44, D-111, F214 à F223), sans interface ; conditions A, B et C levées le 14 novembre 2026 ; **PR 2, l'onglet, en ligne** (#47, D-113, F224 à F231, parcours P34, déployée le 14 novembre 2026 à 19 h 34, run 43625642370) ; ses premières remarques corrigées le soir même (#49, D-115, F232 à F235) ; **relue et validée par le porteur le 14 novembre 2026 à 21 h 11 : close** | Opus 5.5 · Très élevé — migration, lecture de données d'OTF, bibliothèque et service externes, pas d'équivalent dans le module : contexte étendu et plus de liberté de conception |

### S1 — Style « un peu plus joli » (troisième passe, R5)

Le porteur trouve le style austère et a choisi cinq touches sur une
maquette, **sans quitter la charte d'Ouvre ta ferme** : une pastille
ronde à icône au trait devant le titre de vingt blocs (verte, bleu eau
pour l'eau et la pluie) ; les tuiles de totaux à filet de couleur, avec
une icône devant le libellé et un chiffre un peu plus grand ; le bandeau
d'annonce en pointillé vert avec l'étiquette « Nouveau », comme la
Boîte à outils d'OTF ; les cartes qu'on ouvre d'un clic teintées de vert
pâle au survol, sans déplacement ; de petits dessins au trait dans les
grands états vides.

Le travail est **déjà fait une fois**, sur l'archive : patch
`r5-style-plus-joli.patch`, corps de PR et captures dans
`/mnt/project-files/style-plus-joli/` (feuille `finitions.css`,
`line-icon.tsx`, deux composants de tuiles, jeton `--green-universe`,
`tests/style-finitions.test.ts`, six précisions pour la charte). **À
refaire sur le dépôt public**, par un fil de code qui rejoue le patch sur
`main` à jour, renumérote ses décisions et refait les captures avant et
après aux deux largeurs sur les onze pages. Habillage seulement : aucun
calcul, aucun texte, aucune migration. Il passe **avant** le graphique,
qui se branche sur ses classes (tuiles, pastilles, jeton de bleu eau).

**Refait la nuit du 13 au 14 novembre 2026** sur le mandat d'autonomie
du porteur (D-108), en Opus 5.5 · Élevé : la feuille et le test de
l'archive rejoués tels quels, les tuiles du planning adaptées à leurs
trois tuiles de gestes, seule la cible ajoutée aux icônes (le soleil et
l'horloge y étaient), les cartes des cultures et des espèces gardant le
survol qu'elles ont ; « Aujourd'hui » a déjà ses pastilles. Captures
avant et après aux deux largeurs dans
`/mnt/project-files/style-plus-joli/captures-public/`.

Preuve de fin : les tests et les parcours navigateur verts aux deux
largeurs ; les captures avant et après ; la relecture visuelle du porteur
après déploiement.

### S2 — Graphique des réserves du sol, variante B

Demandé par le porteur le 8 novembre 2026 (« une représentation
graphique des réserves du sol par bloc, un peu jolie »). **Variante B
choisie par lui le jour même** sur maquette
(`/mnt/project-files/reserve-du-sol-graphique/maquette-reserve-du-sol.html`) :
une barre par jardin ou abri, de 0 à 100 % du plein, remplie en bleu
eau ; les planches de ce jardin en points sur la barre, orange sous leur
seuil ; un trait pointillé pour le prévu de dimanche ; « inconnue » sans
chiffre quand le pourcentage est inconnu, jamais zéro (D-003) ; toucher
une barre ouvre le pli du jardin. **Aucun calcul nouveau, aucun chiffre
qui ne soit déjà sur la page** (D-047 inchangée). La section de contrat à
verser dans `docs/soil-reserve-contract.md` est rédigée
(`brouillon-contrat-vue-ensemble.md`, même dossier) : dix points, dont
l'accessibilité et le téléphone à 390 px.

Une seule PR : contrat, code, parcours, registres. Elle vient après le
style, dont elle reprend les classes communes ; décision et précisions à
numéroter au moment de la PR. Point à relire au lancement : la valeur du
pourcentage et le prévu de dimanche viennent des calculs déjà en place
(`garden.percent`), à vérifier dans le dépôt à jour.

Preuve de fin : un test par règle d'affichage (inconnue, abri, sous le
seuil, arrêt avant récolte, sans planche cultivée), le parcours
navigateur aux deux largeurs, la relecture du porteur.

**Codé la nuit du 13 au 14 novembre 2026** sur le mandat d'autonomie du
porteur (D-109), en Opus 5.5 · Élevé, après les correctifs des points
ouverts 67 et 68. Vérifié au lancement : le % de la barre est
`garden.percent`, le titre même du pli, et le prévu de dimanche le dernier
jour de `week` du jardin, tous deux déjà calculés par `soilGaugeView`. Le
contrat versé dans `docs/soil-reserve-contract.md` (« La vue d'ensemble
par jardin », dix points et sept précisions, F194 à F200) ; le module
`lib/domain/soil-reserve/garden-bars.ts` et ses tests
(`tests/soil-reserve-garden-bars.test.ts`, un par règle d'affichage) ;
la barre au composant `soil-bars.tsx`, la feuille `soil-bars.css` ; le
parcours P33 aux deux largeurs. Reste la relecture du porteur sur la
version déployée.

### S3 — Vue satellite de la parcelle

Recherche faite le 8 novembre 2026, sans code
(`/mnt/project-files/vue-satellite/recherche-vue-satellite-otf.md`) :
Ouvre ta ferme affiche un fond satellite dans son plan de la ferme ;
le module en offrirait un dans le bloc de la parcelle (matériel et
placement). **Le porteur a choisi le gratuit le 8 novembre 2026 à
11 h 13** : **MapLibre GL JS** (licence BSD) avec les **orthophotos de
l'IGN** (France, sans clé), un fond interchangeable pour les fermes
hors de France, pas de Mapbox. Le module lit déjà `/zoneList` et
`/plotList` mais jette `coordinates` : le code les garde (migration),
cadre la carte sur la parcelle, dessine les contours des jardins avec
leur nom et leur mode, une bascule satellite et dessin, l'échelle et
l'attribution du fournisseur ; **pas de position des planches** (OTF n'en
donne pas) ; « contour absent » est un cas normal, jamais un onglet vide
ou cassé.

Avant tout code, un fil de contrat écrit la section (`docs/`) et fixe
trois faits à constater, non vérifiés à ce jour : la forme réelle de
`coordinates` sur la ferme de test (au plus quatre requêtes par seconde,
OTF en lecture seule), une tuile IGN réelle, et les conditions d'usage de
cartes.gouv.fr. Le module étant multi-fermes, rien n'y suppose la ferme
du porteur. Le coût est nul pour la France ; le fond d'une ferme hors
de France reste à décider ferme par ferme, avec la clé de cette ferme et
jamais un achat à la place du porteur.

**Contrat écrit le 14 novembre 2026** (D-110,
`docs/satellite-view-contract.md`, précisions F201 à F213), sur le mandat
d'autonomie de la nuit, en Sonnet 5.5 · Moyen. Constats : les conditions de
cartes.gouv.fr sont lues (gratuit, tuiles WMTS non soumises à limite,
blocage possible en cas d'abus, aucune compensation) ; **la forme de
`coordinates` et une tuile IGN restent non vérifiées** (aucun jeton de la
ferme dans ce fil ; le relais réseau du bac à sable refuse `data.geopf.fr`),
elles deviennent les conditions d'entrée A et B du code, avec la lecture de la
licence de la couche (C). Trouvé en lisant le code : l'instantané OTF est
gardé en JSON dans `otf_snapshots`, un champ `outline` optionnel suffit, donc
**aucune migration SQL** (le numéro 0031 reste libre). Reste la relecture du
porteur avant tout code.

Preuve de fin : le contrat validé, des tests sur la lecture et le
rangement des contours (absents, nuls, trous), le parcours navigateur
aux deux largeurs, une relecture du porteur sur sa ferme.

**Contrat en ligne** (#43, fusionnée le 14 novembre 2026 à 5 h 35, déployée
à 5 h 53, run 43557444868) **et validé par le porteur le 14 novembre 2026
à 15 h 41** (« 3 je valide »). La condition C est levée le jour même par un
fil de recherche : les orthophotos de l'IGN sont sous Licence Ouverte 2.0,
réutilisables à des fins commerciales, donc par un service multi-fermes,
avec le crédit « IGN » et un lien vers la source.

**PR 1, le domaine, codée le 14 novembre 2026** (D-111, précisions F214 à
F223 au contrat, section 11), en Opus 5.5 · Très élevé, sans interface : la
lecture tolérante de `coordinates` (`lib/domain/otf/outline.ts`), rangée dans
l'instantané (champ `outline` optionnel, aucune migration, aucune requête de
plus à OTF), et `lib/domain/satellite-view/` : cadrage, « en France », fonds
IGN et « Dessin », style de la carte, liste des jardins, dessin de secours en
SVG. Tests : `tests/otf-outline.test.ts`, `tests/satellite-view.test.ts`, et
l'ancien cache dans `tests/snapshot-validation.test.ts`.

**PR 1 en ligne** (#44, fusionnée le 14 novembre 2026 à 16 h 35,
déployée à 16 h 51, run 43611019947). **Conditions A et B levées le jour
même dans le Chrome du porteur** (contrat, section 12) : OTF envoie un
anneau fermé de points par parcelle et par jardin, `null` sans dessin, que
la lecture range telle quelle ; la tuile IGN vient sans clé, jeu
`PM_0_19`, zoom 19, rien à l'échelle d'une ferme en Polynésie française.

**PR 2, l'onglet, codée le 14 novembre 2026** (D-113, précisions F224 à
F231) : dans « Matériel et placement », les onglets « Plan » et « Vue
satellite » ; MapLibre 6.16.0 chargé à l'ouverture seulement, la parcelle
et ses jardins sur les photos de l'IGN ou le « Dessin », la liste des
jardins, la mise en évidence dans les deux sens, la bascule mémorisée par
l'appareil, le repli « Dessin » quand le fond manque, le dessin SVG sans
WebGL ; la ferme des parcours porte des contours inventés sur un lieu
fictif ; parcours P34 aux deux largeurs. **PR 2 en ligne** (#47, `a29605a`,
fusionnée le 14 novembre 2026 à 19 h 16, déployée à 19 h 34, run
43625642370, les cinq jobs réussis, aucune migration).

**Les premières remarques du porteur, le soir même** (D-115, contrat
section 13, F232 à F235) : la démonstration ne montrait aucune carte, ses
fermes n'ayant aucun contour ; les trois fermes garnies sont désormais
dessinées, sur des lieux inventés tirés des dimensions d'OTF, la ferme
vierge non. Sur une ferme à beaucoup de jardins, la liste laissait une
grande zone vide sous la carte : à l'ordinateur, elle a maintenant la
hauteur de la carte et son propre ascenseur. En ligne (#49, `360a73e`,
fusionnée le 14 novembre 2026 à 20 h 36, déployée à 20 h 54, run
43633039546, les cinq jobs réussis).

**S3 close le 14 novembre 2026 à 21 h 11** : le porteur a relu l'onglet
sur sa ferme et dans la démonstration, « impeccable ». Limite connue
laissée telle quelle : sur une parcelle aux jardins serrés, leurs noms
peuvent se chevaucher sur la carte.

**Ce qui attend le porteur.** La relecture de S1 et de S2 à leur mise en
ligne ; S3 est relue et close. Ensuite le script des cas de test du moteur commun (24
sexies, section 6 quater), puis l'audit ergonomique final de toutes les
pages.

## 6. Tranche 4 — Généralisation et intégration OTF (⬜)

À cadrer avec le développeur d'Ouvre ta ferme après la 3.9. Les états
« partiellement » proviennent de la roadmap Word et sont à confirmer.

| N° | Sous-tranche | État | Modèle · effort |
| --- | --- | --- | --- |
| 4.0 | Démo guidée avec saisons : ferme de démonstration séparée, trois fermes fictives, visite guidée (D1 à D4, `docs/demo-guided-contract.md`) | 🔶 contrat validé le 8 novembre 2026, code après la 3.9 ; D1 codée le 13 novembre 2026 sur sa branche, PR après le tag `v0.2.0` ; D2 et D3 codées la même nuit sur les leurs ; D4 codée le 13 novembre 2026 au soir, sur le « vas-y » exprès du porteur ; **D1 à D4 en ligne** (#34 à #37, puis #45 et #46 le 14 novembre 2026) ; **recette réelle conforme le 14 novembre 2026**, Nicolas connecté le soir même ; **remise à zéro de nuit lue dans les journaux du Worker de démonstration le 21 novembre 2026** (trois nuits, du 19 au 21 novembre, chacune à 3 h 17 heure de Paris ; 0, 3 et 3 espaces mis de côté ; aucun refus, aucune erreur ; conforme à F188 ; consignée avec l'amélioration n° 4, D-290) ; reste la première connexion de Vincent | Opus 5.5 · Élevé (ligne 25, à relire au lancement) — D4 (Cloudflare) sur accord exprès du porteur |
| 4.1 | Identité stable des exploitations (`otf_farm_id` alimenté automatiquement) | 🟡 **commencée le 17 novembre 2026 avec la 4.2, en un seul chantier**, sur le choix du porteur (D-155, F325 à F336, section 5 bis du contrat) : PR 1 sur 3, la clé d'espace dans chaque requête, **en ligne le 18 novembre 2026 à 0 h 35** (#87) ; PR 2, l'identité lue chez OTF et le rattachement automatique (D-156, F337 à F344), **en ligne le 18 novembre 2026 à 10 h 41** (#88) ; PR 3, le régulateur des appels par ferme (D-157), **en ligne le 18 novembre 2026 à 11 h 25** (#89) | Opus 5.5 · Max, avec la 4.2 (choix du porteur, D-155 ; Opus 5.5 · Élevé avant) — champ déjà présent, alimentation à automatiser |
| 4.2 | Droits et isolation multi-structure | 🟡 **commencée le 17 novembre 2026 avec la 4.1** (D-155) : la PR 1 sur 3, en ligne le 18 novembre 2026 (#87), filtre chaque requête par la personne et la ferme ensemble ; la PR 2, en ligne le 18 novembre 2026 (#88), ferme la lecture d'OTF aux espaces d'une autre ferme ; la PR 3, en ligne le 18 novembre 2026 (#89), tient le quota de chaque ferme à part ; revue par un second fil faite le 18 novembre 2026 : un défaut à corriger avant la 4.6 (un appareil partagé reçoit les notifications de deux espaces), le reste repris au contrat de la 4.3 (D-158) ; **le défaut corrigé le 18 novembre 2026 au soir** (D-159, F371 à F378 : un appareil, une personne ; #92, en ligne le 18 novembre 2026 à 22 h 52) ; preuves C1 et C2 de la revue (D-160, F379 et F380 : passage « rattachement », contrôle de cohérence des espaces ; #93, en ligne le 19 novembre 2026 à 0 h 49) | Opus 5.5 · Max (Fable 5.1 · Très élevé avant D-055) — une fuite entre fermes est discrète et grave |
| 4.3 | Connexion de chaque ferme à OTF par OAuth : coffre des jetons, renouvellement, révocation, droits, régulateur partagé et budget du jour (la ligne de septembre disait « Contrat d'intégration OTF, SSO, lien dans le menu Production » : ni le SSO ni un lien dans le menu d'OTF ne dépendent du module, F350) | 🟡 **contrat écrit le 18 novembre 2026** (D-158, F349 à F370, section 6.3 du contrat ; #91, en ligne le 18 novembre 2026 à 22 h 21) ; **PR 1 sur 5, le compteur partagé, codée la nuit du 18 au 19 novembre 2026** sous le mandat de nuit du porteur (D-161, F381 à F390, section 6.3 bis du contrat), en ligne le 19 novembre 2026 à 1 h 33 (#94) ; **PR 5, les tests de contrat des routes, codée la même nuit, avant la PR 2** (D-162, F391 à F396, section 6.3 ter du contrat), en ligne le 19 novembre 2026 à 2 h 10 (#95) ; **PR 2, le coffre des jetons, codée la même nuit** (D-163, F397 à F403, section 6.3 quater du contrat), PR ouverte, fusion après la relecture du texte de confidentialité par le porteur (F367) ; voie de secours par clé collée : pas de code tant que le reste du pilote n'est pas prêt (choix du porteur le 18 novembre 2026, F369) ; code sur son « vas-y », en cinq PR, dont trois sans accès d'OTF ; essai de bout en bout sur « Ferme v2 » n° 4394 à la validation d'OTF (formulaire envoyé le 18 novembre 2026) ; **revue de l'isolation du 22 novembre 2026** : D2 et D5 fermés (#95, #94), D3 à faire dans la PR 4 (F364), D4 venu avec le correctif des identifiants d'alarme (#176) ; la PR 3 et la PR 4 seront relues à part (E8) | Opus 5.5 · Max (Fable 5.1 · Très élevé avant D-055) — identité et contrat avec un tiers, erreur difficile à rattraper |
| 4.4 | Configuration et accueil d'une nouvelle ferme | 🟡 **contrat écrit le 19 novembre 2026** (D-168, F417 à F428, section 8 bis du contrat), sans code ; cinq PR, dont trois sans l'accès d'OTF ; quatre réponses du porteur le 19 novembre 2026 (TEW/REW au milieu de la fourchette FAO-56, textures d'OTF par correspondance directe ou classe voisine, région « Auvergne-Rhône-Alpes » pour ses conduites, modèle de ses 78 liens espèce-culture) ; code sur la place de code libre du dépôt, après la 4.3 PR 3 et 4 pour l'essai réel ; **code commencé le 20 novembre 2026** sur le « vas-y » du porteur (7 h 52) : **PR 1 sur 5** (D-222, F581, section 8 bis.9 du contrat), l'état de l'accueil (table `irrigation_onboarding_steps`, migration 0034) et l'espace existant marqué « accueil fait avant la 4.4 », sans changer une valeur (essai sur une copie), l'accueil replié dans Réglages, **en ligne le 20 novembre 2026 à 16 h 13 (#126, fusionnée à 15 h 51, run 44757499085 vérifié job par job : les cinq jobs verts)** ; la bascule des défauts en « à renseigner » et le bandeau « À finir » passent aux PR des étapes qui permettent de les remplir (PR 2 à 5) ; **PR 2 en trois** (D-223, F582, section 8 bis.10) : **2a**, la commune choisie par la personne (sans elle, ni météo, ni gel, ni ET0 ; le siège seulement d'un geste, « en dernier recours » ; hors de France métropolitaine refusé) et le bandeau « À finir : commune de la ferme. », **en ligne le 20 novembre 2026 à 16 h 40 (#127, fusionnée à 16 h 14, run 44761350240 vérifié job par job : les cinq jobs verts)** ; **2b** (D-224, F583, section 8 bis.11), parcelles et abris classés par la personne (table `irrigation_plot_shelters`, migration 0035) : un jardin non classé est « à classer », sans besoin, réserve ni proposition calculés, la raison dite ; la proposition vient du type d'OTF, sinon du nom (« serre », « châssis » ajoutés), **en ligne le 20 novembre 2026 à 17 h 34 (#129, fusionnée à 17 h 09, run 44770488501 vérifié job par job : les cinq jobs verts)** ; 2c la proposition par `placeLngLat`, à l'accès d'OTF ; **PR 3** (D-225, F584, section 8 bis.12) : le sol, ni TEW ni REW préremplis pour une ferme neuve ; la texture choisie parmi les neuf du tableau 19 de la FAO-56 les propose au milieu de leur fourchette, à ajuster, et reste gardée (colonne `texture`, migration 0036) ; l'étape « Sol » confirmée par le sol de chaque parcelle, bandeau « À finir : sol de N parcelles », **en ligne le 20 novembre 2026 à 18 h 03 (#131, fusionnée à 17 h 37, run 44775171860 vérifié job par job : les cinq jobs verts)** ; 3b, la texture d'OTF, à l'accès d'OTF ; **PR 4 en trois** (D-226, F585, section 8 bis.13) : **4a**, les racines : pour une ferme neuve, l'asperge et le melon prennent la borne basse de la FAO-56 (1,20 m, 0,80 m) au lieu du plafond de 0,60 m du porteur, posée à la lecture, sans migration, **en ligne le 20 novembre 2026 à 18 h 25 (#132, fusionnée à 18 h 06, run 44779979091 vérifié job par job : les cinq jobs verts)** ; **4b** (D-227, F586, section 8 bis.14), la région d'origine des cultures : chaque fiche dit d'où viennent ses dates de stade, une ferme neuve d'une autre région que le Sud / Occitanie est avertie sur les cultures du CRIIAM, la région tirée de la commune confirmée, sans migration, **en ligne le 20 novembre 2026 à 18 h 54 (#133, fusionnée à 18 h 26, run 44783377195 vérifié job par job : les cinq jobs verts)** ; **4c** (D-228, F587, section 8 bis.15), l'étape « Rattachez vos espèces » : une proposition par espèce, du modèle sinon du nom, cochée et rattachée d'un geste, l'étape « Cultures » confirmée avec son compte, sans migration, **en ligne le 20 novembre 2026 à 19 h 21 (#134, fusionnée à 18 h 55, run 44787894765 vérifié job par job : les cinq jobs verts)** ; **4d** (D-231, F590, section 8 bis.18), le modèle : 40 liens espèce-culture relevés en lecture seule dans la ferme du porteur (77 espèces en 2026), l'analogie gardée, en ligne le 20 novembre 2026 à 21 h 01 (#146, fusionnée à 20 h 41, run 44804467204 vérifié job par job : les cinq jobs verts) ; **PR 5 en deux** (D-229, F588, section 8 bis.16) : **5a**, « Réglages à relire » : les groupes de valeurs de départ des cases cochées, lus des constantes du calcul, avec leur source, validés ou passés ; aucun planning avant la validation du groupe « Planning », **en ligne le 20 novembre 2026 à 20 h 09 (#135, fusionnée à 19 h 45, run 44795804220 vérifié job par job : les cinq jobs verts)** ; la borne de l'ET0 reste à 12 mm/j, son passage à 15 proposé au dépôt commun (MC-37) ; **MC-37 acceptée par Nicolas le 20 novembre 2026, borne portée à 15 dans une PR à part** (D-232, F591, section 8 bis.19 : constante, table des ETM du jour recréée par la migration 0042, cas L6 conforme), fusionnée après la 4.5 et l'export de la base par le porteur ; en ligne le 21 novembre 2026 à 22 h 37 (#156, fusionnée à 22 h 08, run 44950009344 vérifié job par job : les cinq jobs verts ; export de la base fait par le porteur à 22 h 08, 42 migrations reçues) ; **5b** (D-230, F589, section 8 bis.17), la vérification finale : chaque groupe des réglages confirmé, passé ou proposé, et ce qui reste inconnu (espèces, jardins, sol) avec son lien, en ligne le 20 novembre 2026 à 20 h 39 (#137, fusionnée à 20 h 12, run 44799990126 vérifié job par job : les cinq jobs verts) ; plusieurs fermes d'une même personne (F418) avec la 4.3, PR 3 | Opus 5.5 · Élevé — parcours délimité, vérifiable par un essai réel |
| 4.5 | Exploitation : observabilité, sauvegardes D1, conservation, support | 🟡 **contrat écrit le 19 novembre 2026** (D-220, F560 à F569, section 10 bis du contrat) ; **codée le 20 novembre 2026 ; en ligne en entier le 21 novembre 2026 à 13 h 32** (#138 à #154, déploiements consignés par #160 ; #160 consigné par #161 ; premier export de la semaine fait et noté par le porteur le 21 novembre 2026 avant la fusion de l'effacement) : PR 1 sur 5, le registre des tâches attendues (D-240, F600 à F607, section 10 bis.11), en ligne ; PR 2, première partie, la veille de 9 h et la page « État du module » (D-241, F608 à F613, section 10 bis.12), en ligne ; PR 2, seconde partie, chaque ferme sur la page d'état et le garde des journaux (D-242, F614 à F618, section 10 bis.13), en ligne ; PR 4, première partie, l'export hebdomadaire chiffré et contrôlé, et son geste sur la page d'état (D-243, F620 à F626, section 10 bis.14), en ligne ; seconde partie, l'essai de restauration S1 à S3 (`pnpm backup:rehearse`, joué en simulation) et la restauration d'une base perdue depuis un export (`pnpm backup:restore`) (D-244, F627 à F635, section 10 bis.15), en ligne, **essai chez Cloudflare réussi le 20 novembre 2026** ; troisième partie, l'essai au registre des tâches (une fois par trimestre) et son geste sur la page d'état (D-245, F636 et F637, section 10 bis.16), en ligne ; PR 3, première partie, le moteur de l'effacement d'une ferme (demande, sept jours d'attente, effacement par lots bornés repris au passage suivant, ligne de la page d'état) (D-246, F640 à F648, section 10 bis.17), en ligne, la seconde partie (le geste dans « Réglages ») après la fusion de la 4.4 ; PR 5, première partie, la conservation table par table et les purges du matin (D-247, F649 à F653, section 10 bis.18), en ligne ; PR 3, deuxième partie, les appareils d'une ferme effacée et ceux sans réponse depuis 90 jours, dans le Worker de notification (D-248, F654 à F656, section 10 bis.19), en ligne ; PR 5, deuxième partie, la page de confidentialité (durées, phrase des 30 jours ; relue par le porteur avant la fusion), les exports gardés cinq semaines au plus et le support (D-249, F657 à F659, section 10 bis.20), en ligne ; PR 5, troisième partie, le journal d'accès du support et les coûts sur la page d'état (D-250, F660 à F664, section 10 bis.21), migration 0041, en ligne ; PR 3, troisième partie, la demande dans « Réglages » après le nom de la ferme tapé, l'espace figé, l'annulation et l'effacement sans attendre sur demande écrite (D-251, F665 à F669, section 10 bis.22), sans migration, en ligne ; cinq PR : registre des tâches et veille, page d'état et journaux, effacement d'une ferme, sauvegarde et restauration essayées sur une base d'essai, conservation et support ; copie hors de Cloudflare tranchée par le porteur (export hebdomadaire chiffré gardé par lui, gratuit) ; phrase des 30 jours de la confidentialité **approuvée par le porteur le 19 novembre 2026**, à appliquer telle quelle dans la PR 5 ; après la 4.4 dans l'ordre, la PR 1 pouvant venir plus tôt si la place de code est libre | Opus 5.5 · Très élevé — une sauvegarde qui ne restaure pas est un défaut silencieux |
| 4.6 | Pilote multi-fermes et mise en production | 🟡 **contrat écrit le 19 novembre 2026** (D-221, F570 à F580, section 10 ter du contrat), sans code : douze conditions d'entrée vérifiées à la source (OTF validé, 4.3 PR 3 et 4, 4.4, 4.5, relecture juridique, revue d'isolation de la 4.3 à la 4.5, part du quota…), une seule ferme d'abord, accord écrit par version datée, preuve « A ne voit jamais B » sur de vraies fermes sans que l'assistant ouvre l'espace d'une ferme tierce, six causes d'arrêt et un retour en arrière essayé à blanc ; la première PR (accord, grille, fiche de retour) peut s'écrire avant la fin de la 4.5 ; ne commence qu'après les 4.3 à 4.5 et le « vas-y » du porteur sur la fiche d'entrée ; **PR 1 sur 4 écrite le 20 novembre 2026** (D-260, sans code, Sonnet 5.5 · Moyen) : `docs/pilote-accord-modele.md`, `docs/pilote-recette.md`, `docs/pilote-retour-modele.md` et `docs/pilote-fiche-entree.md` (douze lignes vides) ; **la relecture juridique (E6) est levée par décision du porteur le 22 novembre 2026 à 17 h 50** (D-299 : aucun relecteur trouvé, il en prend la responsabilité ; les textes restent non relus par un juriste), l'accord n'attend plus que les autres conditions et le choix des fermes, et l'envoi reste son acte ; aucune ferme n'est contactée par l'assistant ; **revue de l'isolation de la 4.3 à la 4.5 (E8) faite le 22 novembre 2026** (rapport `/mnt/project-files/tranche-4/revue-isolation-fermes-2026-11-22.md`) : aucune fuite ; E8 pas encore cochable (D3, relecture de la 4.3 PR 3 et PR 4 ; correctif des identifiants d'alarme et D4 fusionnés, #176) ; la fiche d'entrée reste vide tant qu'il reste trois lignes ouvertes ou plus ; constats du 22 novembre 2026 : E9 cochable, E5 et E7 pas encore (`docs/ETAT_DU_PROJET.md`) | Opus 5.5 · Max (Fable 5.1 · Très élevé avant D-055) — vraies fermes, vraies données, isolation à prouver en conditions réelles |
| 4.8 | Site définitif et politique de confidentialité (adresse gratuite, page publique, confidentialité, route de retour OAuth ; débloque le formulaire d'OTF) | ✅ contrat validé le 15 novembre 2026 (D-142, `docs/tranche-4-contract.md`) ; **codée le 17 novembre 2026** avant la fin de la fusion des moteurs, sur le « vas-y » exprès du porteur (D-153, F317 à F324, section 9 bis du contrat) : site public dans un Worker à part, accueil, confidentialité, conditions, adresse de retour `/api/otf/oauth/retour` ; **en ligne le 17 novembre 2026 à 21 h 59** (#86, déploiement vérifié job par job) ; adresse de contact posée par le porteur le 18 novembre 2026 ; premières remarques F345 à F347 corrigées le jour même ; rubrique « Prix » dans les conditions (F348 : gratuit pendant le pilote, puis participation possible aux frais) ; **textes validés par le porteur le 18 novembre 2026 à 20 h 04** ; **formulaire d'OTF envoyé par lui le 18 novembre 2026 à 20 h 13**, demande « En attente » chez OTF ; **close** ; **#90 en ligne le 18 novembre 2026 à 21 h 38** (déploiement vérifié job par job) ; **22 novembre 2026 : la confidentialité dit « Il n'a pas été relu par un juriste. » au lieu de promettre une relecture** (D-300, suite de D-299), en Opus 5.5 · Élevé | contrat : Sonnet 5.5 · Moyen ; code : Opus 5.5 · Élevé (proposé), employé le 17 novembre 2026 et le 22 novembre 2026 |
| 4.7 | Identité OTF ou multi-structure (la partie hébergement est réalisée par Q0) | ⬜ **sans contrat propre** : la partie identité est absorbée par 4.1 à 4.3 (contrat de la Tranche 4, section 4 et F350), la ligne se ferme avec la PR qui clôt la 4.3 (D-221) | Opus 5.5 · Max (Fable 5.1 · Très élevé avant D-055) — identité, même exigence que 4.2 et 4.3 |

### 4.0 — Démo guidée avec saisons (🔶 contrat validé le 8 novembre 2026, code après la 3.9)

Contrat : `docs/demo-guided-contract.md` (écrit le 7 novembre 2026, sans
code, **validé par le porteur le 8**, D-096). Une **ferme de démonstration**
que l'on peut ouvrir et manipuler, avec une **visite guidée**, pour montrer
le module à d'autres fermes et à Nicolas (Tlaloc) et à Vincent (le
développeur d'Ouvre ta ferme), sans OTF, sans jeton, sans rien risquer. Elle
passe avant l'identité (4.1 à 4.3) et avant la connexion d'une ferme à OTF
(4.4).

Découpage, une PR par point, chacune après le déploiement vérifié de la
précédente, registres dans la PR :

| PR | Contenu | Preuve de fin |
| --- | --- | --- |
| D1 | Garde-fous du mode démo : `DEMO_MODE`, refus de démarrer dans les deux sens, bannière, push et saisie de jeton absents, réseau sortant bloqué | tests des couches 2 et 3 ; contrôles complets |
| D2 | Trois fermes fictives (A maraîchage diversifié, B petite exploitation, C vannes et alertes) et une ferme vierge, quatre moments de saison par profil, date simulée | tests des couches 4 et 5 ; un test par moment |
| D3 | Visite guidée : moteur de bulles et sept visites | parcours navigateur aux deux largeurs ; accessibilité |
| D4 | Remise à zéro, déploiement séparé (Worker et D1 de démonstration, tâche de nuit, job après la production) | déploiement vérifié job par job ; remise à zéro essayée pour de vrai |

Choix tranchés (C1 à C12 du contrat) : déploiement séparé du même code,
accès sur invitation par courriel, données figées avec une date simulée par
scénario, espace propre par invité, aucune nouvelle valeur agronomique,
français seulement, aucune mesure d'audience, aucun appel OTF.
Invités pour l'instant : Nicolas et Vincent, aucune autre ferme avant
leurs retours.

**Ce qui attend le porteur.** Le « vas-y » du code, après la 3.9 (écran
d'arbitrage, lots 3 à 7, recette finale et tag compris). **D4 : un accord
exprès à part**, car elle crée un Worker, une base D1, l'adresse et le
contrôle d'accès sur le compte Cloudflare ; le coût du contrôle d'accès
(Cloudflare Access) reste à confirmer dans le tableau de bord, avec une
alerte de facturation, et un relevé du coût est prévu un mois après la mise
en ligne. À relire au lancement dans le dépôt à jour : le réglage de la
ligne 25, les noms exacts des variables (`OTF_DATA_SOURCE`,
`WEATHER_DATA_SOURCE`, `LOCAL_DEMO_USER`) et l'horloge injectable ; la
visite se code après la mise en ligne de la deuxième passe « à la manière
d'OTF » et de l'audit ergonomique.

**D1 codée le 13 novembre 2026** (D-103, précisions F153 à F157 du
contrat), la nuit, sur le mandat du porteur, sur la branche
`feat/demo-d1-garde-fous` : `DEMO_MODE`, le refus de démarrer dans les deux
sens contrôlé par `instrumentation.ts`, le réseau sortant fermé sauf le
domaine Access, les sources de démonstration forcées, aucune notification,
la bannière permanente. Sa PR s'ouvre après le tag `v0.2.0` de la 3.9 :
la recette finale porte sur la version sans D1. Ensuite D2, puis D3.

**D2 codée le 13 novembre 2026** (D-104, précisions F158 à F171), sur la
branche `feat/demo-d2-fermes-fictives`, posée sur celle de D1 : trois fermes
fictives et une ferme vierge aux noms inventés, quatre moments datés de la
saison 2026, un espace par invité, par ferme et par moment, la ferme et le
moment choisis dans la bannière, la date simulée posée requête par requête
par le point d'entrée de la démonstration (`demo-worker.ts`), la production
gardant le sien ; à sa première ouverture, chaque ferme a déjà son
matériel, son eau, ses objectifs adoptés, son plan du matin et sa saison
passée, et chaque moment montre ce qu'il annonce (un test par moment). Les deux
questions agronomiques (les espèces, le sol) tranchées par le porteur le
13 novembre 2026 sur la recommandation. Sa PR s'ouvre
après celle de D1. Ensuite D3, la visite guidée.

**D3 codée le 13 novembre 2026** (D-105, précisions F172 à F184), sur la
branche `feat/demo-d3-visite-guidee`, posée sur celle de D2 : le bouton
« Visites guidées » de la bannière, sept visites offertes selon les pages
de la ferme, des bulles accrochées par `data-tour` (près de l'élément à
l'ordinateur, en feuille basse au téléphone), l'étape sautée quand son
élément manque, la visite qui ne fait rien à la place du visiteur et passe
d'une page à l'autre sur son clic, l'étape rangée dans le navigateur ;
sept parcours de démonstration aux deux largeurs (`pnpm e2e:demo`), sur
une configuration locale qui ne touche plus `wrangler.jsonc`. Les textes
pourront suivre l'audit ergonomique final. Sa PR s'ouvre après celle de
D2. Ensuite D4 (remise à zéro et déploiement séparé), sur accord exprès du
porteur.

**D4 codée le 13 novembre 2026 au soir** (D-106, précisions F185 à F193),
sur la branche `feat/demo-d4-remise-a-zero`, posée sur celle de D3, sur le
« vas-y » exprès du porteur : « Remettre à zéro » dans la bannière après
confirmation, la remise à zéro de nuit des espaces inactifs depuis plus de
24 heures (l'espace mis de côté, jamais effacé), le Worker et la base D1
de démonstration (`wrangler.demo.jsonc`), compilés et vérifiés à chaque PR
et déployés après la production. La base est créée sur le compte du
porteur, le coût d'Access relu (0 $). **En ligne le 13 novembre 2026 à
23 h 28** (#37, `4942d8f`) : le Worker et la base de démonstration créés
par la CI. L'application Access de la démonstration est créée le
14 novembre 2026 dans le navigateur du porteur, son AUD posé dans
`wrangler.demo.jsonc` ; restent les invitations de Nicolas et de Vincent,
puis la recette réelle de la remise à zéro.

### 4.1 et 4.2 — Identité de la ferme et isolation (🟡 commencées le 17 novembre 2026)

Règles : `docs/tranche-4-contract.md`, section 5 bis (F325 à F336),
écrites avant le code le 17 novembre 2026 au soir, en Opus 5.5 · Max, sur
le choix du porteur (D-155). Un seul chantier : remplir l'identifiant de
ferme sans changer les requêtes rendrait les données de la ferme
introuvables. Un espace, c'est une personne et une ferme ; la
démonstration et les espaces d'avant la 4.1 n'ont pas de ferme.

Découpage, une PR après le déploiement vérifié de la précédente,
registres dans la PR :

| PR | Contenu | Preuve de fin |
| --- | --- | --- |
| 1 | La clé d'espace (la personne et la ferme) dans chaque requête qui retrouve un espace ou vérifie qu'un objet désigné par le navigateur lui appartient, sans rien changer de visible | les tests de la base rejoués à deux fermes pour une même personne et à deux personnes pour une même ferme ; un garde-fou contre toute requête par la seule personne ; la liste écrite des requêtes sans filtre d'espace, jointe à la PR |
| 2 | L'identité lue chez OTF (`GET /me`), la ferme du déploiement gardée (migration additive), le rattachement automatique de l'espace d'avant la 4.1, la garde quand la clé mène à une autre ferme | tests du rattachement sur une base qui a ses données, et de la garde ; **fusion sur le « vas-y » exprès du porteur** (elle écrit dans l'espace de sa ferme réelle) |
| 3 | Le régulateur des appels par ferme : 4 par seconde et 30 par minute, une attente de 5 secondes au plus | tests du régulateur |

**PR 1 codée le 17 novembre 2026** (D-155), branche
`chore/cle-espace-ferme` : la clé d'espace (`lib/domain/farm-space.ts`) et
le filtre unique (`db/workspace-scope.ts`) dans toutes les requêtes de la
base ; les recherches d'espace dédoublées en une seule ; les traitements du
matin parcourent tous les espaces, avec ou sans ferme, chacun sous sa clé.
Aucune migration ; les espaces actuels restent sans ferme jusqu'à la PR 2.
`pnpm test` rejoue les tests de la base deux fois de plus (`pnpm
test:isolation`), et une mutation des filtres les fait échouer. Sa première
CI a fait tomber P12 dans la dernière heure du jour, sans rapport avec le
code : P12 lit désormais la seule colonne du jour de l'arrosage validé.
**En ligne le 18 novembre 2026 à 0 h 35** : #87 fusionnée à 0 h 19,
run 44198385411 vérifié job par job.

**PR 2 codée le 17 novembre 2026** (D-156, F337 à F344, section 5 ter du
contrat), branche `feat/identite-ferme-otf` : `GET /me` lu d'abord à chaque
lecture, qui s'arrête si la clé mène à une autre ferme ou à aucune
(`lib/domain/otf/farm-identity.ts`) ; la ferme du déploiement gardée
(`otf_deployment_farm`, migration additive 0031) ; à chaque connexion,
l'espace d'avant la 4.1 reçoit la ferme d'où viennent ses données, par une
seule écriture conditionnelle, et la clé rendue est celle de la ferme
(`lib/services/farm-identity-service.ts`) ; un espace d'une autre ferme, ou
sans ferme hors démonstration, ne lit plus OTF ; sans ferme connue, aucune
page ne s'affiche. Avec les données fictives (parcours, développement), la
ferme est `farm-demo`. 21 tests du rattachement et de la garde sur une base
migrée ; quatre fautes volontaires, chacune détectée. Fusionnée sur le
« vas-y » exprès du porteur (10 h 22) : **en ligne le 18 novembre 2026 à
10 h 41**, #88 fusionnée à 10 h 23, run 44275442691 vérifié job par job.
Recette du porteur faite le 18 novembre 2026 à 20 h 06 : une ouverture du
module, où rien ne devait changer à l'écran (« Le module s'affiche
normalement. »).

**PR 3 codée le 18 novembre 2026** (D-157, F334), branche
`feat/regulateur-par-ferme` : un régulateur par ferme, partagé par tous les
clients de cette ferme (`lib/adapters/otf/read-client.ts`) ; 4 appels par
seconde et 30 par minute, la minute glissante comptée avec une seconde de
marge ; quand elle est pleine, une attente de 5 secondes au plus, sinon
l'appel n'est pas envoyé et la lecture s'arrête comme sur un `429` ; avant
la 4.3, la clé du déploiement a un seul régulateur. Calcul pur
(`lib/domain/otf/call-pace.ts`) ; 11 tests du régulateur, dont un appelant
qui insiste ; six fautes volontaires, chacune détectée. **En ligne le
18 novembre 2026 à 11 h 25** : #89 fusionnée à 11 h 05, run 44282058341
vérifié job par job.

**Revue de l'isolation par un second fil faite le 18 novembre 2026**, sans
PR (constats dans
`/mnt/project-files/tranche-4/revue-isolation-fermes-2026-11-18.md`) : un
appareil partagé reçoit les notifications de deux espaces (constat A), à
corriger avant la 4.6 par un chantier de code à part ; le reste est repris
au contrat de la 4.3 (D-158), dont la règle d'Access : jusqu'au pilote,
elle n'admet que des personnes de la ferme du porteur.

**Correctif du constat A codé le 18 novembre 2026 au soir** (D-159,
F371 à F378, section 5 quater du contrat), en Opus 5.5 · Max, branche
`fix/notifications-un-appareil-une-personne` : un appareil, une personne.
Le service de notification garde une fiche par appareil (sa personne, par
une empreinte, et ses espaces) et la vérifie avant chaque envoi ; seul
« Activer » change la personne d'un appareil, qui quitte alors tous les
espaces de la précédente ; l'ouverture d'une page ne fait que renouveler ;
les nouvelles tentatives sont nommées par l'espace (D1) ; le vrai code du
service tourne dans les tests sur une mémoire qui imite Cloudflare (C3).
**En ligne le 18 novembre 2026 à 22 h 52** : #92 fusionnée à 22 h 37,
run 44403395921 vérifié job par job.

**Preuves C1 et C2 de la revue écrites la nuit du 18 au 19 novembre
2026** (D-160, F379 et F380, section 5 quinquies du contrat), en
Opus 5.5 · Max, branche `test/preuves-isolation-c1-c2`, des tests seuls :
un troisième passage d'isolation, « rattachement », rejoue les tests de
persistance avec l'espace sans ferme d'une personne et son espace de
ferme (C2) ; un contrôle de cohérence des espaces, à la fin de chaque
test qui écrit dans la base de test, refuse toute ligne qui désigne une
ligne d'un autre espace et s'arrête sur toute table ou colonne nouvelle
non rangée ; sept tests « Bob désigne l'objet d'Alice » de plus (C1).
Sept sabotages, chacun détecté. **En ligne le 19 novembre 2026 à
0 h 49** : #93 fusionnée à 0 h 31, run 44421479761 vérifié job par
job.

### 4.3 — Relier chaque ferme à Ouvre ta ferme (🟡 contrat écrit le 18 novembre 2026, PR 1 et PR 5 en ligne, PR 2 codée le 19 novembre 2026)

Règles : `docs/tranche-4-contract.md`, section 6.3 (F349 à F370, D-158 ;
#91, fusionnée le 18 novembre 2026 à 22 h 03, en ligne à 22 h 21),
écrites avant le code le 18 novembre 2026 au soir, en Opus 5.5 · Max, sans
accès d'OTF. Elles précisent T4-09 à T4-17 et tranchent ce que la 4.1 et
la 4.2 avaient laissé : le régulateur partagé entre les instances du
serveur, le budget quotidien, les jetons de chaque ferme et la lecture qui
ne peut pas finir dans la minute. La ligne de septembre (« SSO, lien dans
le menu Production ») est alignée sur le contrat validé : OTF ne documente
aucune connexion des personnes, la connexion reste Access, et un lien dans
le menu d'OTF ne peut être posé que par OTF (F350). Elles reprennent aussi ce
que la revue de l'isolation du 18 novembre 2026 confie à la 4.3 : une
personne sans raccordement n'obtient plus la ferme du déploiement, et,
jusqu'au pilote, la règle d'Access n'admet que des personnes de la ferme
du porteur (constat B) ; les notifications d'un appareil suivent la
personne (question du constat A) ; les points D2 à D5.

Découpage, sur le « vas-y » de sous-tranche du porteur, une PR après le
déploiement vérifié de la précédente, registres dans la PR :

| PR | Contenu | Preuve de fin |
| --- | --- | --- |
| 1 | Le compteur partagé : le rythme de chaque ferme compté dans la base pour toutes les instances, une lecture complète à la fois, qui ne part que si elle peut finir, le compte du jour (mesure d'abord), le `429` du jour, le frein des échecs d'authentification ; il sert dès sa mise en ligne la clé du déploiement (migration additive) | deux instances simulées jamais au-delà de 4 départs par seconde ni de 30 par minute ; deux lectures simultanées n'en font qu'une ; une lecture qui ne peut pas finir n'envoie rien |
| 2 | Le coffre : jetons chiffrés liés à leur ferme, clé maîtresse posée par le porteur, rotation (migration additive), endormi | un chiffré déplacé sur une autre ferme ne se déchiffre pas ; la rotation déchiffre l'ancien et rechiffre ; aucun jeton dans une réponse, une erreur ou un journal ; page de confidentialité mise à jour et relue par le porteur (F367) |
| 3 | « Autoriser le module », le retour, le renouvellement sans course, la révocation, « Déconnecter la ferme » et le bloc « Ouvre ta ferme » de « Réglages », endormis sans `OTF_OAUTH_CLIENT_ID` | deux renouvellements simultanés n'en font qu'un ; refus et retrait gérés sans boucle ; parcours aux deux largeurs |
| 4 | La lecture par le raccordement de chaque espace, et le calcul du matin ferme par ferme ; une personne sans raccordement n'obtient plus la ferme du déploiement | tests à deux fermes et à deux personnes : jamais le jeton de l'une pour l'autre ; une personne inconnue n'ouvre aucune ferme ; une ligne d'espace illisible n'arrête pas le calcul du matin des autres fermes |
| 5 | Les tests de contrat des routes (T4-15), indépendante, qui peut passer plus tôt ; `GET /me` à plusieurs structures refusé partout | une réponse de forme changée n'est jamais rangée ; le journal nomme la route et le champ |

**PR 1 sur 5, le compteur partagé, codée la nuit du 18 au 19 novembre
2026** (D-161, F381 à F390, section 6.3 bis du contrat), en Opus 5.5 · Max,
sous le mandat de nuit du porteur, sans accès d'OTF, branche
`feat/compteur-partage-otf` : chaque appel à OTF prend sa place dans la
base, sous l'identifiant de sa ferme, par une seule écriture
conditionnelle (255 millisecondes après le dernier départ, 30 places en
61 secondes, aucune pause en cours) ; une lecture complète prend un bail
et réserve ses places avant son premier appel, et ne part que si elles
tiennent ; une seconde lecture de la même ferme prend ce que la première a
rangé ; le calcul du matin attend qu'une minute ait la place ; un `429`
devient une pause pour toutes les instances (le jour jusqu'à minuit, le
blocage d'adresse pour tout le module) ; dix refus d'accès en quinze
minutes arrêtent tout appel quinze minutes ; le compte du jour commence
(migration additive 0032). Les trois preuves de la ligne 1 du tableau sont
des tests (deux instances simulées, deux lectures simultanées, une lecture
qui ne peut pas finir). **En ligne le 19 novembre 2026 à 1 h 33** :
#94 fusionnée à 1 h 13, run 44427211802 vérifié job par job.

**PR 5, les tests de contrat des routes, codée la même nuit, avant la
PR 2** (D-162, F391 à F396, section 6.3 ter du contrat), comme F370 le
permet : la PR du coffre change la politique de confidentialité et attend
la relecture du porteur (F367 ; le tableau ci-dessus place désormais cette
relecture dans la ligne 2, comme le contrat). Chaque route lue est
vérifiée dès sa réponse, avant l'appel suivant : ce que la traduction lit
sur chaque élément, et les champs lus avec une valeur par défaut,
constatés sur la ferme, qui manqueraient à tous les éléments (une planche
sans largeur, une tâche sans semaine) ; un écart arrête la lecture sans
rien ranger, le journal nomme la route et le champ, jamais une valeur, et
la page dit « Ouvre ta ferme a changé la forme de ses données : la
dernière lecture réussie est affichée. » ; `GET /me` à plusieurs
structures est refusé partout, la traduction comprise (point D2). Les deux
preuves de la ligne 5 du tableau sont des tests, sur des réponses types
calquées sur celles de la ferme ; les vraies réponses leur seront
comparées à l'essai de bout en bout. **En ligne le 19 novembre 2026 à
2 h 10** : #95 fusionnée à 1 h 52, run 44432480748 vérifié job par job.

**PR 2, le coffre des jetons, codée la même nuit** (D-163, F397 à F403,
section 6.3 quater du contrat), sans accès d'OTF, branche
`feat/coffre-jetons-otf` : chaque jeton d'OTF est chiffré avant d'entrer
dans la base (AES-256-GCM, un vecteur aléatoire par chiffrement), lié à
sa ferme et à son rôle ; la clé maîtresse, 32 octets aléatoires, est un
secret que le porteur pose lui-même, et chaque chiffré porte l'empreinte
de la clé qui l'a fait ; la rotation rechiffre à l'usage puis au calcul du
matin, dont le journal dit quand l'ancienne clé peut partir ; la table du
raccordement (migration additive 0033), seule ligne où les jetons entrent
dans la base, lue par la personne et la ferme ensemble ; endormi sans
clé, et refusé par la démonstration. Les trois preuves de la ligne 2 du
tableau sont des tests ; la politique de confidentialité dit, datée du
19 novembre 2026, que le module garde la clé d'accès d'OTF chiffrée et
l'efface à la déconnexion ou au retrait de l'accès, et ce que le
responsable peut techniquement lire (point D6). PR ouverte : **sa fusion
attend la relecture de ces lignes par le porteur** (F367). La table de la
demande d'autorisation et le bail du renouvellement viennent avec la
PR 3, par une migration additive (F402).

Ensuite, hors code : la validation d'OTF (formulaire envoyé par le porteur
le 18 novembre 2026 à 20 h 13), puis ses secrets posés par lui ; l'essai
de bout en bout sur « Ferme v2 » n° 4394 ; sa ferme réelle reliée sur son
« vas-y » ; le secret de la clé du
déploiement retiré par lui, puis une PR qui en retire le chemin ; la part
du quota quotidien fixée par lui après quatorze jours de compte. La 4.7 se
ferme avec la 4.3. La voie de secours par clé collée attend que le reste
du pilote soit prêt, et seulement si OTF n'a toujours pas validé (choix du
porteur le 18 novembre 2026 à 20 h 50, F369).

**Revue de l'isolation de la 4.3 à la 4.5, le 22 novembre 2026** (condition
E8 du pilote, rapport
`/mnt/project-files/tranche-4/revue-isolation-fermes-2026-11-22.md`) : les
points du 18 novembre confiés à la 4.3 sont D2, fermé par la PR 5 (#95),
D5, fermé par la PR 1 (#94), D3, toujours ouvert, à faire dans la PR 4
(F364 : une ligne d'espace illisible écartée et journalisée au lieu
d'arrêter le matin de toutes les fermes), et D4, dont le test promis par
F366 manquait : il est venu avec le correctif des identifiants d'alarme
du message du matin et du rappel du soir (#176, D-293). La
PR 3 et la PR 4 n'existant pas, la revue est partielle : elles seront
relues à part, avec le frein des refus d'accès (F358, F359).

### 4.7 — Hébergement et identité

Ajoutée le 18 septembre 2026. Aujourd'hui l'application dépend d'OpenAI Sites
pour trois briques : la connexion par compte ChatGPT transmise par en-têtes,
la base D1 fournie et branchée par la plateforme, et la procédure de
publication. Pour proposer le module à d'autres structures, la connexion par
compte ChatGPT ne conviendra probablement plus. Cette sous-tranche conçoit,
avec 4.2 et 4.3, l'identité cible, OTF ou un contrôle d'accès transmettant
l'identité par en-têtes, l'hébergement cible, piste Cloudflare avec OpenNext,
la migration des espaces de travail existants et la chaîne de publication.
Elle n'est pas motivée par le risque Vinext, décision 6, mais par la
généralisation. L'authentification tenant dans un seul fichier et la
persistance étant isolée, le métier n'est pas concerné.

## 6 bis. Extension — Connexions matériel (🔶 demandée le 7 novembre 2026, recherche en cours)

Demandée par le porteur le 7 novembre 2026 (D-063) : le module doit pouvoir se
connecter à du matériel de la ferme. **Mise à jour du 7 novembre 2026 (D-066) : les trois
fonctions sont confiées à Tlaloc par l'accord de partage des rôles (section 6
quater) ; recherches et contrat conservés, rien n'est supprimé.** Trois
fonctions, chacune sa sous-tranche, **à cadrer** : aucun réglage, aucune méthode ni aucun matériel
n'est décidé.

| N° | Fonction | État | Modèle · effort |
| --- | --- | --- | --- |
| C1 | Connexion à une **station météo locale** (pluie, température, vent, humidité mesurés sur place) | 🔶 recherche documentaire en cours | recherche : Sonnet 5.5 · Moyen ; code : à fixer au contrat |
| C2 | Connexion à des **tensiomètres** (tension de l'eau dans le sol, mesurée) | 🔶 recherche documentaire en cours | recherche : Sonnet 5.5 · Moyen ; code : à fixer au contrat |
| C3 | **Pilotage d'électrovannes** (ouvrir et fermer des vannes depuis le module) | ⬜ recherche faite ; **contrat écrit le 7 novembre 2026** (`docs/valve-control-contract.md`, D-064), quatre questions tranchées sur la recommandation ; rien de codé, rien acheté | contrat : Sonnet 5.5 · Moyen ; code (découpage en six lots, section 12 du contrat) : Opus 5.5 · Élevé proposé, **à valider par le porteur** (l'action touche la ferme réelle) |

**Méthode.** Un fil de recherche documentaire par fonction, sans code : ce qui
existe sur le marché, comment le matériel se raccorde (protocoles, passerelles,
interfaces ouvertes), ce qu'il en coûte, ce qui est fiable sur une ferme
maraîchère, puis une méthode de travail proposée au porteur. Chaque recherche
rend un document dans le projet ; le contrat de la sous-tranche s'écrit
ensuite, sur validation du porteur. La recherche ne choisit rien à sa place.

**Points déjà posés, sans être des décisions de conception.**

- Les valeurs mesurées entreront comme **mesurées**, jamais confondues avec le
  prévu ni l'estimé (règle métier invariante) ; une donnée absente reste
  inconnue, jamais zéro (D-003).
- La pluie du pluviomètre saisie à la main prime sur toute autre source
  (règle invariante) : la place d'une station automatique à côté d'elle est à
  trancher au contrat de C1.
- La réserve du sol reste une information (D-041, D-047) : la place d'une
  mesure de tensiomètre à côté de la jauge estimée est à trancher au contrat
  de C2, sans en faire un terme du besoin sans décision nouvelle.
- Le pilotage (C3) est un changement de nature : le module aujourd'hui
  recommande et enregistre, il n'agit pas. Aucun pilotage n'était prévu
  jusqu'ici (programmateurs, noté pour plus tard le 6 novembre 2026). C3 ne
  s'exécute jamais sur la ferme réelle avant un contrat validé, une recette
  exprès sur son « vas-y » et des garde-fous écrits (arrêt, durée maximale,
  perte de liaison) ; la recherche ne l'exécute pas.
- Les clés, jetons et identifiants de matériel sont saisis par le porteur,
  jamais par l'assistant ni versionnés (AGENTS.md, « Sécurité »).

Preuve de fin d'une sous-tranche : à écrire dans son contrat. Pour la
recherche : le document rendu, relu par le porteur.

## 6 ter. Idées — Banc commun avec Tlaloc et idées sans engagement (🔶 décidé le 7 novembre 2026, recherche seule ; archivage des prévisions codé le 22 novembre 2026)

### Banc commun de saisons rejouées avec Tlaloc

Décision du porteur du 7 novembre 2026 (D-065) : le banc commun proposé par le
développeur de Tlaloc s'inscrit **après la 3.9, en recherche**. Un contrat est
écrit d'abord ; **aucun code sans l'accord du porteur**. Le détail de la
proposition est dans
`/mnt/project-files/tlaloc-comparaison/proposition-banc-commun-indicateurs.md`.

- **Principe.** Rejouer les mêmes saisons, jour par jour, avec les mêmes
  données d'entrée, dans les deux moteurs, et comparer des indicateurs définis
  de la même façon. Le but est de voir où les moteurs divergent et pourquoi,
  pas de désigner un gagnant.
- **Choix déjà arrêtés** (réponse du développeur de Tlaloc et options
  recommandées, 7 novembre 2026) : pluie utile écrite dans le fichier ; jeu de
  saisons fourni par Tlaloc (JSON pour la structure, CSV par saison pour la
  météo) ; deux passes, prévisions parfaites puis prévisions réelles
  archivées ; réserve facile commune en mm avec un seuil commun à 50 % ; débit
  sans limite en première passe ; stabilité mesurée par l'écart en mm entre
  deux plans successifs ; deux indicateurs ajoutés (charge pour le maraîcher,
  eau non placée).
- **Asymétrie à dire avec les résultats.** Notre moteur part d'un objectif
  hebdomadaire en mm, pas de la jauge du sol (la réserve reste une
  information, D-041, D-047). Il faudra décider d'où vient l'objectif de
  chaque semaine ; le plus naturel est d'adopter chaque lundi l'ETM proposée
  (D-045). « Jours sous le seuil » mesurerait alors en partie ce choix.
- **Ce qui n'est pas décidé.** Le contrat du rejeu, son réglage de code, son
  calendrier. Le développeur de Tlaloc doit d'abord remettre son banc aux
  règles actuelles de son logiciel ; aucune urgence des deux côtés.
- **Reste hors de l'ordre d'exécution** tant que le contrat n'est pas validé
  (ligne 24 ter).

### Idées rangées sans engagement

Quatre idées notées le 7 novembre 2026, **sans décision, sans contrat, sans
code, sans date**. Elles ne passent dans l'ordre d'exécution que sur un
« vas-y » du porteur.

| Idée | Ce que ce serait | Lien |
| --- | --- | --- |
| Archivage des prévisions J+1 | Garder chaque jour la prévision faite la veille, pour pouvoir plus tard comparer prévu et réalisé, et nourrir la seconde passe du banc commun. **Codé le 22 novembre 2026** (D-297, ci-dessous) | banc commun ; alertes météo (5 bis, 5 quinquies) |
| Formule du tensiomètre pour C2 | Définir comment une tension mesurée (kPa) se lit à côté de la jauge de réserve estimée, sans en faire un terme du besoin | C2, section 6 bis ; D-041, D-047 |
| Heures de silence des notifications | Une plage de la nuit où le téléphone ne reçoit pas les alertes non urgentes. **Contrat écrit le 24 novembre 2026** (D-320, section 6 undecies) ; la règle et le réglage (D-321), puis les envoyeurs (D-324), codés le 24 novembre 2026 ; l'écran (D-326) codé le 25 novembre 2026 | notifications (#260) ; 5 quinquies |
| ET0 horaire | Une évapotranspiration calculée à l'heure et non plus au jour | D-010 (l'ET0 reste une information) ; 5 quater |

Preuve de fin : pour le banc commun, un contrat relu par le porteur ; pour les
idées, aucune tant qu'elles n'entrent pas dans l'ordre d'exécution.

**Mise à jour du 7 novembre 2026 (D-066).** Le banc commun est absorbé par le
chantier de fusion des deux moteurs (section 6 quater) : il reste une manière
de comparer les moteurs, sans étape séparée.

**Mise à jour du 24 novembre 2026.** Le code du banc est lancé en Opus 5.5 ·
Élevé, le réglage confirmé par le porteur le 22 novembre 2026 à 10 h 46, avec
une relecture séparée du classement et du seuil de 50 %, après réception des
données du développeur de Tlaloc le 22 novembre 2026. PR 1 : PR n° 17 du
dépôt commun, fusionnée le 24 novembre 2026.

**Mise à jour du 28 novembre 2026 (D-361).** La PR 2, le rejeu et les
indicateurs, passe 1 (PR n° 18 du dépôt commun, approuvée par Nicolas,
fusionnée à 22 h 45 en `0ee7e24`), est en ligne sur le dépôt commun : trois
saisons (2009 sèche, 2013 humide, 2019 moyenne), les prévisions parfaites ;
chaque côté (règles d'OTF, règles de Tlaloc) est jugé deux fois par le moteur
commun. Les PR n° 20 à 23 (heures réelles des arrosages, eau sans créneau par
planche, passe 2 omise et dite) sont fusionnées le 29 novembre ; restent la
lecture agronomique et la réponse de Nicolas sur les compléments d'été de
Tlaloc.

**Mise à jour du 17 novembre 2026 (D-154).** Le banc est allégé : deux ou
trois saisons rejouées au lieu de toutes, **sous réserve de l'accord de
Nicolas**, et il passe après la Tranche 4 s'il traîne.

**Mise à jour du 22 novembre 2026 (D-297) : l'archivage des prévisions
codé.** Sur le « vas-y pour tout » du porteur du 22 novembre 2026 à
10 h 53, l'idée entre dans l'ordre d'exécution (section 2, étape 27).
Contrat `docs/forecast-archive-contract.md` (écrit le même jour sans code,
Sonnet 5.5 · Moyen ; code en Opus 5.5 · Élevé, le réglage qu'il fixe) :

- une table neuve, `irrigation_weather_forecast_archive` (migration 0046,
  additive, aucune table recréée, aucun export de la base demandé avant la
  fusion) : par exploitation, lieu, jour d'émission (jour civil de Paris) et
  jour visé, la pluie, l'ET0, les températures et l'énergie solaire prévues,
  la source et l'heure de lecture ;
- la première lecture réussie du jour (tâche de 6 h 15, sinon
  actualisation à l'écran) écrit J+1 à J+7 ; rien ne s'écrase jamais
  (F748) ; une valeur absente reste nulle ; aucun appel externe de plus ;
- 24 mois glissants, purgés par la tâche « Purges de conservation » du
  matin ; effacée avec la ferme ; inscrite aux plans d'effacement et de
  conservation, à l'inventaire du journal des modifications ;
- aucun écran, aucun calcul changé (D-010, D-041, D-047 intacts) ; une
  lecture de domaine (`listForecastArchive`) pour les chantiers futurs ;
- un échec d'écriture ne fait jamais échouer la lecture météo ; il est
  journalisé par le service, le statut et la date seulement ;
- quota de D1 relu le 22 novembre 2026 (F754) : de l'ordre de 0,2 % des
  lignes écrites incluses pour 100 fermes, **aucun coût**.

Preuve de fin : les dix tests du § 5 du contrat
(`tests/forecast-archive.test.ts`, `tests/db/forecast-archive.test.ts`,
`tests/weather-automatic-sync.test.ts`, `tests/db/retention-purge.test.ts`,
`tests/retention-plan.test.ts`), le test 10 sur base vide par tous les
tests ; sur copie de la base réelle, par le déploiement, qui applique la
migration aux bases réelle et de démonstration. La comparaison prévu et
réalisé reste un chantier à part, avec son contrat, si le porteur le
décide.

**Mise à jour du 26 novembre 2026.** Le porteur avance la comparaison prévu
et réalisé : contrat écrit le jour même, sans code (section 6 quindecies,
ligne 35, D-338).

## 6 quater. Chantier — Partage des rôles avec Tlaloc et fusion des deux moteurs (🔶 accord du 7 novembre 2026, rien de cadré)

Accord du porteur avec le développeur de Tlaloc, le 7 novembre 2026 (D-066) :
se répartir les rôles et mettre les ressources en commun, au lieu de développer
chacun la même chose de son côté.

1. **Le porteur termine la Tranche 3** (mode solo, jusqu'à la 3.9), pour que
   les deux logiciels soient à peu près au même stade.
2. **Tlaloc prend l'automatisation** : capteurs, électrovannes et ce qui s'y
   rattache. Les trois fonctions C1 (station météo), C2 (tensiomètres) et C3
   (électrovannes) de la section 6 bis sont **confiées à Tlaloc** ; elles ne
   sont pas supprimées : leurs recherches et le contrat C3
   (`docs/valve-control-contract.md`, D-064) restent au dépôt comme référence.
   Rien de ce qui est codé ou acheté n'est touché (rien ne l'est).
3. **Fusion des deux moteurs, avant la Tranche 4** (depuis le 17 novembre
   2026, D-154 : **en parallèle de la Tranche 4**, qui ne l'attend plus ;
   deux chantiers de code peuvent avancer ensemble, l'un dans le moteur
   commun, l'autre dans le module). Le porteur compare
   finement les deux moteurs et la manière dont fonctionnent les deux
   logiciels, pour une synthèse qui garde le meilleur des deux dans un logiciel
   commun. Le développeur de Tlaloc lui confierait son code source, à faire
   « mouliner » avec le nôtre pour voir comment regrouper. Ce chantier absorbe
   le banc commun (section 6 ter).
4. **Ergonomie.** Tlaloc garde la sienne, qu'on ne touche pas. Chez nous, à la
   connexion, l'utilisateur **coche les fonctionnalités dont il a besoin** et
   l'interface masque le reste, comme un filtre, pour ne pas surcharger ceux
   qui n'ont pas besoin de tout. C'est une **intention**, rattachée à la 3.8 ;
   **précisée par le porteur le jour même (D-067)** : plus de mode simple ou
   complet, un seul mode où chaque fonctionnalité se coche, affichée et prise
   en compte ; contrat écrit le 7 novembre 2026
   (`docs/feature-selection-contract.md`).

**Précisions du porteur, 7 novembre 2026.** La refonte ergonomique déjà livrée
(charte du module) est **conservée** ; le choix des fonctionnalités à la
connexion **s'ajoute dans la 3.8**. Le contrat C3 des électrovannes est
**gardé en archive, non codé, et transmis au développeur de Tlaloc comme
base** ; un dossier regroupant les recherches et contrats C1 à C3 est remis au
porteur pour cela (`/mnt/project-files/connexions-materiel/dossier-connexions-materiel-pour-tlaloc.md`).

**Ce qui n'est pas décidé.** Le périmètre exact et la méthode de la fusion,
l'accès au code de Tlaloc et les conditions de cet accès, qui possède et
héberge le logiciel commun, le calendrier, ce que devient le contrat C3 si la
fusion le reprend, et la forme précise du filtre de fonctionnalités. Chaque
point se tranche par le porteur, au contrat.

Preuve de fin : à écrire dans le contrat de la fusion, relu par le porteur.

**Mise à jour du 14 novembre 2026 (D-114).** Le contrat de fusion
(brouillon v0.1.1, relu par le porteur, onze décisions MC-16 à MC-26) découpe
le chantier en six étapes ; **l'étape 1 entre dans l'ordre d'exécution**
(ligne 24 sexies), après la vue satellite et avant l'audit ergonomique final.
Les étapes 2 et 3 (le moteur, puis le branchement de la jauge d'OTF) restent
hors ordre : elles viendront, en Opus 5.5 · Max, quand la place de code sera
libre, par une PR de registres à ce moment (MC-26).

### Étape 1 — Le script des cas de test du moteur commun (🔶 inscrit le 14 novembre 2026, script écrit et lancé le soir même)

Objet : savoir si les valeurs calculées à la main pour les dix cas OTF du
dépôt commun (`lechampdelaurore-boop/moteur-hydrique-commun-public`, cas O01 à
O10) sont justes, en les faisant calculer par **le vrai code OTF**
(`lib/domain/soil-reserve/` et voisins), avant d'écrire le moteur commun.

À faire, dans cet ordre :

1. Écrire d'abord le court contrat du script (règles AGENTS.md : contrat
   avant le code, test rouge d'abord).
2. Écrire le script de mesure, hors du module : il lit les cas, appelle le
   code OTF actuel, compare à la tolérance de 0,01 mm, liste chaque écart.
3. Y ajouter les cas limites du contrat de fusion (§ 5) : jour inconnu puis
   remplissage, observation à midi, changement de capacité (conservation
   `pourcent`), arrosage `proposed`, abri sans pluie, ET0 hors bornes,
   plancher atteint puis pluie.
4. Rendre le compte rendu des écarts : **une valeur fausse se corrige dans
   le contrat, jamais dans le code du module.**

Limites : aucun fichier du module ni aucun test existant n'est modifié ; le
script ne lit que des cas et ne touche ni la ferme réelle ni la base. La
correction des valeurs dans le dépôt commun et tout message à Nicolas
restent interdits sans nouvel accord du porteur (contrat de fusion § 9 bis).
Côté Tlaloc, les cas T01 à T12 sont l'affaire de Nicolas.

Réglage : Opus 5.5 · Élevé (code de test, un seul fichier de mesure ; Fable
interdit). Preuve de fin : le script lancé, ses sorties collées dans la PR,
la liste des cas conformes, des écarts et des cas non joués.

**Fait le 14 novembre 2026 au soir (D-116).** Le contrat du script
(`docs/shared-engine-cases-contract.md`) écrit d'abord, avec les attendus
des huit cas limites ; le test `tests/shared-engine-cases.test.ts` rouge
avant le script ; le script `scripts/shared-engine-cases.ts` lit une copie
figée des cas (`scripts/shared-engine/cas-otf.json`, commit `43c9de7` du
dépôt commun). Mesure sur `360a73e` : **17 cas conformes** (O01 à O06, O08
à O10, L1 à L7 et L3 bis ; la RU, la RAW, le manque Dr et Kr déduits des
sorties du code), **un écart**, O07 : au jour qui fait repartir une jauge
inconnue par un apport, le code compte un drainage de `apports − capacité`,
0,7 mm, là où le cas écrit « inconnu » — c'est le cas qui se trompe sur le
jeu OTF ; **deux valeurs non jouées**, la conservation « manque » d'O06,
variante de Tlaloc. O08 est conforme, mais son statut « cible » est périmé
(#30) et son budget écrit ne crée pas de pénurie. Reste au porteur :
autoriser ou non la correction du contrat commun (O07, O08) et le message à
Nicolas.

### Étapes 2 et 3 — Le moteur commun et le branchement de la jauge (✅ codées le 20 novembre 2026, l'étape 3 faite le 1er décembre 2026)

Réglage : Opus 5.5 · Max, sur le mot du porteur du 20 novembre 2026
(MC-26) ; deux dépôts, deux chantiers (D-154).

**Étape 2, le moteur**, dans le dépôt commun
(`lechampdelaurore-boop/moteur-hydrique-commun-public`) : la v0.1.0, le
cœur du bilan (PR n° 11), la v0.2.0, les options du jeu Tlaloc (PR n° 12),
ses types construits avec lui (PR n° 13), puis la v0.3.0, la pluie sans
heure du jeu Tlaloc (PR n° 14, choix 1 tranché par Nicolas, sans effet pour
OTF). **Approuvées par Nicolas et fusionnées le 20 novembre 2026** (21 h 19,
21 h 20, 21 h 47 et 21 h 48), branche principale verte après chaque fusion.

**Étape 3, l'adaptateur** (`docs/shared-engine-adapter-contract.md`,
D-270), en trois PR du module, une à la fois :

1. **PR 1** : le moteur figé dans le module (version, commit et empreinte de
   chaque fichier vérifiés par un test), l'adaptateur, l'interrupteur
   (`lib/domain/soil-reserve/gauge-switch.ts`) sur l'ancien calcul : rien ne
   change en ligne. Preuves : tous les tests rejoués une seconde fois sur le
   moteur sans en modifier un seul (`pnpm test:jauge-moteur-commun`, dans
   `pnpm test`), 20 000 planches tirées au hasard égales à 0,000001 mm près
   (`scripts/shared-engine-compare.ts`), les cas O01 à O10 et les cas
   limites sur les deux calculs, et la comparaison de chaque matin au
   journal, sans donnée de la ferme. **Codée le 20 novembre 2026**, recalée
   le soir même sur le moteur fusionné (v0.3.0, commit `a36ca0d` du dépôt
   commun), preuves rejouées ; **en ligne le 22 novembre 2026 à 3 h 39**
   (#158, fusionnée à 3 h 09, run 44974783445 vérifié job par job : les cinq
   jobs verts).
2. **PR 2** : l'interrupteur sur le moteur, après trois matins de suite sans
   écart sur la ferme réelle ; les deux données impossibles qui changent un
   chiffre (une RFU de 0 mm/m, une consommation négative sous un couvert)
   sont dites au porteur avec leurs deux valeurs. **Faite le 24 novembre
   2026** (D-301) : les matins des 22, 23 et 24 novembre 2026, lus au
   journal le 24, sans écart, sans échec ni planche laissée de côté
   (164 planches, de 5 084 à 6 068 jours par matin) ; le second passage des
   tests rejoue désormais l'ancien calcul (`pnpm test:jauge-ancien-calcul`).
   Les deux données impossibles dites au porteur le même jour.
3. **PR 3** : l'ancien calcul et la comparaison du matin retirés, après une
   semaine sur le moteur sans écart. **Faite le 1er décembre 2026**
   (D-363) : les matins du 25 novembre au 1er décembre 2026, lus au
   journal le 1er décembre, sans écart, sans échec ni planche laissée de
   côté (164 planches, de 5 084 à 6 068 jours par matin) ; l'interrupteur,
   l'ancien bilan à un
   compartiment, la comparaison du matin et le second passage des tests
   retirés ; la jauge rend les mêmes jours au bit près (20 000 planches
   tirées au hasard, la même empreinte avant et après).

Un écart trouvé en chemin arrête la suite : il est listé et présenté au
porteur avec les deux valeurs, jamais corrigé en silence. Restent au
chantier, hors de ces trois PR : le banc commun allégé (D-154) et les étapes
suivantes du contrat de fusion.

## 6 quinquies. Chantier — Les six lots de correction de l'audit ergonomique final (🔶 inscrits le 14 novembre 2026)

Inscrits d'après le rapport `audit-ergonomie-final-2026-11-14.md` (analyse
en Opus 5.5 · Élevé, sans code ni PR, sur `main` à `21e9cc3`), dans l'ordre
du rapport : **C** gestes sûrs (24 octies), **A** le matin (24 nonies),
**B** pénurie lisible (24 decies), **F** démonstration (24 undecies), **E**
mots et chiffres (24 duodecies), **D** pages allégées (24 terdecies).
Chaque lot : un contrat avant le code, une PR par point, comme pour les lots
1 à 3 du premier audit ; un seul chantier de code à la fois ; **Opus 5.5 ·
Élevé** pour chacun, parce qu'ils ne font qu'afficher (aucun calcul
nouveau) comme le style et le graphique des réserves.

**Les six choix de la section 7 du rapport, consignés sur l'option
recommandée** (D-117) : aucun n'est agronomique, et le porteur a donné
mandat de nuit le 14 novembre 2026 (« pousse du code en autonomie toute la
nuit si nécessaire »). Retenus à titre provisoire, puis **confirmés par
le porteur le 15 novembre 2026** (D-137 : « Je suis d'accord avec toutes
tes propositions. Toutes les recommandations. ») ; il peut y revenir.

1. les six lots, dans l'ordre C, A, B, F, E, D : oui ;
2. « Aujourd'hui » annonce les arrosages de demain à valider et le manque
   d'eau de la semaine (change le contrat validé le 8 novembre 2026) : oui ;
3. les réglages de chaque page rangés dans un pli « Réglages de cette
   page », fermé, en bas : oui ;
4. la démonstration complétée (objectif « ferme entière », alerte de gel
   posée, moments qui ont un sens) : oui ;
5. mode sombre : **non prévu pour l'instant** ;
6. séance de lecture dans le Chrome du porteur, sur la ferme réelle, en
   lecture seule : recommandée après le lot C ; elle touche la ferme
   réelle et son ordinateur : **accordée le 15 novembre 2026** (D-137),
   chaque séance ouverte avec lui.

Les lots A et D changent des pages déjà validées (choix 2 et 3) : leur
code attendait la confirmation du porteur, **donnée le 15 novembre 2026**
(D-137). Les lots C, B, F et E pouvaient partir sans elle.

**Causes à établir dans le code avant toute correction** (rapport,
section 8) : R2 (l'objectif d'une planche qui diffère d'une page à
l'autre), J4 (le bon premier geste quand la réserve de la parcelle manque)
et J10 (le bouton « i »). Si R2 ou J4 touchent un calcul ou un contrat
d'agronomie, le lot s'arrête et le porteur en est prévenu.

Aucune migration ; aucun code touché par cette inscription.

**Lot C, gestes sûrs (24 octies) : commencé le 14 novembre 2026 au soir**
(D-119), en Opus 5.5 · Élevé, sur le mandat d'autonomie de nuit du porteur.
Contrat court `docs/audit-ergonomie-final-lot-c-contract.md` (précisions
F236 à F242, parcours P35), trois PR, une à la fois. Causes établies dans le
code : « Retirer la mesure » et le « i » repeints par une règle de bloc plus
forte ; les boutons indisponibles rendus transparents (2,4 pour 1).
**PR 1, R6** : « Retirer la mesure » en contour rouge, écarté de 24 px ;
« Replier le jour » neutre, la validation du jour 24 px plus bas ;
« Valider » seul en grand, « Ajuster » et « Refuser » côte à côte (F236 à
F238 ; P35 et P10 étendu), **en ligne** (#53). **PR 2, A3** (D-120) : une
seule règle des boutons indisponibles, sans transparence, gris foncé sur
gris clair (5,5 pour 1) ; « Répartition validée » dite par une pastille ; la
mesure de contraste des parcours compte les boutons indisponibles et la
transparence entière (F239 à F241 ; P31c et P7 étendus), **en ligne**
(#54). **PR 3, J10** (D-121) : le « i » garde son dessin dans tout bloc,
ses règles nommées par leur parent passant au-dessus des règles de bloc
(F242 ; P35 étendu), **en ligne** (#55). Le lot est codé et en ligne en
entier ; reste sa recette sur la version déployée.

**Lot B, pénurie lisible (24 decies) : commencé le 15 novembre 2026, la
nuit** (D-122), en Opus 5.5 · Élevé, sur le mandat d'autonomie de nuit du
porteur. Contrat court `docs/audit-ergonomie-final-lot-b-contract.md`
(précisions F243 à F256 ; P32, P7, P12, P10 et P31 étendus), sept PR, une
à la fois, affichage seul. Hors du lot : le bouton « Répartir l'eau » sur
« Aujourd'hui » (R4), qui change le contrat de la page et va avec le lot A.
Causes établies dans le code : au planning, les notes du calcul affichées
d'office et aucune phrase de ce qu'il faut faire ; sur « Ressources », huit
tuiles avant l'écran de répartition, un bloc par niveau même vide, la
faisabilité en dernière section ; la frise qui écrit le nom de la culture
au début de sa bande, décalée au téléphone ; le compte rouge des planches
non servies qui prend celles sans objectif ; l'eau versée par le matériel
d'une voisine, absente de la ligne de la planche ; les parts du budget
comptées après l'eau validée sans le dire ; le jour au-delà de sa limite,
nommé dans les seules suggestions. **PR 1, R3** : une phrase d'action en
tête du résumé du planning, les notes du calcul dans « Le détail du
calcul », fermé ; sur « Ressources », quatre tuiles au plus, le reste dans
le même repli, aucun bloc de priorité sans besoin (F243 à F246 ; P32 et P7
étendus), **en ligne** (#56). **PR 2, R4** (D-123) : la phrase d'action se
termine par « Répartir l'eau » ou « Revoir la répartition », un lien de
44 px vers `#repartition` quand la partie « faisabilité » est cochée ; sur
« Ressources », la faisabilité en tête de page tant qu'une décision attend,
lue sur le plan enregistré (F247, F248 ; P32 étendu), **en ligne** (#57).
**Correctif à part** (D-129) : l'écran de répartition ne relit plus la
répartition qu'il vient de valider (P7 instable sur `main`), **en ligne**
(#58). **PR 3, R5** (D-124) : sur l'écran de répartition, « A01 · Tomate »
à côté du nom de chaque planche, à toutes les largeurs, « planche nue »
sans culture ; le Kc quitte la phrase de la semaine pour l'infobulle de la
cellule (F249, F250 ; P7 étendu), **en ligne** (#59). **PR 4, J7**
(D-125) : le compte rouge des planches non servies laisse de côté les
groupes sans manque, dits à part pour information et rangés en dernier ;
au téléphone, une ligne compacte par planche, le motif dessous (F251 à
F253 ; P10 et P31 étendus), **en ligne** (#60). **PR 5, remarque 2**
(D-126) : la ligne d'une planche non servie dit l'eau que le matériel de
ses voisines lui verse quand même, sans rien changer au manque ni au placé
(F254), **en ligne** (#61). **PR 6, remarque 4** (D-127) : le pli du
budget dit, après une validation, que les parts se comptent sur ce qui
reste à placer, après les m³ déjà validés (F255 ; P32 étendu), **en
ligne** (#62). **PR 7, remarque 5** (D-128) : la colonne du jour qu'une
limite journalière posée après coup met en défaut le dit sous son en-tête
(F256 ; P12 étendu), **en ligne** (#63). Le lot est codé et en ligne en
entier ; reste sa recette sur la version déployée, et le bouton « Répartir
l'eau » sur « Aujourd'hui » avec le lot A.

**Lot E, mots et chiffres (24 duodecies) : commencé le 15 novembre 2026 au
matin** (D-130), en Opus 5.5 · Élevé, sur le mandat d'autonomie du
porteur. Contrat court `docs/audit-ergonomie-final-lot-e-contract.md`
(précisions F257 à F273), sept PR, une à la fois, affichage seul :
l'arrondi n'est qu'un affichage, jamais le calcul. Hors du lot : le
contrat d'« Aujourd'hui » (lot A), dont seuls l'arrondi, les mots et le
bandeau de J11 changent, et les noms de la ferme de démonstration (lot F).
Causes établies dans le code : le lien d'évitement vit dans le gabarit
des pages, que la première ouverture et la page introuvable n'ont pas ;
chaque page a son format de volume (trois décimales, deux fixes) ; des
mots écrits à part sur chaque page ; l'adresse d'une page non cochée ne
dit pas laquelle ; le bandeau des alertes limitées avant le formulaire et
replié au téléphone seulement ; le bouton du fond satellite qui suit la
préférence et non le fond affiché, le nom de la parcelle posé sur la
carte. A2 mesuré à 390 px : trois vrais défauts, les grands nombres du
rapport comptant la case à cocher au lieu de son étiquette. **PR 1, A1**
(D-130) : « Aller au contenu » sur la première ouverture et la page
introuvable (F257 ; P22 et P27 étendus), **en ligne** (#64). **PR 2, J8**
(D-131) : une seule règle d'affichage des nombres pour toutes les pages, m³
à deux décimales au plus, litres entiers sous 1 m³, « moins de 1 L »,
millimètres à une décimale au plus (F258 à F260 ; P12 et P32 adaptés) ; le
calcul, la saisie et l'export gardent leur précision, **en ligne** (#65).
**PR 3, J9** (D-132) : les mêmes mots d'une page à l'autre, « Noter la
pluie », « Valider la proposition du jour », « d'Abri des noues », « Réglage
habituel » une fois, « Eau non pompée faute de temps » (F261 à F264 ; P10,
P29 et P31c adaptés), **en ligne** (#66). **PR 4, J11** (D-133) : la page
non cochée nommée dans l'adresse et dans la ligne de la page d'arrivée, avec
le lien « La cocher dans Réglages » vers « Fonctionnalités de la ferme »
(F265 ; P22 et P23 étendus), **en ligne** (#67). **PR 5, J12** (D-134) :
sur « Arrosages », les alertes limitées sous le formulaire, repliées une
fois vues à toutes les largeurs (F266 et F267 ; P28 étendu), **en ligne**
(#68). **PR 6, J15** (D-135) : la vue satellite, le bouton qui suit le fond
affiché, « Photo » et « Contours », le nom de la parcelle hors de la carte,
les onglets amenés en haut au téléphone (F268 à F271 ; P34 étendu), **en
ligne** (#69). **PR 7, A2** (D-136) : les dernières cibles de moins de 44 px,
dont « Voir » de l'historique des alertes que la mesure élargie de P31c a
trouvé (F272 et F273). Le lot est codé en entier ; reste sa recette.

**Lot A, le matin, l'essentiel (24 nonies) : commencé le 15 novembre 2026
l'après-midi** (D-138), en Opus 5.5 · Élevé, sur le « vas-y » exprès du
porteur (D-137). Contrat court `docs/audit-ergonomie-final-lot-a-contract.md`
(précisions F274 et suivantes), quatre PR, une à la fois, affichage seul.
Cause de R1 établie dans le code : la phrase et les pastilles de
l'en-tête ne regardaient que les irrigations du jour. **PR 1, R1**
(D-138) : quand « Planning » est coché, l'en-tête redit la phrase
d'action du planning quand l'eau manque, avec le même lien « Répartir
l'eau » ou « Revoir la répartition », et la pastille orange « L'eau
manque » tant qu'une répartition attend ; les arrosages de demain à
valider se lisent au pied de « Votre journée », dans une pastille et dans
la phrase ; « Rien d'urgent » et « Rien à arroser » ne se disent plus
quand demain ou la semaine parlent ; une réserve sous son minimum de
sécurité le dit en orange et en mots (F274 à F279 ; P32 étendu). Le
contrat de la page « Aujourd'hui » (section 3.5) est changé en
conséquence ; **en ligne** (#71). **PR 2, R2** (D-139), **en ligne** (#72) : cause établie au
point d'arrêt, dans l'affichage et non dans le calcul de l'objectif
(chaque page lit `objectiveForBed`) ; « Aujourd'hui » chiffre un objectif
posé sur une partie des planches sur ces planches seulement, et le dit ;
« Objectif adopté » remplace « Objectif applicable », avec une phrase qui
le distingue du proposé ; « Non calculable » dit pourquoi, et le besoin de
la semaine de « Ressources » se lit « au moins » le volume chiffré
(F280 à F282 ; P15 changé). **PR 3, J14** (D-140), **en ligne** (#73) : une minimale prévue à
0 °C ou moins sans alerte de gel active se dit (« −2,4 °C annoncé le
mer. 18 nov. et aucune alerte de gel posée. »), avec « Poser « Gel : moins
de 3 °C » » qui ouvre le modèle rempli sur « Alertes météo », rien
d'enregistré ; la pastille dit « Gel sans alerte posée » (F283, F284 ; P29
étendu). **PR 4, J13** (D-141) : un seul titre, la date en sous-titre ;
« 2 à faire » ; la pastille du menu dit « 2 choses à regarder » ; « Plus »
prend la marque de la page ouverte au lieu d'un point vert muet ; une
journée sans rien à faire laisse « Gel ou chaleur » passer dessous à
l'ordinateur (F285 à F287 ; P28, P29, P30 étendus), **en ligne** (#74).
Le lot est codé et en ligne en entier ; reste sa recette.

**Lot F, la démonstration (24 undecies) : commencé le 15 novembre 2026 au
soir** (D-143), en Opus 5.5 · Élevé, sur le « vas-y » exprès du porteur
(D-137). Contrat court `docs/audit-ergonomie-final-lot-f-contract.md`
(précisions F288 et suivantes), trois PR, une à la fois : J1 ; J9 et
J16 ; le jeu de données (choix n° 4). Cause de J1 établie dans le code :
la bannière montrait d'office, sur toutes les pages, son texte, les deux
listes, la remise à zéro et les visites. **PR 1, J1** (D-143) : à 600 px
et moins, une ligne de 44 px, « Démonstration · Maraîchage diversifié ·
Pic d'été », et « Changer » qui ouvre le reste dessous, fermé à chaque
page ; une visite qui présente un élément du détail l'ouvre ; au-dessus
de 600 px, rien ne change (F288 à F291 ; V1, V2, V6, V8 adaptés, V9
ajouté), **en ligne** (#76). **PR 2, J9 et J16** (D-144) : la ferme fictive porte le nom de
son exploitation partout où le module la nomme, la liste donnant le
profil comme description ; la petite exploitation ne propose plus que le
début d'été et l'automne, la ferme « matériel et alertes » la nuit de gel
et le début d'été ; aucun parcours ne choisissait un couple retiré
(F292 à F294 ; V8, V9 adaptés), **en ligne** (#77). **PR 3, le jeu de données** (D-145) :
la ferme « matériel et alertes » a posé d'avance le modèle « Gel : moins
de 3 °C », que sa nuit de gel déclenche ; aucun objectif « ferme entière »
n'est inventé, sur le choix du porteur (« Non, rien d'inventé »), toute
planche cultivée ayant déjà le sien (F295, F296 ; V10 ajouté), **en
ligne** (#78). Le lot est codé et en ligne en entier ; reste sa recette.

**Lot D, les pages allégées (24 terdecies) : commencé le 15 novembre 2026
au soir** (D-146), en Opus 5.5 · Élevé, sur l'accord du porteur (D-137 :
toutes les recommandations, dont le choix n° 3 et « RFU d'abord » pour la
question agronomique de J4). Contrat court
`docs/audit-ergonomie-final-lot-d-contract.md` (précisions F297 à F316),
sept PR, une à la fois : J6, J3, J5, J2, J4, puis M1 et N1, ajoutés par le
porteur le 15 novembre 2026. Affichage seul, aucun calcul ne change.
**PR 1, J6** (D-146) : les réglages du planning perdent leur numéro dans
leurs libellés visibles ; les numéros restent pour les experts dans une
bulle « Numéros des réglages » posée dans la légende de chaque groupe, et
dans le nom des champs par nature de matériel ; un réglage refusé se
nomme en mots simples (F297, F298 ; le parcours qui règle la plage du
goutte-à-goutte le vérifie, pour P10, P12, P26, P28 et P32). **PR 2, J3**
(D-147) : au téléphone, chaque jour du tableau de la semaine
d'« Objectifs et besoins » tient en une ligne, la date et ce qui s'y est
passé, et s'ouvre dessous, le jour courant ouvert ; une phrase compte les
jours sans irrigation ni pluie, sans en masquer aucun ; « Évaporation de
la semaine (ET0) » ; une tuile sans chiffre au texte courant (F299 à F301 ;
P13 étendu). **PR 3, J5** (D-148) : « Besoin par culture » montre
d'abord « Vos cultures cette saison (N) », les autres cultures de
référence dans un pli fermé ; la carte fermée ne dit que ses séries, le Kc
et les racines passent dans son « Pour les experts », comme la formule de
l'ombrage (F302 à F304 ; P14, P16, P17, P20 adaptés, P31c étendu). **PR 4, J2** (D-149) :
un pli « Réglages de cette page », fermé, en bas, sur « Arrosages » (la
limite journalière), « Objectifs et besoins » (le seuil minimal de
planification), « Ressources et pompes » (liaisons, alimentation par
défaut, pompes, pompe habituelle) et « Matériel » (la fiche « Besoin de la
culture », que la planche choisie renvoie à « Objectifs et besoins ») ;
l'ancre `#reglages-de-la-page` l'ouvre (F305 à F307 ; P12, P15, P31c, P32,
P35 adaptés). **PR 5, J4** (D-150) : sans réserve utile (RFU) pour la
parcelle, une ligne de jardin inconnue porte « Renseigner la réserve de la
parcelle », qui ouvre « Réglages du sol » sur sa parcelle, au lieu
d'« Observer » ; « Fiabilité du calcul » ne propose « Observer le sol de … »
qu'avec la RFU ; les planches inconnues pour la même raison se disent en une
phrase, leurs lignes dans un pli ; « Observer » ou le formulaire, jamais les
deux ; « réserve utile (RFU) » en entier à sa première occurrence (F308 à
F312 ; P29, P31b et P33 adaptés). **PR 6, M1** (D-151) : au téléphone,
chaque case de planche de « Matériel » fait 44 px de large au moins, 4 px
entre deux ; trop nombreuses, elles passent à la ligne (F313, F314 ; P31c
étendu, à 390 et 360 px, avec un jardin d'essai de 33 cases). **PR 7, N1**
(D-152) : sur « Ressources », chaque « Non calculable » de la faisabilité
est suivi de sa raison, celle que le calcul expose déjà (planches sans
objectif adopté ou sans surface mouillée, volume ou prévision d'une
ressource), sinon « une donnée manque : voir Fiabilité du calcul » ; « Part
servie » et « Couverture confirmée » comprises (F315, F316 ; P31c étendu).
Reste la recette du porteur.

## 6 sexies. Correctif météo et lots de correction de l'audit ergonomique du 19 novembre 2026 (🔶 inscrits le 19 novembre 2026)

**Correctif · La mise à jour automatique de la météo (24 quaterdecies)**
(D-164). Diagnostic du coordinateur, journaux Cloudflare lus le
19 novembre 2026 sur l'accord du porteur : la synchronisation de 6 h 15
tourne, Visual Crossing répond (200), mais l'appel à la réanalyse
d'Open-Meteo échoue trois fois, aussitôt, « réseau », sans réponse ni
statut, depuis la synchronisation du 14 novembre (dernière réussite le 13 à
6 h 15) ; la route dure plus de 25 s, le planificateur l'abandonne et la
relance : elle s'exécute deux fois chaque matin. **PR 1** : la cause la plus
probable, reproduite par un test, est l'appel du `fetch` natif du Worker
comme méthode de l'adaptateur d'Open-Meteo, créé au chargement du module ;
les deux adaptateurs lisent désormais le `fetch` global au moment de
l'appel, et un échec journalise sa vraie erreur, sans adresse ni clé ; un
délai dépassé n'est plus compté comme une panne réseau ; en ligne le 19 novembre 2026 à 12 h 41 (#97, fusionnée à 12 h 16, run 44513290890 vérifié job par job : « Application », « Workers Cloudflare », « Parcours navigateur », « Déploiement Cloudflare » et « Déploiement de la démonstration », verts). La preuve sur le
site est le journal de la synchronisation du matin qui suit le
déploiement ; s'il montre une autre erreur, elle est nommée et corrigée.
**PR 2** (D-165) : une alerte « mise à jour automatique de la météo en
retard » au-delà de 36 heures, avec la date de la dernière réussite et la
dernière erreur, au lieu d'une date en vert ; en ligne le 19 novembre 2026 à 13 h 26 (#98, fusionnée à 13 h 05, run 44520651772 vérifié job par job : « Application », « Workers Cloudflare », « Parcours navigateur », « Déploiement Cloudflare » et « Déploiement de la démonstration », verts). **PR 3** (D-166) :
le planificateur laisse 90 secondes à la route et ne la relance jamais après
un délai dépassé : la synchronisation ne s'exécute qu'une fois ; codée.

**La météo du lundi dans « Aujourd'hui », le week-end** (D-357, F1100,
point ouvert 70), corrigée le 28 novembre 2026 en Opus 5.5 · Élevé : la
lecture de la semaine en cours, à la consultation, s'arrêtait au
dimanche ; un samedi ou un dimanche, le troisième jour d'« Aujourd'hui »
restait sans prévision hors de la tâche du matin, « Gel ou chaleur »
disait « Prévision indisponible le lun. » et P29 échouait sur toute
branche, `main` comprise. La lecture va désormais jusqu'au troisième
jour, dans la limite de J+14. Test du domaine et P29 rouges avant, verts
après ; P13 compte les trois jours d'alerte le week-end. **En ligne le
28 novembre 2026 à 6 h 17** (#262, run 46107116135, les cinq jobs verts).

**Lots de correction de l'audit du 19 novembre 2026 (24 quindecies à 24
undevicies).** Rapport `audit-ergonomie-2026-11-19.md` (25 constats, sans
code ni PR, sur `main` à `6cf43e7`). **Lots retenus par le porteur le
19 novembre 2026 à 11 h 39**, dans l'ordre G, H, I, J, K, en commençant par
G pendant que la 4.3 attend l'accès d'OTF. Chaque lot : un contrat court
avant le code, une PR par point ; **Opus 5.5 · Élevé** pour chacun, comme
les six lots du 14 novembre. Fable reste interdit (D-055) : sa dérogation
ne valait que pour l'audit.

1. **G · Le module vous répond** : n° 1, n° 9, n° 7, n° 8, n° 6.
   Quantité proposée d'office (n° 9) : la dose de la proposition du jour
   pour ce matériel, sinon un champ vide (**réponse du porteur, 11 h
   37**). Une quantité qui dépasse l'objectif de la semaine de la planche
   demande une confirmation ; sans objectif, aucune (**réponse du
   porteur, 11 h 42**). L'initiale n'est plus le lien de déconnexion
   (ligne de la charte changée). **Commencé le 19 novembre 2026** :
   contrat court `docs/audit-ergonomie-2026-11-19-lot-g-contract.md`
   (F404 à F416, parcours P37), cinq PR dans l'ordre n° 1, 9, 7, 8, 6 ;
   **PR 1** (D-167, F404 à F408) : le message sous le bouton appuyé, le
   formulaire d'irrigation vidé après une réussite, une seconde
   irrigation sur un créneau déjà planifié confirmée dans la fenêtre du
   module avant d'être écrite, un rechargement des besoins muet ; en ligne le 19 novembre 2026 à 15 h 21 (#100).
   **PR 2** (D-169, F409 et F410) : la quantité proposée est la dose du
   jour pour ce matériel, sinon un champ vide ; au-delà de l'objectif de
   la semaine d'une planche, une confirmation ; en ligne le 19 novembre
   2026 à 16 h 14 (#103). **PR 3** (D-170,
   F411 et F412) : « Refuser » se confirme dans la fenêtre du module, et
   le message dit où le besoin est replacé, lu dans le plan recalculé ;
   en ligne le 19 novembre 2026 à 16 h 58 (#104). **PR 4** (D-171, F413 à F415) : les sept boîtes du navigateur
   deviennent la fenêtre du module, le rouge pour ce qui efface, « Vider
   les objectifs », « Retirer (stocker) » hors du rouge ; en ligne le 19 novembre 2026 à 17 h 35 (#105). **PR 5**
   (D-172, F416) : l'initiale ouvre le menu du compte (nom, « Se
   déconnecter »), ligne de la charte changée ; en ligne le 19 novembre
   2026 à 18 h 12 (#106) : lot G en ligne en entier.
2. **H · Aujourd'hui dit vrai** : n° 2 (arrosage en cours, reliquat ;
   change le contrat de la page du 8 novembre), n° 3 (le mot de la pluie,
   pas le calcul D-019), n° 4, n° 13, n° 14. Contrat court
   `docs/audit-ergonomie-2026-11-19-lot-h-contract.md` (F429 à F444,
   parcours P38), cinq PR dans l'ordre n° 3, n° 4, n° 2, n° 14, n° 13.
   **PR 1** (D-173, F429) : la pluie dit d'où elle vient (mesurée,
   estimée après coup, prévue), sur la tuile « Eau reçue » et la légende
   d'« Eau de la semaine » ; le calcul ne change pas ; en ligne le 19 novembre 2026 à 18 h 56 (#107). **PR 2**
   (D-174, F430 à F432) : « Eau de la semaine » et « Réserve du sol »
   montrent d'abord les jardins arrosés aujourd'hui, puis les plus loin
   de leur objectif ou les plus secs ; les repliés dans l'ordre naturel ;
   T9 réécrite ; en ligne le 19 novembre 2026 à 19 h 39 (#108). **PR 3** (D-175, F433 à F435) : l'irrigation en
   cours et le reliquat en tête de « Votre journée », comptés par la
   phrase et les pastilles ; contrat d'« Aujourd'hui » changé (T20) ;
   en ligne le 19 novembre 2026 à 21 h 28 (#109). **PR 4** (D-176, F436 et F437) : l'ordre naturel pour chaque nom
   affiché, gardé par un test ; la liste « Matériel » regroupée par
   jardin ; en ligne le 19 novembre 2026 à 22 h 08 (#110). **PR 5** (D-177, F438 à F444) : la page se relit seule ;
   « Reste à apporter » dit pour quels jardins, en couleur neutre ; l'heure
   d'un seul tenant ; l'icône d'une proposition ; les phrases ; la portée
   de l'objectif d'« Historique » dite ; en ligne le 19 novembre 2026 à
   23 h 36 (#113) : lot H en ligne en entier.
3. **I · Pénurie et démonstration** : n° 5 (cause à établir dans le code
   d'abord), n° 10, n° 11, n° 12, n° 25. Contrat court
   `docs/audit-ergonomie-2026-11-19-lot-i-contract.md` (F445 et suivantes,
   parcours P39), cinq PR dans l'ordre n° 5, n° 10, n° 11, n° 12, n° 25.
   **PR 1** (D-178, F445 à F448) : cause établie, le matériel arrose aussi
   des planches sans besoin et le planning compte cette eau, pas
   « Ressources » ; la phrase du manque le dit, l'écran de répartition dit
   d'où vient un manque qu'il ne voit pas et quoi faire, ses avertissements
   deviennent des notes ; le bassin de la démonstration « Pic d'été » à
   5 m³ ; aucun calcul ne change ; en ligne le 20 novembre 2026 à 1 h 32
   (#114). **PR 2** (D-179, F449) : les
   objectifs et la limite journalière datés de l'heure du module, le jour
   simulé en démonstration ; un objectif posé par un visiteur compte ;
   en ligne le 20 novembre 2026 à 2 h 14 (#115). **PR 3** (D-180, F450) : une préparation interrompue reprise
   jusqu'au bout par une seule requête ; « Préparation de votre
   démonstration… » pendant une préparation, la page se relit seule ;
   en ligne le 20 novembre 2026 à 2 h 55 (#116). **PR 4** (D-181, F451) : la bannière compacte jusqu'à 1 000 px,
   la phrase à la ligne au-dessus ; en ligne le 20 novembre 2026 à 4 h 10
   (#117). **PR 5** (D-182, F452 à F455) :
   « Commencer par l'essentiel », le flocon d'une alerte de froid, l'envoi
   coupé en démonstration dit en couleur neutre, la ligne des
   notifications sous son titre ; en ligne le 20 novembre 2026 à 4 h 54
   (#118) : lot I en ligne en entier.
4. **J · Pages courtes au téléphone** : n° 15 (hauteur cible par page),
   n° 18, le reste du lot D. **Commencé le 19 novembre 2026** : contrat
   court `docs/audit-ergonomie-2026-11-19-lot-j-contract.md` (F456 et
   suivantes, parcours P40), sept PR. **PR 1** (D-183, F456) : le titre
   d'un premier bloc qui redit la page caché à l'écran, gardé pour les
   lecteurs d'écran, sans niveau sauté ; en ligne le 20 novembre 2026 à 5 h 41
   (#119). **PR 2** (D-184, F457) :
   « Réglages du calcul » de « Besoin par culture » dans le pli « Réglages
   de cette page », fermé, en bas ; en ligne le 20 novembre 2026 à
   6 h 31 (#120). **PR 3** (D-185, F458) : sur
   « Réserve du sol », les jardins pareils en une barre, « 100 % » sur une
   ligne, l'estimation du jour et l'observation dites à part ; en ligne le 20 novembre 2026
   à 7 h 32 (#122).
   **PR 4** (D-186, F459) : « Correspondance des espèces » dans un pli
   fermé, son compteur en titre, et la liste « sans référence Kc » sans
   les espèces à rattacher qu'elle répétait ; en ligne le 20 novembre
   2026 à 8 h 12 (#123). **PR 5** (D-187,
   F460) : « Objectifs et besoins » court au téléphone, les objectifs, la
   météo et la pluie mesurée pliés, les tuiles et chaque jardin en une
   ligne, « Pour les experts » dans la planche ; en ligne le
   20 novembre 2026 à 9 h 01 (#124). **PR 6** (D-188,
   F461) : « Matériel » en trois onglets, les jardins repliés au
   téléphone, les noms coupés au milieu, le fil d'Ariane à la ligne ;
   en ligne le 20 novembre 2026 à 9 h 38 (#125). **PR 7** (D-189, F462) : « Résultat calculé » attend le premier
   choix, les filtres de l'historique pliés, l'export après les chiffres ;
   en ligne le 20 novembre 2026 à 10 h 20 (#128) : lot J en ligne en entier.
5. **K · Finitions de charte** : n° 16, n° 17, n° 19 à n° 24. Contrat
   court `docs/audit-ergonomie-2026-11-19-lot-k-contract.md`, sept PR.
   **PR 1** (D-190, F463 à F467) : au planning, les planches au besoin
   sous la dose minimale « en attente », pour information, hors du rouge ;
   « Ajuster » à l'arrondi de la carte ; la ligne d'état en deux lignes ;
   un seul « Valider » pour un jour à une proposition ; « Réglages du
   planning » signé ; en ligne le 20 novembre 2026 à 11 h 08 (#130). **PR 2** (D-191, F468) : sur la vue
   satellite, un nom qui en chevaucherait un autre devient le numéro du
   jardin, la liste sert de légende ; en ligne le 20 novembre 2026 à 11 h 53 (#136). **PR 3** (D-192, F469 à
   F473) : un seul dessin de pli, les raccourcis et les choix en
   secondaire, plus de geste muet, la fin à la minute, « Terminer
   l'irrigation » partout ; en ligne le 20 novembre 2026 à 12 h 37 (#139). **PR 4** (D-193, F474 à F476) : les
   heures « 8 h 50 », les durées « 1 h 21 », plus de pluriel entre
   parenthèses, « Ressources » et « Réglages » en mots simples ; en ligne le 20 novembre 2026 à 13 h 23 (#142).
   **PR 5** (D-194, F477, F478) : six tailles de texte, rien sous 12 px,
   quatre graisses, la pastille du plan expliquée ; en ligne le 20 novembre 2026 à 14 h 02 (#144). **PR 6**
   (D-195, F479) : les trois rayons de la charte, plus de texte hors
   palette ; en ligne le 20 novembre 2026 à 14 h 45 (#148). **PR 7** (D-196, F480 à F482) : la page centrée et le
   menu jusqu'en bas au grand écran, la barre du bas et les cibles de
   44 px jusqu'à 980 px, les noms entiers à 320 px ; codée.

## 6 septies. Extension — Sept améliorations proposées le 6 novembre 2026 (🔶 validées le 21 novembre 2026 ; contrats des n° 6, 2, 3 et 7, puis des n° 4 et 5 écrits ; n° 2 à 7 en ligne)

Sept idées proposées par l'assistant le 6 novembre 2026, une fois écartées
celles qui étaient déjà prévues (3.8, 3.9, calculateur, créneaux protégés,
refonte, alertes de gel et de séchage, eau en trop). Le porteur les a
**validées toutes le 21 novembre 2026** (« Ok, je valide tout », D-280). Valider
une idée, c'est l'inscrire à la roadmap : ce n'est pas un « vas-y » de code. Le
dépôt n'était pas attaché au fil qui les a proposées ; elles ont donc été
**vérifiées dans le code le 21 novembre 2026** (`main` à 5b42519), avant d'être
inscrites.

### Ce que le code fait déjà

| N° | Amélioration | Dans le code aujourd'hui | Ce qui reste à faire | Avis agronomique | Réglage de code proposé |
| --- | --- | --- | --- | --- | --- |
| 1 | Bouton « Fait comme prévu » en un geste | **Existe.** Livré par la 3.8 quater, lot 3, PR 1 (point 6, D-076) : `lib/domain/done-as-planned.ts`, `lib/services/done-as-planned-service.ts`, `app/irrigation/done-as-planned-button.tsx`, sur les lignes « À traiter » et sur la page « Aujourd'hui » ; enregistre le volume, l'heure et la durée prévus, immuable (D-006) | Rien. Seule la recette au téléphone, déjà couverte par les parcours des lots 3 et G | non | aucun code |
| 2 | Rappel du soir « avez-vous arrosé ? » | **N'existe pas.** Les notifications actuelles sont : les suggestions du matin (`lib/domain/planning/notifications.ts`), les alertes météo et de culture, la fin d'un minuteur et « Irrigation en retard » (`lib/services/irrigation-push-orchestration.ts`), qui ne concernent qu'une irrigation déjà démarrée. Rien ne relance un arrosage validé et jamais confirmé | Une notification du soir pour chaque arrosage validé du jour non confirmé, avec le lien vers « Fait comme prévu » ; un déclencheur planifié, donc une ligne au registre des tâches (`task-registry.ts`, 4.5) ; heure du soir réglable par ferme ; rien si tout est confirmé | non | Opus 5.5 · Élevé |
| 3 | Résumé du matin | **Existe en grande partie.** La page « Aujourd'hui » (3.8 quater, lot 2, D-074) est ce résumé en écran (le contrat du lot 2 l'avait déjà noté : idée n° 3 en écran) ; la notification des suggestions du matin existe | Un seul message du matin, une fois par jour, qui regroupe quoi arroser, où, la pluie prévue et les alertes ; il remplacerait ou compléterait la notification des suggestions (choix à soumettre au porteur dans le contrat) | non | Opus 5.5 · Élevé |
| 4 | Priorité conseillée selon le stade critique | **Codée le 21 novembre 2026** (D-290, F730 à F732, F736 à F739, P56) : les stades sensibles de chaque culture, préremplis et réglables par ferme, sur « Besoin par culture » ; en pénurie, le conseil sur « Ressources et pompes » et « Adopter ». Avant : **n'existait pas.** Le stade et le Kc du jour de chaque culture sont calculés et affichés (`lib/domain/arbitration-crops.ts`, 5 quater), mais le moteur de planning n'en tient aucun compte : la priorité d'une planche est « haute, normale ou basse », choisie par l'exploitant (`lib/domain/planning/shares.ts`) | Une priorité **conseillée**, jamais appliquée seule : en pénurie, le module suggère de servir d'abord les cultures à stade sensible ; l'exploitant adopte ou non, rien ne change tout seul. Idée P3 de la comparaison avec FRAB | **oui, réservée** ; donné le 21 novembre 2026 | Opus 5.5 · Max |
| 5 | Écart prévu/réel expliqué | **Codée le 22 novembre 2026** (D-291, F733 à F735, F740 à F743, P57) : sur « Planning de la semaine », le bloc « L'eau apportée s'écarte du prévu », par planche les trois semaines, la cause que les données soutiennent ou « Cause non déterminée », la proposition et « Adopter ». Avant : **n'existait pas.** Le module montrait l'écart du manque d'eau avant et après une replanification (`lib/domain/planning/changes.ts`) et l'écart d'un plan à ce que la faisabilité permet (`lib/domain/feasibility-plan-gap.ts`), mais jamais l'écart entre l'eau prévue et l'eau réellement apportée sur plusieurs semaines, ni sa cause | Quand le réel s'éloigne du prévu plusieurs semaines de suite, montrer la cause probable (débit réel plus faible, besoin trop haut) et proposer un ajustement ; lien entre la 5 quater et le calculateur | **oui, réservée** ; donné le 21 novembre 2026 | Opus 5.5 · Max |
| 6 | Panneau « données manquantes » | **Codée le 21 novembre 2026** (#163, D-282, F710, F711, P52) : le dépliant « Par planche » de la zone. Avant : **existait en partie.** La zone « Fiabilité du calcul » (3.8 quater, lot 2, `lib/domain/today/reliability.ts`) dit déjà, pour cinq données, ce qui est à rafraîchir : volume des réserves, pluie réelle, réserve du sol, espèces à rattacher, plan à recalculer ; pour une ferme neuve, la 4.4 (PR 5a et 5b) dit ce qui reste inconnu à la fin de l'accueil | Compléter la liste par planche : réserve du sol non saisie, stade deviné, pluviomètre absent ; un panneau qui sert aussi après l'accueil, pas seulement à l'arrivée ; ce que « stade deviné » veut dire se précise au contrat | non (le sens de « stade deviné » se demande au porteur au contrat) | Opus 5.5 · Élevé |
| 7 | Journal des modifications | **N'existe pas.** Il y a des révisions (objectif hydrique historisé, `hydric-goal-revisions.ts` ; compteurs de révision en base) et un journal des créneaux protégés, mais aucun journal général de qui a changé quoi et quand | Un journal par ferme des changements d'objectifs, de réglages et de matériel : qui (la personne connectée), quoi, quand, avant et après ; lecture seule d'abord. Le « retour en arrière » est un second temps | non | Opus 5.5 · Très élevé (journal) ; Opus 5.5 · Max pour le retour en arrière, s'il est gardé |

### Règles communes

- **Un contrat court avant tout code** (Sonnet 5.5 · Moyen, AGENTS.md,
  « Économie de jetons »), questions posées au porteur une par une,
  numérotées, chacune avec sa recommandation. **« Vas-y » de code donné le
  21 novembre 2026 pour les n° 6, 2, 3 et 7, puis pour les n° 4 et 5 le même
  soir (22 h 12), après l'avis agronomique.**
- **Multi-fermes** : chaque idée se construit à partir des fonctionnalités
  cochées (3.8, D-067) ; rien n'est propre à la ferme du porteur. Les idées 2,
  3 et 6 se règlent par ferme.
- **Les n° 4 et 5 sont réservées à l'avis agronomique du porteur.** Aucun contrat
  n'est écrit, aucune option recommandée n'est choisie à sa place : ses
  réponses viennent d'abord. **Avis donné le 21 novembre 2026 au soir**
  (`/mnt/project-files/ameliorations/avis-agronomique-4-et-5-2026-11-21.md`) ;
  contrat court `docs/ameliorations-4-5-contract.md`. Le moteur de planning ne change que par une
  décision nouvelle ; une priorité conseillée ne devient jamais un terme du
  besoin ni de la répartition sans son geste (AGENTS.md, règles métier sur la
  réserve du sol et sur l'objectif proposé : même esprit).
- **Les n° 2 et 3 partagent leur chaîne** (notification, alarme du Worker,
  registre des tâches) : un seul contrat les couvre, avec une PR par point.
- **Le journal (n° 7) et le passé.** Une irrigation réalisée est immuable
  (D-006) : un « retour en arrière » ne peut pas la défaire. Il ne concernerait
  que les réglages et les objectifs, et se décide au contrat. Le journal dit
  « qui » par la personne connectée ; les rôles d'utilisateur restent écartés.
- **Écartées, pour mémoire** : jours sans arroser après la pluie, test du
  poing, rôles utilisateurs, modèles d'arrosage enregistrés, alertes de
  maladies (pas maintenant).

### Place et réglages

**Démarrage avancé le 21 novembre 2026** (« Vas-y » du porteur, D-281) : le
contrat court des n° 6, 2, 3 et 7 est `docs/ameliorations-6-2-3-7-contract.md` ;
leur code n'attend plus la Tranche 4 et se fusionne après la file en cours,
sans toucher à ses PR. Ordre proposé :
n° 6, puis n° 2 et 3, puis n° 7 ; les n° 4 et 5 quand le porteur aura donné
son avis, dans l'ordre qu'il choisira. Réglages d'après la grille de cette
roadmap, jamais le plus fort par défaut :

- n° 2, 3, 6 : **Opus 5.5 · Élevé**, fonctionnalité délimitée sous contrat, les
  tests et la CI jugent.
- n° 7 : **Opus 5.5 · Très élevé**, outillage transverse à contexte étendu
  (chaque endroit qui écrit un réglage), vérifiable par les tests, avec une
  preuve d'isolation entre fermes ; son retour en arrière, s'il est gardé :
  **Opus 5.5 · Max**, règle métier sensible.
- n° 4 et 5 : **Opus 5.5 · Max**, règle agronomique nouvelle dont le porteur est
  le seul juge et dont l'erreur est silencieuse.
- Contrats et registres : **Sonnet 5.5 · Moyen**.

Un autre réglage se demande au porteur avant de commencer (D-049).

### Avancement

- **n° 6 codée le 21 novembre 2026** (Opus 5.5 · Élevé, #163, D-282, F710,
  F711, P52) : sous la zone « Fiabilité du calcul », le dépliant « Par
  planche » dit la réserve du sol non saisie, le stade deviné et le
  pluviomètre absent, avec le geste qui les corrige ; sans migration. En
  ligne le 21 novembre 2026 à 17 h 49.
- **n° 3 codée le 21 novembre 2026** (Opus 5.5 · Élevé, #164, D-283, F712,
  F713, F715, P53) : un seul message du matin par ferme, « Votre journée »,
  à la place de la notification des seules suggestions ; la case « Message
  du matin » dans le pli fermé « Messages de la ferme » de « Réglages » ;
  migration 0043 (le réglage et la prise du jour), après la 0042 de l'ET0.
  En ligne le 21 novembre 2026 à 23 h 27 (fusionnée à 23 h 07, run
  44955085109 vérifié job par job : les cinq jobs verts ; migration 0043
  appliquée sur les deux bases).
- **n° 2 codée le 21 novembre 2026** (Opus 5.5 · Élevé, #165, D-284, F714,
  P54) : à l'heure réglée par la ferme (17 h à 22 h, 19 h par défaut), un
  rappel nomme les arrosages du jour passés et jamais confirmés, sans rien
  confirmer lui-même ; un déclencheur horaire du planificateur et la tâche
  `evening-reminder` au registre (orange 3 h, rouge 6 h) ; le réglage dans
  le pli « Messages de la ferme ». Sans migration de plus. En ligne le
  22 novembre 2026 à 0 h 03 (fusionnée le 21 novembre à 23 h 35, run
  44957510571 vérifié job par job : les cinq jobs verts ; planificateur
  redéployé avec le déclencheur « 5 * * * * »).
- **n° 4 codée le 21 novembre 2026** (Opus 5.5 · Max, D-290, F730 à F732,
  F736 à F739, P56) : sur « Besoin par culture », les stades sensibles au
  manque d'eau de chaque culture, préremplis d'après la liste validée par le
  porteur (41 stades de 28 cultures, sources et analogies dites) et
  réglables pour la ferme seule ; en pénurie, sur « Ressources et pompes »,
  le conseil de servir d'abord les planches à un stade sensible, par culture
  et par déficit, et « Adopter », la priorité haute pour la semaine en cours
  seulement ; migration 0045, après la 0044 du journal des modifications.
  En ligne le 22 novembre 2026 à 4 h 34 (#172, fusionnée à 4 h 08, run
  44979248732 vérifié job par job : les cinq jobs verts ; migration 0045
  appliquée sur les deux bases).
- **n° 5 codée le 22 novembre 2026** (Opus 5.5 · Max, D-291, F733 à F735,
  F740 à F743, P57) : quand l'eau apportée à une planche s'écarte de plus de
  20 % de l'eau prévue trois semaines complètes de suite, dans le même sens,
  avec au moins trois irrigations faites, « Planning de la semaine » porte le
  bloc « L'eau apportée s'écarte du prévu » : les trois semaines, la cause
  soutenue par les données (débit réel plus faible que celui réglé, objectif
  plus haut que le besoin de la culture, pluie mesurée différente de la
  réanalyse) ou « Cause non déterminée », et la proposition ; « Adopter »,
  vérifié par le serveur, enregistre le débit dans le réglage ou l'objectif
  proposé, puis le plan se recalcule. Sans migration. En ligne le
  22 novembre 2026 à 5 h 00 (#173, fusionnée à 4 h 35, run 44981325097
  vérifié job par job : les cinq jobs verts).
- **n° 2 et 3 : une alarme par espace, correctif du 22 novembre 2026, en
  ligne à 12 h 57** (#176, fusionnée à 12 h 22, run 45016969088 vérifié job
  par job : les cinq jobs verts ; Opus 5.5 · Élevé, le réglage des n° 2 et
  3 ; D-293, F744, F745 ; contrat,
  section 4.4) : la revue de l'isolation de la 4.3 à la 4.5 (constat A,
  condition E8) a trouvé que le message du matin et le rappel du soir
  portaient le même identifiant d'alarme dans toutes les fermes, si bien que
  deux espaces envoyant le même jour en perdaient un sans bruit, compté
  comme parti. L'identifiant et l'étiquette portent désormais l'espace
  (`morning:<espace>:<jour>`, `evening:<espace>:<jour>`), et un refus du
  Worker (`stale`) n'est plus jamais compté comme un envoi. Le Worker ne
  change pas ; sans migration, rien ne change à l'écran. Le test du point D4
  de la revue du 18 novembre 2026 (F366) est ajouté avec lui.
- **n° 5 : le cas d'écart dans la démonstration, codé le 22 novembre 2026**
  (Opus 5.5 · Max, le réglage des n° 4 et 5 ; D-295, F747, parcours V11 ;
  contrat, section 4) : la recette du 22 novembre 2026 n'avait pu voir le
  bloc nulle part (écart E2). Au début de l'été de la « Ferme des Trois
  Noues », l'arrosage du lundi du goutte-à-goutte du clos, les trois
  semaines d'avant, est prévu pour les deux tiers de la durée qu'il garde :
  le bloc se lit pour S01 et S02, 50 % d'eau en plus chaque semaine, la
  cause du débit, 6 mm/h réglés, 4 mm/h proposés. Seule la prévision
  change ; « Adopter » ne touche que l'espace du visiteur, la remise à zéro
  et la tâche de nuit rendent le cas. Sans migration ; ni l'écran ni la
  règle ne changent. **En ligne le 22 novembre 2026 à 14 h 38** (#178,
  fusionnée à 14 h 14) ; **bloc vu sur la démonstration en ligne** le même
  jour, aux deux largeurs.

- **Écart E1 de la recette des n° 2 à 7, corrigé le 22 novembre 2026**
  (Opus 5.5 · Très élevé, le réglage de la n° 7 ; #177, D-294, F746, P55
  étendu) : la recette, faite par l'assistant le 22 novembre 2026, avait vu
  qu'un changement fait sur « Réglages » ne paraissait dans « Journal des
  modifications » qu'au rechargement de la page. Désormais, chaque geste de
  la page qui écrit au journal le signale et la section se relit, sa ligne
  avec, pli fermé comme ouvert ; elle se relit aussi à chaque ouverture de
  son pli. Sans migration. **En ligne le 22 novembre 2026 à 13 h 56** ;
  **constaté corrigé sur la démonstration en ligne** le même jour vers
  14 h 50.

## 6 octies. Correctif — Alertes sur le téléphone (🔶 ouvert le 24 novembre 2026)

**Constat du porteur, 24 novembre 2026** : sa session Cloudflare Access
avait expiré sur son téléphone et il ne recevait plus de notification ;
reconnecté, le module rouvert, une notification de gel est arrivée vers
9 h 30. Il a délégué les corrections le même jour à 9 h 36 (« Réalise les
corrections que tu juges nécessaires », registres à jour).

**Diagnostic** (sans code, fiche
`/mnt/project-files/notifications/fiche-corrections-notifications-2026-11-24.md`) :
la livraison d'une notification ne passe pas par Access (Worker de
notification, puis service du navigateur, puis téléphone) et ne peut pas
tarder trois heures ; en revanche, les alertes météo et de gel ne
s'évaluaient qu'à la lecture de 6 h 15 et à l'ouverture du module (lecture
de plus de 3 heures) : **un gel apparu dans les prévisions après 6 h 15
n'alertait que si quelqu'un ouvrait le module**, derrière Access. Cause
la plus probable, non prouvée (l'heure d'envoi dans « Alertes cultures »
la confirmerait). Et une alerte envoyée à « aucun appareil » ou en échec
ne remontait nulle part.

**Les cinq corrections**, une PR chacune, en Opus 5.5 · Élevé (planificateur,
quota du fournisseur météo, isolation des fermes), tests à deux fermes :

- **C1. La relecture des prévisions dans la journée — codée le
  24 novembre 2026** (D-303, `docs/weather-scheduler-contract.md`,
  « La relecture de la journée ») : à 9 h 30, 12 h 30, 15 h 30, 18 h 30 et
  21 h 30, heure de Paris, les prévisions des seules fermes qui ont une
  alerte active sont relues (7 jours, sans la réanalyse) et leurs alertes
  évaluées ; une même alerte ne part jamais deux fois. Coût chiffré avant le
  code : 5 lectures de plus par jour et par lieu, soit 5 enregistrements sur
  les 1 000 gratuits de Visual Crossing (une lecture de prévisions compte
  pour un), ou 5 appels sur les 10 000 gratuits d'Open-Meteo ; gratuit.
  Tâche du registre `weather-intraday` (orange à 16 heures, rouge à 27).
- **C2. Les alertes non délivrées sur la page d'état — codée le
  24 novembre 2026** (D-304, `docs/tranche-4-contract.md`, F755) : la carte
  de chaque ferme compte, sur 7 jours et sur 24 heures, ses alertes parties
  sans atteindre un appareil (aucun appareil inscrit, échec, envoi
  interrompu) ; rouge dans les 24 heures, orange au-delà. Sur la carte de
  la ferme plutôt que sur une carte à part : une alerte n'est pas une tâche
  du registre.
- **C3. L'alerte à l'exploitant — codée le 24 novembre 2026** (D-305,
  `docs/tranche-4-contract.md`, F756) : la veille de 9 h compte les alertes
  de toutes les fermes parties sans atteindre un appareil dans les
  24 dernières heures ; une seule suffit à envoyer sa notification
  « alertes non délivrées » au lieu du silence, en nombres seulement, vers
  les seuls appareils de l'exploitant. La condition E5 de la fiche d'entrée
  du pilote la porte.
- **C4. « Réactiver les notifications » — codée le 24 novembre 2026**
  (D-306, `docs/weather-alerts-contract.md`, « L'écran ») : un appareil dont
  l'autorisation est donnée mais l'inscription perdue le lit sur l'écran
  des alertes, en orange, avec le bouton « Réactiver les notifications »
  (le geste `activate`) ; le même bouton quand le service n'a pas pu
  l'inscrire. Parcours P13, aux deux largeurs.
- **C5. Les textes des pages d'alertes — codée le 24 novembre 2026**
  (D-307) : les pages « Alertes météo » et « Alertes cultures » disent la
  dernière lecture de la météo, en orange au-delà de 3 heures, et, dans un
  pli, pourquoi une alerte peut arriver en retard (les lectures de 6 h 15,
  de la journée et de l'ouverture du module). Parcours P13 et P21.

## 6 nonies. Extension — « Aujourd'hui » mène aux menus (🔶 L1 à L6 codées le 24 novembre 2026, fusions une à une)

**Demande du porteur, 24 novembre 2026, 13 h 24** : les tuiles du tableau
de bord « Aujourd'hui » ne mènent nulle part ; cliquer sur « Objectif de la
semaine » devrait mener aux objectifs, sur « Eau reçue » à la saisie d'une
pluie mesurée ; vérifier la page entière, sur téléphone et sur ordinateur.
Diagnostic et contrat dans un fil à part, en Fable 5.2 · Élevé par
exception expresse du porteur ; code dans un autre fil, jamais en Fable.

**Diagnostic** (sans code, démonstration locale à `main` #189, 1440, 390 et
360 px, trois fermes de démonstration, quatre moments ;
`/mnt/project-files/aujourdhui-liens/diagnostic-aujourdhui-2026-11-24.md`) :
les quatre tuiles sont inertes alors que leurs quatre cibles existent sur
« Objectifs et besoins » ; neuf autres endroits du même genre ; deux liens
d'en-tête cachés sous 620 px ; la réponse d'un geste s'écrit en tête de
page, hors de l'écran du téléphone (le lot G avait exclu « Aujourd'hui ») ;
l'heure d'une carte chevauche son texte à 390 et à 360 px ; des noms de
jardins coupés ; des blocs étirés sur ordinateur.

**Contrat** : `docs/aujourdhui-liens-contract.md` (D-308). Affichage seul :
aucun calcul, aucune donnée, aucune migration. Six PR de code, une à la
fois, en Opus 5.5 · Élevé :

- L1. Les quatre tuiles mènent à leur menu, avec un mot d'action écrit ;
  deux textes corrigés.
- L2. Les lignes de « Eau de la semaine », de « Réserve du sol » et les
  cuves d'« Eau disponible » mènent à leur page ; les liens d'en-tête
  restent visibles sur le téléphone.
- L3. Les autres liens : jour en alerte, ligne à jour de « Fiabilité du
  calcul », « Plan calculé … », état vide, « Valider au planning ».
- L4. La réponse d'un geste s'écrit sous le bouton pressé.
- L5. La mise en page : blocs étirés, heure qui chevauche, noms coupés.
- L6. Sur le téléphone, « Votre journée » passe avant les tuiles : change
  la précision T5 du contrat de la page ; option recommandée, que le
  porteur peut refuser avant le code de L6.

**L1 codée le 24 novembre 2026** (PR 1 sur 6, D-310, F757 et F758), en
Opus 5.5 · Élevé : chaque tuile entière est un lien vers « Objectifs et
besoins », le mot d'action écrit en bas avec un chevron (« Modifier les
objectifs » ou « Poser un objectif », « Noter une pluie mesurée » ou « Voir
jour par jour » pour une ferme toute sous abri, « Voir par planche » ou
« Voir ce qui manque », « Voir jour par jour ») ; « rien aujourd'hui » au
lieu de « dont 0 m³ aujourd'hui » ; « 7 planches sur 10 ont un objectif ».
Tests du domaine (`tests/aujourdhui-liens.test.ts`) ; parcours P30 étendu
aux deux largeurs.

**L2 codée le 24 novembre 2026** (PR 2 sur 6, D-311, F759 et F760), en
Opus 5.5 · Élevé : chaque ligne de « Eau de la semaine » mène au tableau
des besoins (la ferme) ou au pli de son jardin, par une ancre nouvelle
`besoin-jardin-<jardin>` qui s'ouvre quand l'adresse la vise ; chaque ligne
de « Réserve du sol » au pli de son jardin sur « Réserve du sol », même
« inconnue » ; « Eau disponible » gagne le lien « Ressources et pompes »,
chaque cuve mène à sa carte, chaque ressource limitée à la liste des
ressources (F759). Chaque lien porte la phrase écrite pour un lecteur
d'écran, le dessin lui reste caché ; 44 px au téléphone. Sous 620 px, le
lien d'en-tête d'un bloc passe en bas, sur toute la largeur (F760). Tests
du domaine ; parcours P29 et P30 étendus aux deux largeurs.

**L3 codée le 24 novembre 2026** (PR 3 sur 6, D-312, F761 et F762), en
Opus 5.5 · Élevé : un jour en alerte de « Gel ou chaleur » est un lien
entier vers la page de son alerte, « Voir l’alerte » écrit dessous (le gel
des cultures d'abord quand les deux sont annoncés, F761) ; une ligne à jour
de « Fiabilité du calcul » mène à la page où vit sa donnée (sans viser une
réserve ou un jardin, F762) ; « Plan calculé … » mène au planning ; l'état
vide de « Votre journée » propose « Voir le planning de la semaine » ou
« Planifier un arrosage » selon les cases cochées ; une carte « À valider »
dit « Valider au planning ». 44 px au téléphone. Tests du domaine ;
parcours P29 étendu aux deux largeurs.

**L4 codée le 24 novembre 2026** (PR 4 sur 6, D-313, F764 et F765), en
Opus 5.5 · Élevé : la réponse de « Démarrer maintenant », « Reprendre le
reliquat », « Fait comme prévu », « Tout est fait », « Recalculer » et
« Recalculer le plan » s'écrit sous le bouton pressé, par `ActionReply`, et
entre dans l'écran ; une carte démarrée garde sa réponse en passant « En
cours » ; une carte partie la laisse en tête de « Votre journée » (F764) ;
`ActionReply` gagne un lien et une liste facultatifs (F765). Les deux
paragraphes de tête disparaissent. Parcours P29, P30 et P38 étendus aux
deux largeurs.

**L5 codée le 24 novembre 2026** (PR 5 sur 6, D-314, F766), en Opus 5.5 ·
Élevé : un bloc étiré garde son contenu en haut (la rangée de titre
d'« Eau disponible » passe de 705 à 44 px à 1440 px) ; au téléphone,
l'heure d'une carte prend sa place et ne touche plus son texte ; une ligne
des jauges passe sur une colonne, le nom en entier, la barre puis le
chiffre dessous (F766). Prouvé par mesures dans P30, avec contre-épreuve.

**L6 codée le 24 novembre 2026** (PR 6 sur 6, D-315, F767 et F768), en
Opus 5.5 · Élevé : sous 620 px, « Votre journée », avec « Gel ou chaleur »
qui partage sa rangée (F767), passe juste après l'en-tête, avant les
tuiles, toujours ; le DOM suit l'ordre affiché, et deux règles `order`
évitent un saut au premier dessin (F768). Change la précision T5 du
contrat de la page, au téléphone seulement. Parcours P30 étendu aux deux
largeurs. **Les six PR du chantier sont codées.**

## 6 decies. Extension — Objectif automatique sur l'ET0 (🟡 question 5 répondue le 24 novembre 2026, O1 à O4 en ligne)

**Demande du porteur, 24 novembre 2026, 13 h 25** : un bouton pour régler
par défaut les objectifs de la semaine sur l'ET0, modifiables au besoin.

**Ses quatre choix du jour**, sur cartes de décision (D-309) : l'objectif
suit l'ET0 tout seul, contre la recommandation de l'assistant (13 h 30) ;
il est mis à jour chaque matin (13 h 32) ; sous abri, l'ET0 est multipliée
par le K_abri de l'abri (13 h 33) ; quand le besoin de la culture est
connu, c'est lui qui sert, sinon l'ET0 (13 h 35). Deux garde-fous de
l'assistant : le réglage est éteint tant que la ferme ne l'allume pas, et
un objectif saisi passe toujours avant.

**Ce que cela change.** D-010 (l'ET0 est une information) et D-045 (le
besoin par culture est un objectif proposé) gagnent une exception ; D-054
avait écarté ce mode le 31 octobre 2026, à reconsidérer « après une saison
de comparaison ». La contradiction a été signalée au porteur (question 5,
24 novembre à 13 h 43) : **il a maintenu son choix le jour même à
18 h 46** (« Maintenir, éteint par défaut »), qui remplace D-054.

**Contrat** : `docs/objectif-automatique-contract.md`. Quatre PR de code,
une à la fois, après la section 6 nonies :

- O1. La règle : la valeur du jour et la somme de la semaine, sans écran
  ni stockage ; corrige `AGENTS.md` et les contrats qui portent D-010 et
  D-045.
- O2. Le réglage par ferme, daté, et tous les lecteurs de l'objectif ; une
  migration ; tests à deux fermes.
- O3. Les semaines closes : leur objectif automatique est enregistré et
  l'historique ne bouge plus.
- O4. Les écrans : le réglage dans « Objectifs de la semaine », l'origine
  de l'objectif dite partout.

Opus 5.5 · Max pour O1 à O3 (règle du besoin, persistance, planificateur),
Opus 5.5 · Élevé pour O4.

**O1 codée le 24 novembre 2026** (PR 1 sur 4, D-316, F769 à F773), en
Opus 5.5 · Max : la règle vit dans `lib/domain/automatic-objective.ts` et
`objectiveForBed` la compose avec les objectifs saisis, jour par jour ; un
jour sans objectif saisi, réglage allumé, prend l'ETM du jour, 0 sans
culture, sinon l'ET0 × K_abri sous abri ; un jour sans ET0 n'a pas de
valeur et se nomme ; la fonction dit l'origine et le détail des jours.
Cinq précisions tranchées en codant (contrat, section 8) : jardin à
classer, plan de culture non lu, valeur hors bornes, semaine sans culture
lue sur sept jours, jour du geste en heure de Paris. `AGENTS.md` et les
contrats qui portent D-010 et D-045 corrigés. Aucun lecteur ne l'appelle
encore : rien ne change pour aucune ferme. Tests : les douze cas du
contrat (`tests/objectif-automatique.test.ts`). Reste O2 à O4. **En ligne
le 24 novembre 2026 à 20 h 15** (#198).

**O2 codée le 24 novembre 2026** (PR 2 sur 4, D-317, F774 à F781), en
Opus 5.5 · Max : le réglage est gardé par ferme, geste par geste
(migration 0047, `irrigation_automatic_objective_revisions`), écrit au
journal des modifications ; un geste sans changement n'écrit rien ; il rend
la faisabilité à refaire. Chaque lecteur de l'objectif reçoit la source
automatique, lue une fois (`lib/services/automatic-objective-source.ts`) :
le besoin, et par lui le planning, la faisabilité et « Aujourd'hui » ;
l'aide du formulaire d'irrigation ; les fiches d'une planche et d'une
série ; l'écart entre prévu et réel ; l'historique et les séries, qui
comptent à part un jour sans valeur automatique, jamais pour zéro.
L'objectif restant d'une série devient inconnu au-delà de la prévision.
Coût mesuré sur une ferme fictive de 300 planches (section 9 du contrat,
F781) : allumé, l'historique de la saison passe de 44 à 457 ms, après une
correction qui l'a divisé par trois. Aucun écran ne l'allume encore : rien
ne change pour aucune ferme. Tests à deux fermes
(`tests/db/objectif-automatique-reglage.test.ts`). Reste O3 et O4.
**En ligne le 24 novembre 2026 à 21 h 15** (#199).

**O3 codée le 24 novembre 2026** (PR 3 sur 4, D-318, F782 à F788), en
Opus 5.5 · Max : une semaine finie ne bouge plus. Chaque matin, juste
après l'ETM du matin, la tâche du matin enregistre l'objectif automatique
de chaque semaine close où le réglage était allumé au moins un jour
(migration 0048, `irrigation_automatic_objective_weeks`) : une ligne par
planche, avec ses jours, leur valeur et la nature de leur ET0, jamais
réécrite. Les lecteurs la lisent par la source automatique : relire la
météo, corriger un Kc ou un stade ne change plus une semaine close. Une
semaine close pas encore enregistrée (le lundi avant la tâche, un matin
manqué) se relit et se dit provisoire dans l'historique ; le matin suivant
la rattrape, au plus huit semaines par ferme et par matin. Une étape
« objectif automatique » s'ajoute au compte rendu du calcul du matin.
Coût mesuré sur la même ferme fictive de 300 planches (section 10 du
contrat, F788) : semaines closes enregistrées, l'historique de la saison
passe de 469 à 297 ms. Aucun écran ne l'allume encore : rien ne s'écrit,
rien ne change pour aucune ferme. Tests à deux fermes
(`tests/db/objectif-automatique-semaines-closes.test.ts`). Reste O4.
**O3 en ligne le 24 novembre 2026 à 22 h 36** : #201 fusionnée à 22 h 02, run 45486987409, les cinq jobs verts ; migration 0048 appliquée en production et sur la démonstration.

**O4 codée le 24 novembre 2026** (PR 4 sur 4, D-319, F789 à F796), en
Opus 5.5 · Élevé : les écrans. Le réglage « Objectif automatique » se voit
et s'allume dans le volet « Objectifs hebdomadaires » de « Objectifs et
besoins », avec la phrase du contrat ; son geste s'écrit au journal et
recalcule le plan comme un objectif saisi. Allumé, le volet compte les
planches qui gardent un objectif saisi et propose « Vider les objectifs »,
le geste existant. L'origine de l'objectif se dit dans le tableau des
besoins (avec la bulle « D'où vient cet objectif ? » : jours, base, natures
d'ET0, jours sans valeur, clôture de la semaine), la fiche du besoin de la
culture, « Aujourd'hui » (tuile et lignes), le planning (raison d'une
suggestion) et l'historique. Une planche dont l'objectif suit déjà la
culture ne propose plus « Adopter la proposition ». « Fiabilité du calcul »
gagne une sixième donnée, « Objectif automatique », suivie réglage allumé
seulement : les jours sans ET0 de la semaine, avec un lien vers la météo.
Réglage éteint, aucun écran ne change. Tests à deux fermes
(`tests/db/objectif-automatique-ecrans.test.ts`), parcours P58 aux deux
largeurs. La ligne 30 est codée en entier.
**O4 en ligne le 24 novembre 2026 à 23 h 37** : #203 fusionnée à 23 h 12, run 45498654145, les cinq jobs verts ; aucune migration (« No migrations to apply » en production et sur la démonstration).

## 6 undecies. Extension — Heures de silence des notifications (🟡 contrat écrit le 24 novembre 2026, H1 à H3 en ligne le 25 novembre 2026)

**Origine.** Idée rangée sans engagement le 7 novembre 2026 (section 6 ter,
D-065). Le porteur demande son contrat le 24 novembre 2026 à 20 h 24 et
dit de répondre soi-même à toutes les questions par les options
recommandées.

**Contrat** : `docs/heures-de-silence-contract.md` (D-320). Une plage de nuit
par ferme (début de 20 h à 23 h 45, fin de 4 h à 9 h, heure de Paris),
**éteinte tant que la ferme ne l'allume pas**, 22 h à 6 h proposée. Dans la
plage : la fin d'un arrosage démarré passe toujours ; les alertes de gel
passent tant que leur case est cochée (par défaut) ; le message du matin, le
retard d'une irrigation planifiée et les autres alertes sont **retenus** et
partent à la fin de la plage ; le rappel du soir qui tombe dans la plage ne
part pas ; la veille de l'exploitant est hors de la règle. Le **Worker de
notification ne change pas** (une retenue est une alarme à échéance) : aucun
déclencheur, aucun coût. Le suivi des alertes non délivrées (C2, C3) ne
compte pas une alerte retenue.

**Choix faits par l'assistant** (dix, contrat section 2) : aucun n'est un
budget ni une question agronomique réservée. Le seul qui touche à
l'urgence pour les cultures (le gel passe) est pris du côté prudent et se
renverse d'un mot avant le code.

**Trois PR de code, une à la fois, après O4** : H1, la règle et le réglage
(une migration additive sur `irrigation_phone_notice_settings`) ; H2, les
cinq envoyeurs et le suivi ; H3, l'écran. Opus 5.5 · Max pour H1 et H2,
Opus 5.5 · Élevé pour H3. Recette réelle sur le téléphone du porteur, jamais
sans son accord.

**H1 codée le 24 novembre 2026** (PR 1 sur 3, D-321, F797 à F802), en
Opus 5.5 · Max : la règle vit dans `lib/domain/notification-quiet-hours.ts`.
Pour une notification et l'instant où elle partirait (l'échéance d'une
alarme programmée d'avance), avec le réglage de sa ferme, elle dit si elle
part, si elle est retenue jusqu'à la fin de la plage, ou si elle ne part
pas (le rappel du soir) ; la fin et la borne de treize heures se prennent
sur l'horloge de Paris, sans défaut la nuit du changement d'heure. Une
seule fonction compose l'identifiant d'une retenue, propre à l'espace. Le
réglage s'ajoute à `irrigation_phone_notice_settings` (migration 0049,
quatre colonnes vides lues pour leurs défauts), sous une contrainte des
bornes au quart d'heure ; le service refuse un réglage hors des bornes
avant toute écriture et passe par le journal des modifications ; un
réglage corrompu se lit tel quel et la règle l'ignore comme éteint, en
disant le défaut. Six précisions tranchées en codant (section 11 du
contrat). Aucun envoyeur ne lit encore la règle et aucun écran ne
l'allume : rien ne change pour aucune ferme. Tests à deux fermes
(`tests/db/heures-de-silence.test.ts`) ; contre-épreuve de trente-cinq
altérations. Fusion après la mise en ligne d'O4 (24 novembre 2026,
23 h 37).
**H1 en ligne le 25 novembre 2026 à 5 h 56** : #202 fusionnée à 5 h 28, run 45547072540, les cinq jobs verts ; migration 0049 appliquée en production et sur la démonstration (démonstration à 5 h 57).

**H2 codée le 24 novembre 2026** (PR 2 sur 3, D-324, F803 à F809), en
Opus 5.5 · Max : les cinq envoyeurs lisent la règle, chacun avec le
réglage de sa ferme, à l'instant où sa notification partirait. Une alerte
météo ou par culture retenue part par une alarme du Worker propre à
l'espace et à son étiquette, à la fin de la plage, même texte ; elle est
enregistrée à son heure, « envoyée », avec la fin de sa retenue (migration
0050, une colonne vide par table d'alertes), et l'historique dit « Retenue
jusqu'à 6 h (heures de silence) », puis « Envoyée à 6 h, à la fin des
heures de silence ». Le message du matin et le retard d'une irrigation
planifiée gardent leur alarme, à échéance de la fin de la plage ; le
retard se juge à son échéance. Le rappel du soir qui tombe dans la plage
ne part pas et ne compte pas la ferme en panne. Une retenue refusée part
tout de suite, un réglage illisible ne retient rien, et l'incident se dit
sans nom. Le Worker ne disant pas ce que devient une alarme, une retenue
gardée compte comme envoyée (F745) : le suivi C2/C3 ne la compte jamais
non délivrée, et le scénario 15 n'est pas tenu (limite dite, F804). Sept
précisions tranchées en codant (section 12 du contrat), dont deux pour
H3 : l'avertissement du rappel du soir juge l'heure réelle de son passage,
et l'enregistrement du réglage reprogrammera les retards à venir. Aucun
écran n'allume encore la plage : rien ne change pour aucune ferme. Tests
à deux fermes et Worker simulé (`tests/db/heures-de-silence-alertes.test.ts`,
`tests/db/heures-de-silence-messages.test.ts`) ; contre-épreuve de
quarante altérations. Fusion après H1.
**H2 en ligne le 25 novembre 2026 à 7 h 03** : #207 fusionnée à 6 h 31, run 45554215207, les cinq jobs verts ; migration 0050 appliquée en production et sur la démonstration (démonstration à 7 h 04).

**H3 codée le 25 novembre 2026** (PR 3 sur 3, D-326, F817 à F821), en
Opus 5.5 · Élevé : dans « Réglages », le pli « Messages de la ferme »
porte la case « Heures de silence », pour toute ferme qui reçoit des
notifications, hors démonstration ; allumée, le début (20 h à 23 h 45), la
fin (4 h à 9 h) et la case « Laisser passer les alertes de gel », chaque
geste enregistré aussitôt, les quatre valeurs ensemble ; éteinte, les
heures se cachent et sont gardées. Une phrase dit ce qui passe toujours et
ce qui attend ; trois avertissements, sans bloquer : le rappel du soir qui
ne partira pas, jugé au premier passage horaire qui suit son heure (F806,
F819), relu sans recharger quand son heure change ; la plage qui vaut pour
tous les téléphones de la ferme ; la dernière alerte partie tout de suite
sans trouver d'appareil (F818 : le Worker ne dit pas combien d'appareils
une ferme a). La ligne du pli dit « Silence de 22 h à 6 h. » ; l'ancre
`#heures-de-silence` ouvre le pli. L'enregistrement reprogramme les
retards d'irrigation encore à venir de la ferme (F807, F820) ; un retard
qui n'a pas pu suivre le dit sans défaire le réglage. Tests à deux fermes
et Worker simulé (`tests/db/heures-de-silence-ecran.test.ts`), tests du
domaine (`tests/heures-de-silence-ecran.test.ts`), parcours P60 aux deux
largeurs ; contre-épreuve de trente altérations. La ligne 31 est codée en
entier. Fusion après H2.
**H3 en ligne le 25 novembre 2026 à 11 h 10** : #208 fusionnée à 10 h 37, run 45587141459, les cinq jobs verts ; aucune migration ; démonstration à 11 h 11. La ligne 31 est en ligne en entier.

## 6 duodecies. Correctif — Lenteur du module (🟡 ouvert le 24 novembre 2026, N1 à N3 en ligne)

**Constat du porteur, 24 novembre 2026 à 22 h 33** : « Le logiciel rame »,
au téléphone (application installée le matin, D-302) comme à l'ordinateur ;
« l'ouverture, c'est le pire, ensuite le moindre changement de page ».

**Mesures** (`docs/lenteur-du-module-contract.md`, section 2), sur une copie
locale, sans toucher la ferme réelle ni Cloudflare : les PR du jour ne
changent presque rien (175 lectures de la base pour ouvrir « Aujourd'hui »
contre 173 avant) ; trois freins anciens : chaque clic du menu recharge
toute l'application ; l'ouverture charge deux pages de suite ; le serveur
relit la base trop souvent (49 fois le même identifiant d'espace pour
« Aujourd'hui »).

**Les trois corrections**, une PR chacune :

- **N1. Le menu sans rechargement — en ligne le 25 novembre 2026 à 2 h 45**
  (D-322, parcours P59) : les liens du menu passent par le routeur de
  l'application, sans rien demander d'avance ; chaque page calculée une fois
  par requête ; un menu neuf à chaque page, le clavier repart du contenu.
  Opus 5.5 · Élevé. #204 fusionnée le 25 novembre 2026 à 2 h 11, run
  45523929120, les cinq jobs verts (production 2 h 45, démonstration 2 h 46).
- **N2. L'ouverture directe — en ligne le 25 novembre 2026 à 4 h 42** (D-323) :
  `/irrigation` sans ancre, l'adresse de départ de l'application installée,
  mène à la page d'arrivée par un script lu avec la page, sans attendre les
  scripts du module ; une ancre d'ancienne notification garde sa conduite.
  Opus 5.5 · Élevé. #206 fusionnée le 25 novembre 2026 à 4 h 11, run
  45538289955, les cinq jobs verts (production 4 h 42, démonstration 4 h 43 ;
  aucune migration).
- **N3. L'identifiant de l'espace lu une fois par requête — en ligne le
  25 novembre 2026 à 3 h 36** (#205 fusionnée à 3 h 04, run 45530280168, les
  cinq jobs verts ; démonstration à 3 h 36) (D-325, F810 à F816, contrat de la tranche 4, section
  5 sexies) : pendant une requête, l'espace d'une personne et d'une ferme,
  le choix des fonctionnalités, l'accueil et la préférence météo ne se
  lisent qu'une fois ; la mémoire naît et meurt avec la requête
  (`cacheForRequest` de vinext), rangée par la personne et la ferme
  ensemble, vidée par toute écriture. Mesuré en local, 20 ms ajoutées à
  chaque lecture : « Aujourd'hui » passe de 176 à 98 lectures de la base
  (l'espace, de 58 à 2), de 1,25 s à 0,72 s. Opus 5.5 · Max (résolution de
  l'espace d'une ferme, isolation).

La mesure sur le téléphone réel du porteur, dans son Chrome, reste à faire
sur son accord ; elle dira la part de chaque frein.

## 6 terdecies. Chantier — Simplifier l'usage du module (🟡 six lots retenus le 25 novembre 2026, S1 codé : PR 1, 2, 3 et 3 bis ; S2 codé : PR 1 à 5 ; S3 codé : PR 1 à 4 ; S5 codé et en ligne : PR 1 à 3 ; budget de hauteur tenu, D-342 ; S4 codé et en ligne : PR 1 à 4 ; S6 codé : PR 1 à 4)

**Origine.** Le 25 novembre 2026 à 9 h 26, le porteur : « le logiciel, d'une
manière générale, est très complexe à utiliser ; il faudrait le simplifier ».
Diagnostic sans code ni PR (exceptionnellement en Fable, à sa demande
expresse, pour ce travail seulement ; l'interdit de D-055 tient pour tout le
reste) : `/mnt/project-files/audit-ergonomie/diagnostic-simplicite-2026-11-25.md`
et dix maquettes de téléphone
(https://claude.ai/artifact/CTM7RxB6X4UgMTHKsaha8F). Mesuré sur la
démonstration puis, à 11 h 55 et en lecture seule, sur la ferme réelle.

**Sept causes.** Rangé par type de donnée (treize pages au même rang, le
matin traverse trois écrans) ; tout au même niveau (« Aujourd'hui » : 5 123 px,
792 mots, 66 chiffres sur la ferme réelle) ; les mots du calcul ; les
réglages à quatre endroits ; une première ouverture à onze cases sans chemin
ensuite ; un chapeau d'un tiers d'écran ; un même chiffre qui change d'une
page à l'autre.

**Proposition retenue** : trois endroits (Aujourd'hui, Semaine, Ma ferme) et
un « + » pour les trois gestes sans réflexion ; deux niveaux (une phrase, un
bouton, trois chiffres ; le calcul derrière « Comprendre ce chiffre ») ; un
chemin (trois façons de commencer, une mise en route en cinq étapes). Aucun
calcul changé, aucune règle d'agronomie, aucune fonction retirée.

**Les quatre choix du porteur** (cartes de décision, 25 novembre 2026,
11 h 59 à 12 h 01) : 1, les trois endroits ; 2, valider, démarrer et
terminer un arrosage depuis sa carte d'« Aujourd'hui », un seul bouton qui
change de nom (**change le contrat `docs/aujourdhui-tableau-de-bord-contract.md`
et la règle « une proposition se valide au planning »**) ; 3, trois façons
de commencer à la place des onze cases, les onze restant dans « Ma ferme »
(**change l'écran de bienvenue du contrat 3.8**,
`docs/feature-selection-contract.md`) ; 4, les mots du tableau tels que
proposés et le lot S1 en premier. Il demande ensuite que les lots
s'enchaînent sans nouveau « vas-y ».

**Les six lots**, dans l'ordre. Chacun : un contrat avant le code, une PR
par point, registres dans la même PR. Le nom « S1 » est celui de la
simplification ; il ne se confond pas avec « S1 — Style un peu plus joli »
de la section 5 sexies (close).

| Lot | Contenu | Touche un contrat validé | Contrat | Code : modèle · effort |
| --- | --- | --- | --- | --- |
| S1 · Le chapeau et les mots | chapeau d'une ligne, explications fixes dans le « ? », saison là où elle sert, les mots du tableau, un seul objectif partout | non | **écrit le 25 novembre 2026**, `docs/simplification-s1-contract.md` ; Sonnet 5.5 · Moyen | Opus 5.5 · Élevé |
| S2 · « Aujourd'hui » où l'on fait tout | un bouton qui change de nom (Valider, Démarrer, Terminer) ; l'arrosage à rattraper ; noter la pluie d'un geste ; page raccourcie à l'essentiel | oui : « Aujourd'hui » | **écrit le 25 novembre 2026**, `docs/simplification-s2-contract.md` (cinq PR) ; Sonnet 5.5 · Moyen | Opus 5.5 · Élevé |
| S3 · Trois endroits | barre du bas « Aujourd'hui · Semaine · + · Ma ferme », menu de l'ordinateur, « Ma ferme » en fiches ; anciennes adresses et notifications gardées | oui : menu et barre du téléphone | **écrit le 25 novembre 2026**, `docs/simplification-s3-contract.md` (quatre PR) ; Sonnet 5.5 · Moyen | Opus 5.5 · Très élevé |
| S5 · Arroser en trois champs | « où, combien, démarrer » ; pompe, note et reste derrière « Plus d'options » ; trois PR : « Arroser maintenant », « Planifier » et « Déjà fait » sur le même squelette, l'entrée et les mots (solde les deux dettes de S2) | non : des mots et une mise en page, aucune règle (le contrat 3.8 et l'écran de bienvenue sont à S6) | **écrit le 25 novembre 2026**, `docs/simplification-s5-contract.md` ; Sonnet 5.5 · Moyen | Opus 5.5 · Élevé |
| S4 · La semaine sur une page | planning, objectifs et cumuls réunis, le détail du calcul derrière un geste ; quatre PR : la page et ses deux vues (la semaine, les cumuls), le premier niveau (phrase, bilan, jour par jour, jardin par jardin), les gestes, les liens et les contrats ; les trois anciennes adresses gardées | oui : planning, besoins, historique, et la bande de S3 | **écrit le 25 novembre 2026**, `docs/simplification-s4-contract.md` ; Sonnet 5.5 · Moyen | Opus 5.5 · Très élevé |
| S6 · Mise en route guidée | trois façons de commencer ; cinq étapes dans « Ma ferme » ; les chiffres d'état des fiches ; quatre PR : les trois façons et la migration additive (deux colonnes), la mise en route, les lignes d'état des fiches, les visites et les contrats | oui : bienvenue (3.8), et le bandeau « À finir » sur « Ma ferme » | **écrit le 25 novembre 2026**, `docs/simplification-s6-contract.md` ; Sonnet 5.5 · Moyen | Opus 5.5 · Très élevé |

**Pourquoi ces réglages** (grille, quatre critères, jamais Fable). Aucun lot
ne touche une règle d'agronomie ni l'isolation des fermes : ce sont des
écrans sous contrat écrit, que les tests et la CI jugent, donc **Opus 5.5 ·
Élevé** (quatrième cas, comme O4, H3 et les lots G à K). S3, S4 et S6
refondent l'organisation de tout le module (menu, trois pages en une,
écran de première ouverture et état de mise en route par ferme) : contexte
étendu, donc **Opus 5.5 · Très élevé** (troisième cas). S2 reste en Élevé :
elle réutilise les actions existantes (valider, démarrer, terminer) ; son
contrat dit pourquoi elle ne change aucune règle, et le passage en Très élevé
se décide à son contrat si elle en change une. Une correction de calcul
trouvée en chemin (point S1-O1) se fait en Opus 5.5 · Max, dans sa PR à part.

**Ordre et enchaînement.** S1, S2, S3, S5, S4, S6 (S6 peut passer devant si
le pilote démarre avant ; l'accès d'OTF reste le seul blocage du pilote).
Un seul chantier de code à la fois ; le contrat du lot suivant s'écrit
pendant que le code du lot en cours avance. Avant S3 et S4, le diagnostic
conseille de montrer les maquettes au premier volontaire du pilote avec cinq
tâches (« que devez-vous arroser ce matin ? », « lancez cet arrosage »,
« notez 8 mm de pluie », « votre semaine est-elle bonne ? », « vous avez
changé un goutte-à-goutte, où le dites-vous ? ») ; cette étape dépend du
porteur et ne bloque pas S1, S2 ni S5.

**À prévoir dans le contrat de S2 (fait, section 4 du contrat).** L'arrosage **« à rattraper »** (prévu
hier, non fait), vu sur la ferme réelle et absent des maquettes : la carte
proposée doit le porter, avec « C'est fait » et « Je le fais maintenant ». Les
états rares (pénurie, gel, restriction d'eau, météo indisponible) sont à
dessiner dans les contrats des lots, la pénurie l'étant déjà sur
« Aujourd'hui ».

**Point à examiner (S1-O1), cause établie le 25 novembre 2026 par la PR 3 (contrat, section 9.6 ; D-328, D-329).** Sur la ferme réelle, le
25 novembre 2026 à 11 h 55, la ligne de résumé d'« Objectifs et besoins »
dit « objectif 2,7 mm · irrigué 2,8 mm » quand « Aujourd'hui » dit 5,2 mm et
2,1 mm d'irrigation, et « Historique » 5,2 mm, la même semaine. Piste :
deux façons de faire la moyenne entre les jardins. Rien n'a été enquêté ;
la PR 3 du lot S1 l'établit d'abord (contrat, section 5).

**Avancement.**

- **S1, contrat écrit le 25 novembre 2026** (D-327, D-328 ; en ligne à 13 h 22, #209) : trois PR, le
  chapeau d'une ligne, les mots, un seul objectif ; Opus 5.5 · Élevé.
  **PR 1 codée le 25 novembre 2026** (D-328, F829 à F831), **en ligne à
  14 h 06** (#210) : le chapeau
  tient en une ligne ; la ligne de lecture d'Ouvre ta ferme ne se montre
  que si la lecture a échoué ou date de plus de 24 heures, « Actualiser »
  est dans le menu du compte ; « Arrosages » ne propose plus la saison ;
  dix explications fixes de tête de page sont dans le « ? », les mises en
  garde sur le gel restent ; au téléphone, le premier bloc utile de chaque
  page monte de 44 à 147 px et passe sous 400 px (contrat, section 9).
  Parcours P61. **PR 2 codée le même jour** (D-328, F832 à F837), **en ligne à
  16 h 26** (#212) : les
  mots du tableau au premier niveau (« Eau visée cette semaine », « Il
  manque encore », « Ce qu'il reste à arroser », « Y a-t-il assez d'eau ? »,
  « Eau utilisable », « Soif de la semaine », « À quelle culture ressemble
  cette espèce ? », « Heures où l'on n'arrose pas », « Ce qui reste d'un
  arrosage arrêté »…), pris dans un seul module du domaine ; le mot du
  calcul reste dans le « ? » et le détail ; un test de garde, avec les
  endroits permis et leur raison ; l'écran de bienvenue et la visite guidée
  avec les mêmes mots ; noms du menu inchangés (relevé : contrat, section
  9.4). **PR 3 codée le même jour** (D-328) : la cause de S1-O1 établie
  dans le code, la première issue du contrat (un autre périmètre, pas une
  erreur de calcul : « Objectifs et besoins » montrait l'objectif « Toute
  la ferme » saisi) ; un seul calcul et une seule phrase de l'objectif de la
  ferme (`lib/domain/farm-objective.ts`, « 5,2 mm visés, ferme entière »)
  pour « Aujourd'hui » et « Objectifs et besoins » (contrat, section 9.6).
  **L'Historique compte comme « Aujourd'hui »**, décision du porteur du
  25 novembre 2026 (D-329, remplace D-036 sur ce point) : **PR 3 bis codée
  le même jour**, à part, en Opus 5.5 · Max (contrat, sections 5 bis et
  9.7). L'objectif d'une période, par lieu comme par série, est la moyenne
  sur les seules planches qui en ont un (`farmObjective`, la fonction de la
  PR 3), et la carte « Objectif » dit combien en ont un ; l'écart compare cet
  objectif à l'eau de ces mêmes planches (« Eau reçue par ces 7 planches :
  12,4 mm ») ; quand chaque planche a un objectif, rien ne change. Sur la
  démonstration, la Ferme des Trois Noues passe de 16,5 à 23,4 mm au début
  de l'été, le chiffre d'« Aujourd'hui ». Tests à deux fermes (domaine,
  séries, base de données), démonstration rejouée, parcours P61 étendu,
  contre-épreuve.
- **S2, contrat écrit le 25 novembre 2026** (`docs/simplification-s2-contract.md`) :
  cinq PR, valider et démarrer, terminer et reprendre, l'arrosage à
  rattraper (deux boutons : « Je le fais maintenant » et « C'est fait »),
  noter la pluie, la page à l'essentiel (un pli « Le détail ») ; Opus 5.5 ·
  Élevé. Aucun code ; le code de S1 est fini, S2 peut commencer.
- **S6, contrat écrit le 25 novembre 2026** (`docs/simplification-s6-contract.md`,
  sans code) : à la première ouverture, trois façons de commencer (« Je note mes
  arrosages », « Le module me propose quoi arroser », « Tout ») à la place des
  onze cases, qui restent dans « Ma ferme » ; une carte « Mise en route » dans
  « Ma ferme » (jusqu'à cinq étapes, lues sur les données, rien confirmé à la
  place de la personne) ; les chiffres d'état des fiches, laissés par S3 ;
  quatre PR, Opus 5.5 · Très élevé. **Une seule migration, additive** (deux
  colonnes nullables, une ferme d'avant S6 n'a jamais de carte) ; aucun calcul,
  aucune fonction retirée. Écarts voulus avec la maquette, dits au porteur
  (pas d'étape choisie d'avance, le nombre d'étapes selon le choix, les noms des
  pages inchangés, deux fiches d'alertes). Attend S3 (la page « Ma ferme ») et
  S1 (l'objectif).
- **S2, PR 1 sur 5 codée le 25 novembre 2026** (D-330, F838 à F843 ; contrat
  `docs/simplification-s2-contract.md`, sections 3 et 5), en Opus 5.5 ·
  Élevé : la carte à un bouton pour une proposition du plan (« Valider »,
  « Démarrer tout de suite » dessous, « Autres choix » avec « Changer l'heure
  ou la dose » et « Pas à cette heure », confirmé) et pour une irrigation
  planifiée (« Démarrer », « Modifier ou annuler sur « Arrosages » » rangé).
  La règle est dans `lib/domain/today/card-action.ts` ; les gestes sont les
  actions du planning et d'« Arrosages », sans règle nouvelle ; « Démarrer
  tout de suite » valide puis démarre, et un démarrage refusé laisse
  l'arrosage validé et le dit. Tests du domaine et de la composition sur les
  vrais services, à deux fermes ; parcours P62.
- **S2, PR 2 sur 5 codée le 25 novembre 2026** (D-330, F844 à F849 ; contrat,
  sections 3 et 6), en Opus 5.5 · Élevé : la carte à un bouton pour ce qui
  coule ou attend d'être repris (« Terminer » par la fenêtre de fin
  d'« Arrosages » ouverte sur la page, « Mettre en pause » rangé,
  « Reprendre », « Reprendre ce qui reste »), le compte à rebours lu sur le
  minuteur. Tests du domaine et des vrais services, à deux fermes ; P62
  étendu, P38 suit.
- **S2, PR 3 sur 5 codée le 25 novembre 2026** (D-330, F850 à F853 ; contrat,
  section 4), en Opus 5.5 · Élevé : l'arrosage à rattraper pose la question
  (« Je le fais maintenant » et « C’est fait » de même taille, « Ne pas le
  faire » rangé et confirmé), par le démarrage, « Fait comme prévu » et
  l'annulation existants. Tests du domaine et des vrais services, à deux
  fermes ; P62 étendu.
- **S2, PR 4 sur 5 codée le 25 novembre 2026** (D-330, F854 à F859 ; contrat,
  section 7), en Opus 5.5 · Élevé : la fenêtre « Noter la pluie », composant
  partagé de `app/irrigation/`, ouverte de la tuile « Eau reçue » et de la
  ligne « Pluie réelle incomplète » ; hier par défaut, la mesure déjà notée
  dite, « Remplacer par » ; l'action existante, aucune règle de pluie
  changée. Tests du domaine et de la vraie base, à deux fermes ; P62 étendu.
- **S2, PR 5 sur 5 codée le 25 novembre 2026** (D-330, F860 à F867 ; contrat,
  sections 8 et 9), en Opus 5.5 · Élevé : la page à l'essentiel. Au premier
  niveau, la journée, « Gel ou chaleur » en alerte seulement, « La semaine » en
  une barre (la phrase de l'objectif de S1), une ligne « Calcul approximatif »,
  une ligne d'eau quand elle dit quelque chose ; le reste dans un pli fermé,
  « Le détail », qu'ouvrent les ancres existantes. Le même ordre à toutes les
  largeurs ; les pastilles quittent le téléphone. Choix du premier niveau dans
  `lib/domain/today/essential.ts`, aucune règle changée. P62 mesure le premier
  niveau à 390 px. Le code de S2 est fini.
- **S3, contrat écrit le 25 novembre 2026** (`docs/simplification-s3-contract.md`) :
  quatre PR, « Ma ferme » en fiches et la correspondance page → endroit, la
  barre du bas à trois endroits et le « + » (« Arroser maintenant », « Noter la
  pluie », « Noter un arrosage déjà fait ») avec la bande de la semaine et le
  retour, le menu de l'ordinateur, les liens et les visites ; Opus 5.5 · Très
  élevé. Aucune page ni adresse retirée, aucune question agronomique ;
  attend la fin du code de S2. L'essai des cinq tâches avec le premier
  volontaire est conseillé avant la mise en ligne de la PR 2, jamais
  bloquant pour le code.
- **S3, PR 1 sur 4 codée le 25 novembre 2026** (D-331, F868 à F875 ; contrat,
  sections 3 et 5), en Opus 5.5 · Très élevé, sur la branche de la PR 5 de
  S2 : chaque page rangée dans un endroit et un seul
  (`lib/domain/features/places.ts`), la page « Ma ferme » à
  `/irrigation/ma-ferme`, une fiche par page cochée (icône, nom, ligne fixe,
  « À faire » en orange quand l'accueil de la ferme attend une étape de la
  page), sans lecture de plus ; ajoutée à l'ancien menu au-dessus de
  Réglages. Tests du domaine sur les 235 choix de cases valides, parcours
  P63 aux deux largeurs.
- **S3, PR 2 sur 4 codée le 25 novembre 2026** (D-331, F876 à F884 ;
  contrat, sections 3.3, 3.4, 4, 4.1 et 5.1), sur la branche de la PR 1 :
  au téléphone et à la tablette, la barre du bas porte Aujourd'hui,
  Semaine, le « + » et Ma ferme, l'endroit de la page ouverte marqué ;
  « Plus » n'existe plus. Le « + » ouvre la feuille « Que voulez-vous
  faire ? » : « Arroser maintenant » et « Noter un arrosage déjà fait »
  ouvrent « Arrosages » sur leur formulaire (`?arroser=`), « Noter la
  pluie » y monte la fenêtre de S2 sans changer de page. La bande « La
  semaine » sous le titre des trois pages de la semaine, le retour « ‹ Ma
  ferme » sur les pages de « Ma ferme », « Tous les arrosages » en pied de
  « Votre journée ». Chaque page à deux touches au plus ; Ressources et
  Arrosages passent d'une à deux, Planning reste à une. Le menu de
  l'ordinateur ne change pas. Tests du domaine sur les 235 choix de cases,
  parcours P63 aux deux largeurs, mesures à 390 px dans la PR. Viennent la
  PR 3 (le menu de l'ordinateur) et la PR 4 (les liens et les visites).
- **S3, PR 3 sur 4 codée le 25 novembre 2026** (D-331, F885 à F889 ;
  contrat, section 6), sur la branche de la PR 2 : à l'ordinateur, le menu
  de gauche remplace « Arroser, Équiper, Surveiller » par les trois
  endroits, tous dépliés, de la même fonction que la barre ; en tête, le
  bouton « + Arroser ou noter », qui ouvre la même feuille que le « + » du
  téléphone, en boîte de dialogue au milieu de la page ; « Aujourd'hui »
  dans son encart, puis Arrosages ; le titre « Semaine », lien vers sa
  première page, puis ses trois pages, qui gardent le jour ouvert ; le
  titre « Ma ferme », lien vers ses fiches, puis ses pages, Réglages
  comprise. Le téléphone ne change pas. Tests du domaine sur les 235 choix
  de cases, parcours P63 à 1 440 px, mesures du menu dans la PR. Vient la
  PR 4 (les liens et les visites).
- **S3, PR 4 sur 4 codée le 25 novembre 2026** (D-331, F890 à F893 ;
  contrat, sections 2 et 9), sur la branche de la PR 3 : la visite guidée
  de la démonstration parle des trois endroits et du « + » (« Bienvenue »,
  étape « Trois endroits » ; « Le module à la carte », « Les endroits
  suivent vos cases »), sur le repère `menu`, la barre au téléphone, le
  menu à l'ordinateur ; le « ? » d'« Aujourd'hui » dit sa pastille « dans
  la barre du bas ou le menu » ; la charte du module, les contrats de la
  démonstration, de S1 et des parcours suivent. Aucun écran ne change.
  Test des phrases, parcours V1, V6 et P29 aux deux largeurs. **Le code de
  S3 est fini** ; **en ligne le 26 novembre 2026 à 6 h 58** (#225, run
  45761209624) : **S3 est en ligne en entier** (#220, #222, #223, #225).
- **S5, PR 1 sur 3 codée le 25 novembre 2026** (D-332, F894 à F901 ;
  contrat `docs/simplification-s5-contract.md`, sections 3 et 9.3), sur la
  branche de la PR 4 de S3 : l'onglet « Arroser maintenant » (le mot du
  « + ») a son premier niveau en trois champs. « 1. Où ? » : une case ronde
  par matériel prêt, rangée par jardin, son type et ses planches dessous
  (« Goutte-à-goutte · 3 planches », lues sur la couverture) ; au-delà de
  six, la liste déroulante groupée ; un seul matériel prêt, choisi d'office
  et dit ; le réglage seulement pour un matériel qui en a plusieurs.
  « 2. Combien de temps ? » : la durée en grand, « − » et « + » ronds de
  52 px de cinq en cinq (le premier « + » donne 30 min, plancher 5 min,
  plafond 744 h), les pastilles « 30 min », « 1 h » et « Conseillé : … »
  avec la dose du jour, choisie d'emblée, qui enregistre la même quantité
  en mm qu'avant ; sans dose, « — » et rien de choisi. Dessous, une
  phrase (« Soit 8 mm sur les 3 planches, et 470 L pris à « Bassin ». »,
  une fourchette quand les planches diffèrent, « Avec la pompe … » quand
  une pompe s'applique), le créneau protégé et la pompe dépassée au
  premier niveau, « Voir planche par planche ». Le bouton dit « Démarrer ·
  fin vers 10 h 50 », relu chaque minute, et la seule chose qui manque.
  « Plus d'options (pompe, note, saisir en mm) », fermé : « Saisir en
  mm » (la quantité au premier niveau, la durée en résultat, la planche
  de référence d'un asperseur), « Durée exacte », la pompe et l'origine,
  la note. « Planifier » et « Déjà réalisée » gardent leur formulaire
  jusqu'à la PR 2. Le formulaire a son propre fichier ; aucun calcul,
  aucune action serveur, aucune garde ne change. Tests du domaine et des
  écrans, parcours P64 aux deux largeurs (trois touches sans clavier
  d'aucun matériel choisi à l'arrosage en cours), P1 réécrit, P11, P24,
  P37, P38, P40 et P63 suivent. Le budget de hauteur du contrat (« Où ? »
  sous 400 px au téléphone) est mesuré, pas encore tenu : il dépend des
  onglets d'une ligne (PR 2) et de l'ordre de la page (PR 3), qui le
  vérifiera. **En ligne le 26 novembre 2026 à 8 h 10** (#227, run
  45768484391).
- **S5, PR 2 sur 3 codée le 25 novembre 2026** (D-333, F902 à F907 ;
  contrat, sections 4, 5 et 6), sur la branche de la PR 1 : « Planifier »
  et « Déjà fait » (le mot du « + », à la place de « Déjà réalisée »)
  prennent le squelette d'« Arroser maintenant ». « Planifier » : « 1. Où ? »,
  « 2. Quand ? », « 3. Combien de temps ? », le bouton « Planifier · demain
  à 6 h » (« le vendredi 27 », « le mardi 1er décembre ») ; « Déjà fait » :
  « 1. De quand à quand ? » avant « 2. Où ? » (le matériel posé à l'heure
  de début, règle 12), la durée lue des dates, la phrase de ce qui
  s'enregistrera, « Enregistrer cet arrosage » ; un matériel qui n'était
  pas posé à cette heure n'est plus coché, et c'est dit. Le seul matériel
  prêt est choisi d'office dans les trois onglets (S5-b). Au téléphone,
  les trois onglets sur une ligne de 44 px, sans leur phrase. L'ancien
  formulaire et l'encart « Résultat calculé » sont retirés ; l'Historique
  dit « Arroser maintenant » et « Déjà fait ». Aucun calcul, aucune
  action serveur, aucune garde ne change. Tests du domaine et des écrans,
  parcours P65 nouveau ; P2, P3, P31 et P37 réécrits, P4, P9, P11, P26,
  P30, P38, P57, P62 et P63 suivent. « C'est fait » sur « Arrosages »
  (section 6.1) reste à la PR 3, avec l'ordre de la page et le budget.
  **En ligne le 26 novembre 2026 à 9 h 31** (#228, run 45778899693).
- **S5, PR 3 sur 3 codée le 25 novembre 2026** (D-334, F908 à F915 ;
  contrat, sections 6.1, 7, 9.1 et 10), sur la branche de la PR 2 : la
  page « Arroser ou noter » suit l'ordre de la section 7 (l'en-cours, le
  formulaire, les alertes du téléphone dans tous leurs états, l'à-venir,
  le résumé) ; arrivé par le « + » (`?arroser=maintenant`, `?arroser=fait`,
  le nom posé par S3), un retour « ‹ Aujourd'hui » de 44 px ; après
  « Démarrer », la page reste et « Voir l'arrosage en cours sur
  Aujourd'hui » mène à la page ; « C'est fait » sur « Arrosages », la
  confirmation inchangée ; la visite guidée en trois blocs ; les contrats
  de la section 9.1 réécrits. « 1. Où ? » à 298 px au téléphone (603 px
  avant S5), sous 400 px dans P64. **Avec une irrigation en cours, le
  budget de 700 px n'est pas tenu** : 800 px, la carte en cours raccourcie
  au téléphone (1 011 px avant), sans rien en retirer (section 1) ; dette
  dite (F910). **Le code de S5 est fini.** **En ligne le 26 novembre 2026
  à 11 h 38** (#230, run 45796472386, les cinq jobs verts) : **S5 est en
  ligne en entier.** **Recette faite et conforme le 26 novembre 2026 vers
  11 h 45**, sur la démonstration dans le Chrome du porteur, avec son
  accord (dette F910 déjà dite, reprise par D-342).
- **S5, le budget de hauteur tenu, codé le 26 novembre 2026** (D-342,
  F996, F997 ; contrat, sections 7 et 13), sur le choix du porteur du même
  jour (reprendre F910), en Opus 5.5 · Élevé, depuis `main` après #230.
  Au téléphone, la carte de l'arrosage en cours se range plus serré : le
  nom à gauche du minuteur, l'état à droite du réglage, des marges plus
  courtes, le bloc « Irrigations en cours » sans cadre bleu ; « Fin
  estimée » dit l'heure seule le jour même, comme la carte d'« Aujourd'hui »
  (même fonction). Rien n'est retiré du premier niveau. « 1. Où ? » à
  653 px avec une irrigation en cours (800 px avant), sous le budget de
  700 px, que P64 borne désormais ; sans irrigation en cours, 298 px,
  inchangé ; l'ordinateur ne change pas. Aucun calcul, aucune action
  serveur, aucune garde ne change. **En ligne le 26 novembre 2026 à
  14 h 37** (#244, fusionnée à 13 h 57, run 45824529849) ; **recette
  conforme** le même jour vers 18 h 45, sur la démonstration : 630 px avec
  un arrosage en cours, 674 px par le « + », bandeau de la démonstration
  compris (825 px avant) ; consigné par B2.
- **S5, les millimètres d'abord, demandé par le porteur le 26 novembre 2026
  à 20 h 10 et codé le même jour** (D-354, F1087 à F1092 ; avenant au
  contrat, section 15), en Opus 5.5 · Élevé, le réglage de S5, depuis
  `main`. Dans « Arroser maintenant » et « Planifier », le deuxième bloc
  devient « Combien de mm ? » : le champ des millimètres, « Conseillé :
  *n* mm » avec une dose du jour, « soit *durée* » en résultat (la fonction
  existante, mode « Objectif en mm ») ; « Indiquez combien de mm
  apporter. » tant qu'il manque. Le réglage de durée de S5 est entier
  derrière « Saisir une durée », dans « Plus d'options » ; modifier une
  irrigation planifiée relit sa durée. « Déjà fait » ne change pas. Sans
  dose du jour, deux touches et la quantité au clavier (trois touches sans
  clavier avant, dit). Aucun calcul, aucune action serveur, aucune garde
  ne change ; aucune question agronomique. Tests ; P64 et P65 réécrits.
  **Fusionnée le 28 novembre 2026 à 12 h 38** (#258, dc83ae1), **en ligne
  à 13 h 34** (run 46140842075, cinq jobs verts), **recette conforme le
  même jour** (démonstration).
- **S4, contrat écrit le 25 novembre 2026** (`docs/simplification-s4-contract.md`,
  sans code) : une page « Semaine » (`/irrigation/semaine`) qui réunit le
  planning, « Objectifs et besoins » et « Historique et cumuls » ; quatre PR,
  la page et ses deux vues (la semaine, les cumuls), le premier niveau (une
  phrase, une barre, trois chiffres, « Jour par jour » avec « Valider »,
  « Jardin par jardin »), les gestes (« Comprendre ces chiffres », « Changer
  l'eau visée », « Noter la pluie »), les liens et les contrats ; tout le reste
  derrière « Le détail » ; les trois anciennes adresses gardées ; aucun
  calcul, aucune fonction retirée ; Opus 5.5 · Très élevé. Attend la fin du
  code de S3 et de S5.
- **S4, PR 1 sur 4 codée le 25 novembre 2026** (D-335, F916 à F922 ;
  contrat, sections 3, 7.4, 9 et 11), sur la branche de la PR 3 de S5 : la
  page « Semaine » (`/irrigation/semaine`) existe dès l'une des trois cases ;
  sa vue « La semaine » montre les blocs du planning puis des besoins, dans
  l'ordre d'avant et sans rien changer, sa vue « Les cumuls »
  (`?vue=cumuls`) l'historique ; la règle des vues et des sections dans
  `lib/domain/features/week-page.ts`. Le sélecteur des deux vues remplace
  la bande de S3, aux deux largeurs ; le menu de l'ordinateur nomme les
  deux vues (S4-m) ; la barre ouvre la page. Les trois anciennes adresses
  sont redirigées par le serveur (307), paramètres gardés, `vue=cumuls`
  pour l'historique, l'ancre gardée ; `legacyRedirect` mène à « Semaine ».
  Relevé des onze ancres de la section 7.4, `planning` posée,
  `series-water-title` qui ouvre « Par série ». Temps du serveur : 359 ms
  et 68 lectures pour « La semaine » (budget 394 ms), 120 ms pour « Les
  cumuls » ; le besoin par planche lu à l'ouverture, écart dit (F918).
  Parcours P66 ; P0, P22, P24, P27, P28, P40, P59, P61, P63 suivent ;
  V3, V4, P12, P13, P30 et P52 aussi, après coup (F922). **En ligne le
  26 novembre 2026 à 15 h 22** (#231, run 45831673115).
- **S4, PR 2 sur 4 codée le 26 novembre 2026** (D-335, F923 à F932 ;
  contrat, sections 4 à 7 et 11), sur la branche de la PR 1 : le premier
  niveau de « La semaine », de haut en bas, les flèches et le titre
  (« Cette semaine », la semaine dans l'adresse), la ligne du plan
  (« Recalculer »), une phrase de faits, l'encadré d'attention (« L'eau
  manque », une ligne « Calcul approximatif » lue après l'affichage, le
  minuteur), le bilan (une barre de 14 px, reçus, visés, arrosés en m³),
  « Jour par jour » (sept lignes, le tableau et ses cartes à l'ordinateur,
  une ligne par créneau avec « Valider » au téléphone, « Valider toute la
  semaine », les jours calmes comptés), « Jardin par jardin » (dix puis
  « Voir les n autres ») ; les chiffres sont ceux d'« Aujourd'hui », une
  fonction. Tout le reste derrière « Le détail », un pli fermé, chaque
  section de la section 7.1 dans son pli avec sa ligne ; le seuil des
  besoins dans « Réglages de la semaine » ; l'écart du prévu lu à
  l'ouverture de son pli (promesse de F918). Pas de mm par jour dans le
  domaine : la ligne d'un jour dit des m³ (S4-e, F927). Parcours P67 ;
  P7, P10, P12, P13, P15, P26, P28, P30, P31, P32, P40, P41, P52, P56,
  P57, P61 repris. Premier niveau 1 590 px à 390 px (budget 1 700, tenu) ;
  la barre et le premier « Valider » plus bas que visé, dit (F931) ; V11
  suit après coup (F932). **En ligne le 26 novembre 2026 à 17 h** (#232,
  run 45846865573).
- **S4, PR 3 sur 4 codée le 26 novembre 2026** (D-335, F933 à F939 ;
  contrat, sections 4.5, 4.6 et 8), sur la branche de la PR 2 : les gestes
  de la page, sans rien refaire. « Comprendre ces chiffres » déplie sous le
  bilan les tuiles de résumé d'« Aujourd'hui » (un composant pour deux
  places) ; « Changer l'eau visée » ouvre le pli des objectifs, le champ
  des millimètres au clavier (F933) ; « Noter la pluie » ouvre la fenêtre
  de S2 depuis le bilan, la ligne « Calcul approximatif » et la ligne d'un
  jour passé dont la pluie réelle manque (ce jour choisi), puis la semaine
  et le plan se relisent ; les flèches changent de semaine sans recharger
  la page, l'adresse la dit (276 ms contre 307 à 414 ms pour les flèches
  d'« Objectifs et besoins » d'avant, F936) ; « Exporter » au pied, le
  constructeur d'adresse de l'historique ; la météo indisponible dite dans
  l'encadré d'attention (F938). Parcours P68 ; contre-épreuves dans P68.
  **En ligne le 26 novembre 2026 à 18 h 31** (#233, run 45861429069).
- **S4, PR 4 sur 4 codée le 26 novembre 2026** (D-335, F940 à F946 ;
  contrat, sections 2, 9 et 10), sur la branche de la PR 3 : tout ce qui
  menait aux trois anciennes pages mène à « Semaine » et à son ancre, sans
  passer par la redirection (les tuiles et « Eau de la semaine »
  d'« Aujourd'hui », la ligne du plan, les propositions, la fiabilité, les
  données manquantes par planche, « Matériel », « Ressources »,
  « Arrosages », « Réglages à relire », le « + ») ; la notification de
  l'aspersion à reconsidérer vise `/irrigation/semaine?week=…` (F943), les
  anciennes adresses restent servies ; « Noter la pluie » d'une autre page
  ouvre la fenêtre à l'arrivée (`?pluie=1`, F941) ; la visite guidée ouvre
  les plis de « Le détail » qui portent ses repères, là où elle soulignait
  un élément caché depuis la PR 2 (F944) ; les mots qui nommaient une page
  disparue changent (« Voir la semaine », « Ouvrir la semaine », F940) ; le
  « ? » de « Semaine » dit où est chaque chose (F945). Treize contrats de la
  section 10 disent, chacun à son passage, ce que S4 a changé. Un test de
  garde lit tout le code : plus aucun lien vers les trois anciennes pages.
  **Le code de S4 est fini** ; fusions des quatre PR une à la fois, après
  celles de S3 et S5. **En ligne le 26 novembre 2026 à 19 h 55** (#234,
  run 45873232247) : **S4 est en ligne en entier**.
- **S6, contrat écrit le 25 novembre 2026** (`docs/simplification-s6-contract.md`,
  sans code) : à la première ouverture, trois façons de commencer (« Je note mes
  arrosages », « Le module me propose quoi arroser », « Tout ») à la place des
  onze cases, qui restent dans « Ma ferme » ; une carte « Mise en route » dans
  « Ma ferme » (jusqu'à cinq étapes, lues sur les données, rien confirmé à la
  place de la personne) ; les chiffres d'état des fiches, laissés par S3 ;
  quatre PR, Opus 5.5 · Très élevé. **Une seule migration, additive** (deux
  colonnes nullables, une ferme d'avant S6 n'a jamais de carte) ; aucun calcul,
  aucune fonction retirée. Écarts voulus avec la maquette, dits au porteur
  (pas d'étape choisie d'avance, le nombre d'étapes selon le choix, les noms des
  pages inchangés, deux fiches d'alertes). Attend S3 (la page « Ma ferme ») et
  S1 (l'objectif).
- **S6, PR 1 sur 4 codée le 26 novembre 2026** (D-336, F947 à F957 ;
  contrat, sections 3, 4, 9, 12 et 14), sur la branche de la PR 4 de S4 :
  l'écran de la première ouverture propose trois façons de commencer,
  boutons radio natifs, rien choisi d'avance, l'étiquette « Conseillé »,
  une phrase qui dit le nombre d'étapes du choix (deux, quatre ou cinq,
  la même fonction que la carte de la PR 2) ; le serveur calcule les cases
  de la façon et ignore celles du navigateur ; « Choisir moi-même les
  fonctionnalités » montre les onze cases, cochées de la façon enfoncée ;
  la migration 0051 ajoute `start_mode` et `route_state`, nulles pour les
  fermes d'avant ; l'espace, le journal et le choix s'écrivent ensemble,
  un seul enregistrement à deux appuis ; la première arrivée est « Ma
  ferme » quand la mise en route a une étape ; Réglages dit comment la
  ferme a commencé ; « Commencer par l'essentiel » est retiré. Parcours
  P22, P23, P25, P28, P29, P30, P63, P66, V6 et V8 suivent ; P69 est
  nouveau. Les phrases de la visite sur l'écran viennent en PR 4.
  **Fusionnée le 26 novembre 2026 à 21 h 32** (#235, a51c4fb), après le
  contrat (#218, **en ligne à 20 h 42**, run 45879771173). **En ligne à
  22 h 08** (run 45891793153, les cinq jobs verts, migration 0051
  appliquée à la base du module et à celle de la démonstration).
- **S6, PR 2 sur 4 codée le 26 novembre 2026** (D-336, F958 à F968 ;
  contrat, sections 5, 6, 8, 12 et 14), sur la branche de la PR 1 : la
  carte « Mise en route » en tête de « Ma ferme », les étapes qui existent
  selon les cases (deux à cinq), chacune lue sur les données de la ferme
  (faite = la donnée existe, inconnue = « à vérifier »), la première non
  faite « en cours » avec ce qui lui manque et ce qu'elle débloque, un lien
  de 44 px par étape, « Continuer l'étape n », les étapes faites repliées
  dès trois ; « Plus tard » (une ligne « Reprendre la mise en route »),
  « Terminer la mise en route » (définitif), écrits par un appui dans
  l'espace de la personne ; le bandeau « À finir » non répété sur « Ma
  ferme » quand la carte est visible ; sur « Aujourd'hui », quand rien
  n'est à arroser, le bloc de l'étape en cours, de la même fonction que la
  carte. Une lecture par page, lancée avant le plan, seulement quand la
  carte existe ; l'étape 4 par `farmObjective`, l'étape 5 par
  `parcelsWithoutSoil` ; trois cents planches lancent autant de requêtes
  que trois. Parcours P70 nouveau ; P29 et P63 suivent. **Fusionnée le
  26 novembre 2026 à 22 h 10** (#236, 57fddd7), après la mise en ligne
  de la PR 1. **En ligne à 22 h 47** (run 45896237598, les cinq jobs
  verts).
- **S6, PR 3 sur 4 codée le 26 novembre 2026** (D-336, F969 à F975 ;
  contrat, sections 7, 14 et 15), sur la branche de la PR 2 : chaque fiche
  de « Ma ferme » dit son état en une ligne quand la donnée est connue, à
  la place de la ligne fixe de S3, sous les mots de sa page : le matériel
  par sorte, posé ou non ; une ressource et son débit, une réserve et son
  volume à sa date, ou leur nombre et les réserves observées cette
  semaine ; les cultures de la saison ; les parcelles sans sol ; les
  alertes réglées et les inactives ; la commune de la météo et les cases
  cochées. La ligne fixe revient quand la donnée est inconnue ou vide,
  jamais un « 0 » pour un inconnu ; « Alertes cultures » garde sa ligne
  fixe (repli gardé). Une seule lecture pour la carte et les fiches :
  l'étape 1 compte désormais tout le matériel actif, comme l'inventaire.
  Écart dit : « Besoin par culture » dit ses cultures de la saison, pas
  les espèces à rattacher, comptées dans Réglages (F972). Parcours P63 et
  P70 suivent. **Fusionnée le 26 novembre 2026 à 22 h 55** (#237,
  0e8c0e6), après la mise en ligne de la PR 2. **En ligne le 27 novembre
  2026 à 1 h 40** (run 45901421359, les cinq jobs verts au troisième
  essai).
- **S6, PR 4 sur 4 codée le 26 novembre 2026** (D-336, F976 à F982 ;
  contrat, sections 10, 11 et 15), sur la branche de la PR 3 : sur
  l'écran de la première ouverture, les deux étapes de « Le module à la
  carte » prennent des mots propres à la page (« Trois façons de
  commencer », « Rien n'est choisi d'avance ») et gardent les leurs dans
  Réglages ; aucune étape ajoutée ni retirée, même ancre, même règle de
  saut. « Bienvenue » et « Et pour ma ferme ? » ne parlaient pas des cases
  et ne changent pas (écart dit, F977). La ferme vierge de la
  démonstration s'annonce par les trois façons ; « Remettre à zéro » la
  rend vierge, sans façon ni état de carte, l'ancien choix mis de côté
  avec son espace. Le « ? » de « Ma ferme » suit la carte et les lignes
  d'état (écart dit, F980). Sept contrats validés annotés « Depuis S6 »
  (section 11). V6 et V8 suivent. **Le code de S6 est fini**. **Fusionnée
  le 27 novembre 2026 à 1 h 41** (#238, ee5d5f6), après la mise en ligne
  de la PR 3. **En ligne à 2 h 20** (run 45918177942, les cinq jobs
  verts) : **S6 est en ligne en entier**. **Recette faite et conforme le
  27 novembre 2026 vers 12 h 20** (démonstration, ferme vierge, dans le
  Chrome du porteur, avec son accord).

**Ne change pas.** Aucun calcul, aucune fonction retirée ; aucune migration,
sauf une seule, additive, au lot S6 (deux colonnes de présentation) ; les
fonctionnalités à la carte restent ; la charte graphique reste.

## 6 quaterdecies. Extension — L'objectif automatique se voit ; ignorer l'irrigation hors saison (✅ contrat écrit le 26 novembre 2026 ; A1, B1, B2 et B3 codées le même jour, en ligne le 27 ; recette conforme le 27, trois écarts d'affichage corrigés)

**Demande du porteur, 26 novembre 2026, 11 h 24** : en cochant « Objectif
automatique », rien ne se remplit ; il veut que les millimètres à apporter
d'après l'ET0 se renseignent automatiquement partout, modifiables ; et, hors
saison, pouvoir ignorer des planches, des jardins, tout le plein champ ou
tout le sous-abri. **Précision de 11 h 26** : le filtre ne fait qu'ignorer
l'irrigation ; la pluie tombée dehors reste enregistrée et suivie partout
où elle l'est (historique, bilans, réserve du sol).

**Cause établie** (contrat, section 1) : l'objectif automatique est calculé
à la lecture, jamais écrit ; le volet « Objectifs de la semaine » ne liste
que les objectifs saisis et reste vide ; un objectif saisi, même « Toute la
ferme », passe avant, et l'écran ne le dit qu'après l'interrupteur. Défaut
de lisibilité, pas de calcul.

**Contrat** : `docs/objectif-automatique-saison-contract.md` (D-337),
**fusionné le 27 novembre 2026 à 3 h 14** (#240, 83c51ad), **en ligne à
4 h 06** (run 45927191810, les cinq jobs verts).
Quatre PR de code, une à la fois, après la fusion de S4 et S6 :

- A1. Voir et modifier : la liste « automatique » du volet, le champ
  prérempli, « Revenir à l'automatique », la fenêtre d'allumage
  (« garder mes objectifs » ou « vider »), la phrase de résultat ; aucune
  migration, aucune règle. Opus 5.5 · Élevé. **Codée le 26 novembre 2026**
  (D-351, F1051 à F1060, contrat section 11), sur la branche de S6 PR 4
  (#238) et du contrat (#240) ; ajout de l'assistant, « Corriger » sur
  chaque ligne automatique (F1056) ; tests du domaine
  (`tests/objectif-automatique-visible.test.ts`) et de persistance, P58
  repris aux deux largeurs. **En ligne le 27 novembre 2026 à 5 h 40**
  (#255, fusionnée à 4 h 50, run 45936521667, consigné par B1).
- B1. La règle « hors saison » (une fonction, `objectiveForBed` la reçoit) ;
  domaine seul. Opus 5.5 · Max.
- B2. Le stockage daté (migration), le journal, tous les lecteurs de
  l'objectif et du planning ; test de garde : pluie, réserve du sol,
  historique de pluie, alertes identiques filtre actif ou non. Opus 5.5 · Max.
- B3. Les écrans : le bloc « Hors saison » (planche, jardin, parcelle, tout
  le plein champ, tout le sous-abri), la ligne « hors saison », la tuile
  d'« Aujourd'hui ». Opus 5.5 · Élevé.

**Questions au porteur, répondues le 26 novembre 2026 à 12 h 37** : la reprise (**à la main seulement**, répondu le 26 novembre 2026 à
12 h 37) et les arrosages déjà planifiés (**le module propose de les annuler**, jamais
sans le choix du porteur, répondu le même jour) ; le contrat est
écrit sur les options recommandées.

**B1 codée le 26 novembre 2026** (D-341, F985 à F995), en Opus 5.5 · Max,
sur la branche du contrat : `lib/domain/off-season.ts` construit le filtre
d'une ferme à partir de ses gestes datés (cinq portées ; le dernier geste
du jour, en heure de Paris, fait foi ; rien ne lève une portée que
« Reprendre ») ; `objectiveForBed` le reçoit jour par jour ; le tableau des
besoins et l'objectif de la ferme sortent les planches hors saison de leurs
comptes et les disent à part (« 7 planches sur 7 ont un objectif, 3 hors
saison »). Le filtre reste vide, aucun service ne le construit (B2) : rien
ne change en ligne. Les dix cas de la section 5 et les gardes (pluie, ET0,
irrigation, réserve du sol, alertes) dans `tests/hors-saison-regle.test.ts`.
Contrôles : voir la PR. **En ligne le 27 novembre 2026 à 7 h 15** (#245,
fusionnée à 6 h 28, run 45946029675, consigné par B2).

**B2 codée le 26 novembre 2026** (D-352, F1061 à F1074), en Opus 5.5 · Max,
empilée sur B1 : la table `irrigation_off_season_revisions` (migration 0052,
0051 recalée après S6, qui l'a prise), un geste par ligne,
datée ; un geste sans effet n'écrit rien et le dit ; le journal des
modifications (« Mise hors saison », « Reprise de l'irrigation ») ; la
faisabilité à refaire ; une portée inconnue de la ferme refusée, toute
portée reprenable. Le filtre est lu une fois par requête et passé au
tableau des besoins (une planche hors saison le jour du calcul n'a plus de
besoin), au planning (ni créneau, ni pénurie ; un arrosage déjà planifié
reste tel quel), à la faisabilité et à la pénurie (avec une note), à
« Aujourd'hui », à l'historique, aux séries, à l'aide du formulaire, aux
fiches d'une planche et d'une série, à l'écart entre prévu et réel et, à la
fusion de S6, à l'étape « Combien je vise par semaine » de la mise en route
(comme « Aujourd'hui »). La
liste des arrosages planifiés que B3 proposera d'annuler est prête. La
pluie, la réserve du sol, l'ET0, l'archive des prévisions, les alertes et
les semaines closes ne le lisent jamais : garde à deux fermes sur la base
(`tests/db/hors-saison-garde.test.ts`) et garde des imports. Aucun écran
ne l'allume : rien ne change en ligne. Contrôles : voir la PR. **En ligne
le 27 novembre 2026 à 8 h 58** (#256, fusionnée à 8 h 10, run 45956606810,
migration 0052 appliquée ; consigné par B3).

**B3 codée le 26 novembre 2026** (D-353, F1075 à F1086), en Opus 5.5 ·
Élevé, sur une branche qui réunit A1 (#255) et B2 (#256) par fusion : dans
le pli « Objectifs de la semaine », le bloc « Hors saison » (les endroits
en puces, depuis leur jour, avec leurs planches et « Reprendre » ;
« Mettre hors saison » ouvre le choix des cinq portées, tout le plein champ
et tout le sous-abri seulement si la ferme en a, les jardins à classer
dits) ; quand des arrosages planifiés ou validés arrosent ces planches, la
fenêtre propose « Les annuler » ou « Les garder » (le défaut),
l'annulation par le geste du planning, un par un, un arrosage démarré
jamais listé. Le tableau des besoins grise et dit les planches et les
jardins hors saison, la pluie suivie ; « Aujourd'hui » dit « N planches
hors saison » et y mène ; la proposition du planning marque la planche
hors saison qu'un matériel partagé arrose encore ; le « ? » du bloc.
Aucune migration. Tests du domaine (`tests/hors-saison-ecrans.test.ts`),
parcours P74 aux deux largeurs. **Le code de la ligne 34 est fini** ; B3
se fusionne la dernière, après A1, B1 et B2. Contrôles : voir la PR. **En
ligne le 27 novembre 2026 à 10 h 56** (#257, fusionnée à 10 h 06, run
45970882756 ; consigné par D-356).

**Recette sur la démonstration le 27 novembre 2026 : conforme** (D-356),
A1 (corriger un objectif automatique, en revenir) et B3 (mettre un jardin
hors saison en annulant l'arrosage prévu, la tuile et son lien, reprendre).
Trois écarts d'affichage corrigés dans la foulée, en Opus 5.5 · Élevé
(F1097 à F1099) : la ligne « automatique » d'un jardin dit sur combien de
planches porte sa moyenne (« 1 planche sur 2 ») ; un jardin tout hors
saison dit « Hors saison : ni besoin ni volume » au lieu de « non
calculable » ; « Eau de la semaine » et « Jardin par jardin » le disent
« hors saison », sans « Lui en donner une », et ses planches ne comptent
plus parmi celles « sans eau visée ». Aucune migration. Contrôles : voir la
PR.

## 6 quindecies. Extension — La météo prévue contre la météo réalisée (🟡 contrat écrit le 26 novembre 2026 ; code fini le jour même, deux PR)

**Origine.** Idée rangée sans engagement le 7 novembre 2026 (section 6 ter,
D-065 : « garder chaque jour la prévision … pour pouvoir plus tard comparer
prévu et réalisé »), rendue possible par l'archive des prévisions (D-297,
22 novembre 2026). Le porteur choisit de l'avancer le 26 novembre 2026.

**Contrat** : `docs/forecast-reliability-contract.md` (D-338). Pour chaque
ferme, on apparie la prévision archivée à l'horizon h (J+1 à J+7) au réalisé
du jour visé : pour la **pluie**, la réanalyse d'Open-Meteo (lecture de base)
et, à part, le pluviomètre de la ferme à partir de 14 jours mesurés ; pour
l'**ET0**, la réanalyse seulement, avec la réserve dite (la prévision est
calculée par le module, la réanalyse par un autre calcul : l'écart de J+1
sert de plancher). Trois lignes d'horizon (demain et après-demain, 3 ou
4 jours, 5 à 7 jours) et le **cumul de la semaine**, lu sur la prévision du
dimanche d'avant (J+1 à J+7 exactement). Écart moyen, écart absolu moyen,
jours de pluie annoncés sans tomber et tombés sans être annoncés (seuil 1 mm).
Fenêtre de 90 jours glissants. **Aucun chiffre sans 14 couples (4 semaines
pour le cumul)**, aucune note, aucun feu, aucun verdict en mots : les seuils
se fixeront sur de vraies données.

**Écran** : un pli fermé « La météo s'est-elle vérifiée ? » sur « Objectifs
et besoins », chargé à son ouverture ; rien sur « Aujourd'hui », aucune case
nouvelle, aucune page nouvelle. La démonstration reçoit une archive et une
réanalyse semées, étiquetées « exemple ».

**Ne change pas.** Aucun calcul (D-010, D-041, D-047 ; la pluie prévue reste
comptée à 100 %), aucune migration, aucune écriture, aucun appel externe de
plus, aucun budget. L'usage de l'écart pour corriger le calcul est une
décision agronomique réservée au porteur, hors de ce chantier. Les
températures (fiabilité des alertes de gel) demandent une colonne de plus : à
proposer plus tard.

**Découpage et réglage** : PR 1, le domaine (`lib/domain/weather/forecast-reliability.ts`)
et la lecture, avec les tests 1 à 10 et 12 du contrat ; PR 2, le pli, la
démonstration, le parcours, les registres. **Opus 5.5 · Élevé** pour les
deux. Lancement après la relecture et le « vas-y » du porteur ; tout
constat sur la ferme réelle en lecture seule, dans son Chrome, avec son
accord.

**PR 1, le calcul et la lecture, codée le 26 novembre 2026** (D-343, F998 à
F1004), en Opus 5.5 · Élevé, lancée par le coordinateur sur le mandat du
porteur d'enchaîner les chantiers seul (ni 3.8, ni ferme réelle, ni
Cloudflare, ni question agronomique réservée). Le domaine
`lib/domain/weather/forecast-reliability.ts` (couples, trois lectures,
lignes d'horizon, semaine du dimanche, minimums, états, phrases dans les
mots du module : « la soif annoncée », « trop pluvieuse ») ; la lecture
`db/forecast-reliability-repository.ts`, par exploitation et lieu actuel ;
le service `lib/services/forecast-reliability.ts`, pour le pli. Tests 1 à 10
du contrat (`tests/forecast-reliability.test.ts`,
`tests/db/forecast-reliability.test.ts`) ; test 12 : la suite entière,
aucun test existant modifié. Aucun écran : rien ne change pour la ferme.
Contrôles : voir la PR.

**PR 2, le pli, la démonstration et les parcours, codée le 26 novembre
2026** (D-344, F1005 à F1008), sur la branche de la PR 1 : le pli fermé « La
météo s'est-elle vérifiée ? » (`#meteo-verifiee`) après « Pluie mesurée » et
« Météo de référence », dans « Le détail » de la page « Semaine » (lot S4),
lu à sa première ouverture ; la phrase de tête, l'essentiel, deux tableaux
(la pluie, la soif du jour), la pluie notée, les réserves ; l'archive semée
de la démonstration, étiquetée « Exemple » (le cumul de la semaine y reste à
« 3 sur 4 », F1005). Parcours P71 (ferme vierge, sans commune puis sans
assez de jours) et V12 (démonstration, 320 px au téléphone). **Le code du
chantier est fini.** **En ligne** : le contrat (#241) le 27 novembre 2026
à 13 h 48, la PR 1 (#246) à 14 h 39 (run 46002240528, cinq jobs verts) ;
restent la fusion de la PR 2, puis la recette sur la
démonstration en ligne, et le constat des premiers chiffres de la vraie
ferme (en lecture seule, dans le Chrome du porteur, avec son accord).

**Calendrier des premiers chiffres de la vraie ferme (à confirmer par un
constat)** : vers le 5 décembre 2026 pour les jours d'après le calcul de la
PR 1 (F1004 ; le contrat disait le 11), vers le 1er janvier 2027 pour les
semaines.

## 6 sexdecies. Extension — Météo multi-modèles, choix du modèle de prévision par ferme (✅ contrat écrit le 26 novembre 2026, essai A joué, PR 1 à PR 3 codées le même jour ; tout en ligne le 27 novembre 2026, essai B et recette conformes le même soir)

**Choix du porteur, 26 novembre 2026 à 10 h 25** : avancer la météo
multi-modèles (recherche du 8 novembre 2026, `/mnt/project-files/meteo-modeles/synthese-choix-modeles-meteo.md`).
Aujourd'hui chaque ferme reçoit un seul modèle, celui que Visual Crossing
choisit en interne.

**Contrat** (`docs/weather-models-contract.md` v0.1, D-339, écrit sans code,
Sonnet 5.5 · Moyen, après relecture du dépôt ; en ligne le 27 novembre 2026
à 18 h 19, #242, run 46033860657) :

- « Automatique » est le défaut et ne change rien ; aucune ferme existante
  n'est modifiée par la mise en ligne ;
- **un seul modèle par ferme**, choisi dans une liste du code
  (`lib/domain/weather/forecast-models.ts`), filtrée par la zone du lieu ; la
  liste se tient dans le code parce que plusieurs modèles sont annoncés « en
  fin de vie » en novembre 2026 ; un modèle retiré ramène la ferme à
  « Automatique » avec un message ;
- un modèle choisi se lit chez Open-Meteo : pluie, températures, énergie
  solaire et ET0 du modèle ; la `source` de chaque ligne (`open-meteo:<modèle>`)
  dit lequel, dans la table et dans l'archive des prévisions ; une donnée
  absente reste `null` (D-003) ;
- au-delà de la portée du modèle (AROME ~2 jours, ARPEGE ~4), le jour entier
  vient d'« Automatique d'Open-Meteo » et l'écran le dit ;
- le choix se vérifie par une lecture avant d'être gardé (preuve depuis le
  Worker que l'endpoint répond) ;
- une colonne neuve additive sur les préférences météo, aucune table
  recréée ; lecture par lieu **et** modèle, jamais une ligne partagée entre
  fermes ;
- aucune affirmation de qualité tant que le tableau « prévu contre mesuré
  par modèle » n'existe pas ;
- **hors version, rangé** : plusieurs modèles à la fois, mode « Prudent »,
  écart entre modèles, un modèle par usage, correction de biais (une règle
  agronomique à trancher par le porteur).

**Réseau.** Le conteneur de l'assistant n'atteint pas Open-Meteo
(`api.open-meteo.com` refusé par le proxy, 26 novembre 2026) : **aucun
format de réponse n'est connu par un essai réel**. Essai A sur un lanceur
GitHub (déclenchement manuel, aucun secret) avant le code ; essai B depuis
le Worker par le premier enregistrement d'un modèle. La phrase « l'endpoint
Forecast refuse l'infrastructure Cloudflare » de `docs/weather-contract.md`
n'est pas revérifiée : c'est un doute à lever, pas un fait.

**Essai A, joué le 26 novembre 2026** (PR 0, en ligne le 27 novembre 2026
à 19 h 12, #248, run 46041553937 ; contrat v0.2, § 14 ; runs
45827003670 et 45827275586, comptes rendus dans
`/mnt/project-files/meteo-modeles/essai-a-2026-11-26/`). Les cinq
identifiants de la liste répondent et rendent les cinq séries chaque jour de
leur portée : `meteofrance_seamless` 4 jours, `icon_seamless` 7,
`ecmwf_ifs025`, `gfs_seamless` et `best_match` toute la fenêtre de 15 jours.
À deux modèles ou plus, les séries sont suffixées par le modèle ; au-delà de
la portée, elles valent `null` ; un jour n'a de valeur que s'il est entier
(pas de cumul partiel). Hors d'Europe, Météo-France et ICON répondent par
leurs versions mondiales : la zone de la liste dit où le modèle fin existe.
AROME seul (ni ET0 ni énergie solaire) et le Met Office (ET0 sur 2 jours)
sont écartés par la règle 5. Coût de la forme de production : 1,07 appel.
L'essai B reste la seule preuve que le Worker est servi.

**PR 1, codée le 26 novembre 2026** (D-345, F1009 à F1015, Opus 5.5 ·
Élevé), **en ligne le 27 novembre 2026 à 20 h 05** (#249, run
46047735579) : la liste dans `lib/domain/weather/forecast-models.ts` (cinq
modèles, zone du modèle fin relevée dans le code d'Open-Meteo, portée de
l'essai A), le retour à « Automatique » (règle 9), le filtre par lieu, les
jours complétés (règle 6) ; `readModelForecast` de l'adaptateur Open-Meteo
(le modèle et `best_match` en un appel, analyse stricte, `source` par jour)
sur les réponses figées de l'essai A ; l'offre payante par réglage serveur,
la clé refusée en démonstration. Rien ne l'appelle : aucune ferme ne
choisit avant la PR 2 (réglage, migration additive, lecture par lieu et
modèle, enregistrement vérifié ; Opus 5.5 · Max), puis la PR 3 (l'écran).

**PR 2, codée le 26 novembre 2026** (D-346, F1016 à F1022, Opus 5.5 ·
Max) : la colonne `forecast_model` des préférences météo (migration 0053,
additive, vide = « Automatique » ; écrite sous le numéro 0051, elle a pris
le numéro libre à la mise à jour qui précède sa fusion, après la 0051 de S6
et la 0052 du hors saison) ; la tâche du matin, la relecture de la journée
et l'actualisation à l'écran lisent par lieu et par modèle, une lecture par
couple, et chaque ferme écrit ses lignes et son archive, chaque jour sous sa
source ; une source nouvelle remplace le jour entier, jamais un mélange
(F1016) ; l'enregistrement d'un modèle (`saveForecastModelChoiceForUser`) le
vérifie par une lecture immédiate des 15 jours, n'enregistre rien sur un
échec, remplace les jours à venir sans toucher aux jours passés ni à
l'archive, et respecte le délai de 30 secondes de la ferme ; un modèle sorti
de la liste ou hors du lieu ramène la ferme à « Automatique », au journal des
modifications au nom du module ; une réponse fixe par modèle sert les
parcours automatisés. Rien ne l'appelle depuis l'écran : aucune ferme ne
choisit avant la PR 3, et une ferme en « Automatique » lit exactement comme
avant. L'essai B se fera au premier enregistrement d'un modèle en ligne
(journal technique `weather_forecast_model_verified`). **En ligne le
27 novembre 2026 à 21 h 46** (#250, run 46060219139, cinq jobs verts ;
migration 0053 appliquée en production et sur la démonstration).

**PR 3, codée le 26 novembre 2026** (D-347, F1023 à F1030, Opus 5.5 ·
Élevé) : dans « Réglages », la carte « Lieu de la météo » porte le pli fermé
« Modèle de prévision » (§ 11 point 5 ; F1030), sa ligne sur le modèle
gardé : la liste des modèles qui couvrent le lieu,
« Automatique » d'abord ; la phrase de la règle 12 ; les faits du modèle
(fournisseur, maille, portée mesurée, complément par « Automatique
d'Open-Meteo »), sans mot de qualité ; « Enregistrer le modèle » appelle
l'enregistrement vérifié de la PR 2 et montre sa réponse sous la carte. La
carte dit ensuite jusqu'à quel jour les prévisions gardées viennent du modèle
(règle 6, F1026) et, pendant 7 jours, le retour du module à « Automatique »
(règle 9, F1027). Absent en démonstration (`forecastModelsAvailable`,
F1024). Parcours P72 à 390 px et à 1 440 px. Première PR où une ferme peut
choisir : l'essai B se fait au premier enregistrement en ligne. **En ligne
le 27 novembre 2026 à 23 h 31** (#251, run 46072042226).

**Essai B et recette, 27 novembre 2026 vers 23 h 55** (contrat § 15), sur
la ferme réelle, avec l'accord du porteur (carte de 23 h 54) : Météo-France
enregistré, la lecture qui le vérifie a réussi depuis le Worker (l'endpoint
Forecast d'Open-Meteo répond au site), « Prévisions gardées : ce modèle
jusqu'au mar. 1 déc. » affiché, puis retour à « Automatique » et à la
lecture d'avant ; conforme. `docs/weather-contract.md` réécrit (fournisseur,
source, décompte des appels, licence).

**Licence et budget, tranchés par le porteur le 26 novembre 2026 à 12 h 47.**
La licence gratuite d'Open-Meteo est « non commerciale » : « on s'en fout »
pour l'instant ; tout reste gratuit pendant le pilote (pas les moyens de le
financer), une licence payante est probable ensuite, financée directement
par la société qui gère Ouvre ta ferme. Aucune question à Open-Meteo, la
mise en ligne n'attend rien ; le code reste indifférent à l'offre (adresse
et clé en réglage serveur). Plus aucun point ouvert au porteur.

**Découpage et réglage.** PR 0, l'essai A (script et workflow) : Opus 5.5 ·
Élevé. PR 1, domaine et adaptateur : Opus 5.5 · Élevé. PR 2, le réglage de la
ferme, la migration additive, le regroupement par lieu et modèle, le retour à
« Automatique » : **Opus 5.5 · Max**, une lecture est partagée entre fermes et
une ligne écrite pour la mauvaise ferme serait discrète et grave (critère 2
de la grille ; même raison que N3). PR 3, l'écran : Opus 5.5 · Élevé. Jamais
Fable (D-055).

**Articulation.** L'ET0 horaire (section 6 septendecies) lit le même modèle
que la ligne du jour de la ferme ; la « prévu contre réalisé » se servira de
la `source` de l'archive pour comparer les modèles. Aucune des deux n'est
préalable à celle-ci.

Preuve de fin : les huit familles de tests du § 8 du contrat, l'essai A
collé dans la PR 1, l'essai B consigné, la recette sur la ferme réelle
seulement sur l'accord du porteur (retour à « Automatique » vérifié),
`docs/weather-contract.md` réécrit à la mise en ligne.

## 6 septendecies. Extension — L'ET0 horaire, la forme de la journée (🟡 contrat écrit le 26 novembre 2026, HR1 à HR3 codées le même jour, en ligne le 28 novembre 2026)

Origine : idée « ET0 horaire » de la section 6 ter (D-065), avancée par le
porteur le 26 novembre 2026. Contrat : `docs/et0-horaire-contract.md` (D-340).

- **Principe.** L'ET0 du jour reste la valeur de référence ; l'heure n'en
  donne que la forme (parts de la journée, somme 1). Sources : l'heure du
  fournisseur, l'heure calculée, la forme théorique du soleil (dite). J0 à
  J+2, par lieu, une table neuve additive, 72 lignes par lieu et par
  lecture, aucun coût attendu ; le coût des heures de Visual Crossing reste
  à vérifier par HR2.
- **Décision du porteur, 26 novembre 2026 (question 1 sur 3).** « Informer
  seulement » : aucun chiffre de la jauge, de l'objectif, du besoin ni des
  alertes ne change. Rouvrir ce choix demande un résultat du banc (MC-36).
- **Question 2 sur 3 tranchée le 26 novembre 2026** : sous abri, même forme
  que le plein champ (le K_abri ne change que le total).
- **Question 3 sur 3 tranchée le 26 novembre 2026** : « Oui, en
  information » ; les heures à 75 % ou plus du maximum du jour, sans
  interdiction ni alerte. Les trois questions sont répondues.
- **Articulations.** Moteur commun : rien d'écrit dans le dépôt commun ;
  proposition séparée à Nicolas d'un profil de consommation facultatif,
  linéaire par défaut, après la PR 2 du banc. Météo multi-modèles
  (D-339) : même modèle que la ligne du jour de la ferme, jamais un
  mélange. Prévu contre réalisé : la forme n'est pas archivée.
- **Livraison.** HR1 (domaine), HR2 (lecture, table, purge), HR3 (écran,
  parcours aux deux largeurs). Opus 5.5 · Élevé ; Max si la question 1 est
  rouverte.
- **HR1 codée le 26 novembre 2026** (D-348, F1031 à F1035) :
  `lib/domain/weather/hourly-et0.ts` et `tests/hourly-et0.test.ts`
  (22 tests, scénarios 1 à 6, 8 et 9). Petite valeur négative de nuit
  ramenée à 0 jusqu'à 0,05 mm (F1031) ; plage de forte évaporation de la
  première à la dernière heure au seuil (F1032) ; fraîcheur et arrondi
  laissés à HR2 et HR3 (F1035). Rien ne l'appelle encore.
- **HR2 codée le 26 novembre 2026** (D-349, F1036 à F1042) : heures d'ET0
  d'Open-Meteo dans le même appel ; heures de la prévision de Visual
  Crossing (un seul enregistrement, vérifié ; `queryCost` journalisé) et
  ET0 horaire FAO-56 calculée (exemple 19 du bulletin en test) ; table
  `irrigation_weather_day_shapes` (0054), J0 à J+2 par lieu et
  par source de la ligne du jour, au matin et aux relectures ; purge de
  8 jours ; scénarios 7, 10 et 11 en tests. Rien ne s'affiche encore.
- **HR3 codée le 26 novembre 2026** (D-350, F1043 à F1050) : « Soif du
  jour, heure par heure » en tête du pli « Le détail » d'« Aujourd'hui »
  (la phrase du reste à venir, la courbe d'une barre par heure, l'heure en
  cours, la forte évaporation, le « ? ») ; la forme de la seule source de
  l'ET0 du jour, sinon la forme théorique dite ; « Pas de courbe : l'ET0 du
  jour manque. » ; lue pour la page seulement ; parcours P73 aux deux
  largeurs.
- **HR1, HR2 et HR3 en ligne le 28 novembre 2026** (HR1 #252, run 46124178071, à 9 h 53 ; HR2 #253, 4ede30b, run 46127984783, à 10 h 35 ; HR3 #254, cc1e43e, run 46132250984, à 11 h 30 ; cinq jobs verts chacune, consignées par #258).

Preuve de fin : les scénarios 1 à 12 de la section 11 du contrat en tests ;
aucun test existant de la jauge, de l'ETM, de l'objectif ou des alertes
modifié ; parcours navigateur à 320 et 1440 px.

## 6 octodecies. Chantier — Accélérer le site (🟡 demandé le 28 novembre 2026, A1, A2 et A3 codées et en ligne le même jour)

**Constat, 28 novembre 2026 au matin**, dans le Chrome du porteur, sur la
démonstration, en lecture seule
(`/mnt/project-files/performance/mesure-2026-11-28.md`) : le site ne rame
pas au quotidien, les écrans s'ouvrent en 0,3 à 1 s ; trois délais restent :
la toute première ouverture d'un nouvel espace de démonstration (4,3 et
7,7 s), « Aujourd'hui » (environ 1 s, environ 100 lectures de la base) et
une première page de la ferme réelle à 7,8 s, vue une seule fois, cause non
établie.

**Décision du porteur, 28 novembre 2026 à 13 h 44** : « faire 1, puis 2 et
3 ». Le placement du Worker près de la base (« Smart Placement ») n'est pas
retenu : aucun réglage de Cloudflare ne change. Contrat :
`docs/acceleration-du-site-contract.md`.

**Les trois PR**, une à la fois, chacune mesurée avant et après :

- **A1. Le serveur dit son temps — en ligne le 28 novembre 2026 à 17 h 13**
  (#263, fusionnée à 16 h 25, run 46159813202, cinq jobs verts ; D-358,
  F1101 à F1106, parcours P75 et V13) : chaque réponse du Worker, en
  production comme en démonstration, porte l'en-tête `Server-Timing` (le
  temps du serveur ; les appels à la base, à Ouvre ta ferme, à la météo et
  aux autres services, leur nombre et leur temps ; l'instance neuve ou
  chaude), et le journal une ligne `irrigation_request_timing`, sans
  adresse ni identifiant. Point d'entrée de la production :
  `site-worker.ts`, celui de vinext sous le chronomètre. Puis le nouveau
  mesurage du démarrage à froid : trois ou quatre ouvertures
  d'« Aujourd'hui », chacune après au moins une heure sans visite, sur la
  démonstration ; sur la ferme réelle, en lecture seule, seulement sur
  l'accord exprès du porteur. Rien n'est corrigé dans A1.
- **A2. La première ouverture d'un espace de démonstration — codée et en
  ligne le 28 novembre 2026 à 18 h 57** (#264, run 46169764506 ; D-359, F1107 à F1110) : 935 appels à la base en une
  seule requête, en local, dont 512 à 1 275 pour préparer la « Ferme des
  Trois Noues » selon le moment. La ferme fictive s'écrit désormais en
  quelques lots : les arrosages passés, l'archive des prévisions, les
  objectifs adoptés et les espèces, chacun par une écriture groupée faite
  des instructions mêmes du geste ordinaire ; les mêmes lignes, dans le même
  ordre, prouvé sur les neuf couples profil × moment ; 206 à 235 appels pour
  la « Ferme des Trois Noues », au plus 300 pour tout profil (un test le
  tient). Un espace déjà prêt n'est pas retenu. Mesuré en ligne après : un espace neuf de la petite ferme, en automne,
  4,5 s avant « Aujourd'hui », dont 3,0 s et 72 appels pour le préparer
  (`/mnt/project-files/performance/mesure-2026-11-28-soir-apres-a2.md`) ;
  l'automne des Trois Noues (36,4 s et 1 278 appels avant) reste à mesurer
  quand l'espace sera de nouveau neuf, au plus tôt le 30 novembre 2026.
- **A3. « Aujourd'hui » — codée et en ligne le 28 novembre 2026 à 20 h 01**
  (#265, run 46174565471 ; D-360, F1111 à F1115) : 101 appels à la base pour le modèle de la page, en local, dont 34
  qui refaisaient une lecture déjà faite. Huit lectures de plus sont gardées
  le temps de la requête (le dernier plan d'une semaine, les entrées du
  besoin par culture, la correspondance des espèces, les poses, les valeurs
  et le lieu de la météo, les réglages du planning, l'objectif automatique) ;
  la faisabilité qui recommence relit la base ; l'eau, le matériel, les
  arrosages, les poses, les groupes de jardins et les réglages des besoins
  se lisent d'un bloc. 49 appels au lieu de 101 pour la « Ferme des Trois
  Noues », 27 au lieu de 47 pour la petite ferme, au plus 60 pour tout
  profil (un test le tient) ; le même modèle, octet pour octet, pour les
  neuf couples profil × moment. Mesuré en ligne après : le temps du
  serveur passe de 1,0 à 1,2 s à 0,5 à 0,6 s, de 110 à 118 appels à 59, le
  premier octet de 1,3 à 1,5 s à 0,7 à 0,85 s (objectif tenu ;
  `mesure-2026-11-28-soir-apres-a3.md`) ; aucun chiffre affiché ne change.
  Reste le démarrage à froid, à mesurer le dimanche 29 novembre 2026.

Modèle · effort : Opus 5.5 · Max pour les trois, dans un seul fil (la
préparation des espaces de démonstration et la mémoire par requête touchent
l'isolation entre fermes, comme N3) ; A1 seule aurait relevé d'Opus 5.5 ·
Élevé.

## 7. Décisions prises par le porteur de projet le 18 septembre 2026

1. **ET0 dans le besoin.** Tranchée le 18 septembre 2026 : retour à l'objectif
   seul, l'ET0 reste une information d'aide à la décision. Mise en œuvre en
   3.3.1, en premier dans l'ordre d'exécution.
2. **Tailwind.** ✅ Faite le 19 septembre 2026 : retrait en Q4, remise à zéro
   recopiée dans le projet, comparaison avant et après sans différence (D-012).
3. **Source de vérité Git.** Tranchée le 18 septembre 2026 : GitHub seul. La
   procédure de publication du site reste à documenter en Q1.
4. **Protection de `main`.** ✅ Faite le 18 septembre 2026 : GitHub Pro et
   règle de protection classique appliquée et vérifiée par l'API, détail en Q1.
5. **Avis agronomique.** Tranchée le 18 septembre 2026 : le porteur de projet
   valide lui-même le contrat de planning 3.5.0, avant le moteur. Le contrat
   est donc écrit pour une lecture non technique, avec exemples chiffrés, et
   toute règle discutable reste réglable sans redéveloppement.
6. **Vinext en bêta.** Tranchée le 18 septembre 2026 : risque accepté avec
   garde-fous, version épinglée, mise à jour en lot dédié dans Q4, frontières
   Q3 pour cantonner la dépendance à l'interface, réévaluation à la 3.9.
7. **Hébergement.** Tranchée le 18 septembre 2026, en fin de journée, après
   le constat de la publication manuelle Sites : migration vers un Worker
   Cloudflare dans le compte du porteur, Cloudflare Access pour la connexion,
   adresse en `.workers.dev`, publication automatique par GitHub Actions
   (D-016, sous-tranche Q0, placée avant la recette 3.4). ✅ Close le
   3 octobre 2026 avec la suppression du site Sites.

## 8. Questions agronomiques ouvertes (cahier des charges, section 27)

| Question | Où elle se décide | État dans le code |
| --- | --- | --- |
| Objectif fixe en mm/semaine | déjà implémenté, historisé, proratisé | ✅ 2.8, modifiable par révision |
| Formule d'écart objectif − (irrigation + pluie) | 2.9 pour l'historique | ✅ implémentée, donnée absente jamais nulle |
| Rôle de l'ET0 dans le besoin restant | tranché le 18 septembre 2026 : information seulement | ✅ plafond de la 3.3 retiré par la 3.3.1 |
| Paramètres culturaux (type, stade, Kc, sensibilité) | 5 quater pour le type, le stade et le Kc, contrat écrit le 30 octobre 2026 (D-045) ; la sensibilité, part utilisable p de la FAO-56, entre par la 5 ter pour le seuil de la jauge (D-047) | 🟡 codés et en ligne : le domaine (PR 1, D-057), la persistance (PR 2, migration 0023) et l'écran (PR 3a à 3e), le 6 novembre 2026 ; recette réelle faite le jour même, jugement au porteur (D-014) ; objectif proposé, adopté à la main ; la profondeur racinaire et p entrent par la 5 ter, pour la seule jauge du sol |
| Réserve utile du sol (RFU) | 5 ter, contrat écrit le 27 octobre 2026 (D-041), en mm par mètre de sol (D-046), révisé le 30 octobre 2026 : consommation par l'ETM, RFU corrigée des cailloux, seuil par culture (D-047) ; relu et validé le 31 octobre 2026 : part de référence 2/3, profondeurs et p de toutes les cultures, jauge continue sur une planche sans culture (D-053) ; seuil d'arrosage réglable (D-059) | 🟡 codée et en ligne le 6 novembre 2026 (sept PR, D-060, migration 0025) ; recette réelle faite le jour même, jugement au porteur (D-014) ; information seulement, hors besoin, planning et priorités |
| Priorités en ressource insuffisante | 3.5.0 | ✅ priorités par planche (3.3), arbitrage 3.4 en parts réservées (D-077), conduite du planning en pénurie (3.5, prouvée par la 3.9) |
| Partiel pour tous, total pour les prioritaires, ou report | 3.5.0 | ✅ tranché au cadrage (décision 8, D-024) : prioritaires d'abord, puis part égale, l'arbitrage 3.4 gardant le dernier mot ; la part égale et le report au choix du maraîcher ; les trois conduites prouvées par la 3.9 (D-052) |
| Suivi hydrique par série | extension, section 5, contrat validé le 28 septembre 2026 (D-022) | 🟡 attend 5.0 |
| Serre, plein champ, partie de planche, successions | serre : ✅ pluie nulle en 3.3 ; partie de planche et successions : contrat séries | partiel |
| Évaporation des réserves par ET0 et coefficient | 3.1 | ✅ coefficient paramétrable |
| Indicateurs manquants avant de figer le moteur | 3.5.0 | ✅ tranché au cadrage (Q12, D-024) : aucun à ajouter ; le besoin par stade de culture est venu ensuite par la 5 quater, sans changer le moteur |

## 9. Correspondance avec la roadmap Word du 18 septembre 2026

| Roadmap Word | Devient |
| --- | --- |
| 2.9 extension par série culturale | Section 5, débloquée le 26 septembre 2026, contrat validé le 28 ; précédée de 5.0 |
| 2.10 recette complète de la tranche 2 | ✅ réalisée (`docs/recette-tranche-2.md`) ; l'automatisation des parcours devient Q5 |
| 3.1 bis mesure du débit | 3.1 bis, inchangé, placé après le socle complet, Q5 et Q6 comprises |
| 3.4 faisabilité « terminée » | 🟡 : recette utilisateur restante |
| 3.4.1 Tailwind et PostCSS | ✅ fusionné le 18 septembre |
| 3.4.1 types Node 26 différés | ✅ fusionné, décision D-009 |
| 3.4.1 next et eslint-config-next | ✅ fusionné le 18 septembre |
| 3.4.1 migration React | ✅ le 20 septembre 2026 en Q4, React `19.3.0` |
| 3.4.1 Web Push majeure | ✅ le 20 septembre 2026 en Q4, `@block65/webcrypto-web-push` 2.0.0 |
| 3.4.1 recette globale | Q4 |
| 3.3.2 audit du dépôt et AGENTS.md | audit ✅ ; complément d'`AGENTS.md` en Q1 |
| 3.3.3 mise à jour PROJECT_STATUS.md | existe déjà : `docs/ETAT_DU_PROJET.md`, tenu à jour |
| 3.4.4 nouvelle roadmap | ce document |
| 3.5 à 3.9 | mêmes numéros ; 3.5.0 inséré avant le moteur |
| 4.1 à 4.6 | mêmes numéros, états à confirmer |

## 10. Règle de clôture d'une sous-tranche

Une sous-tranche est terminée lorsque, dans l'ordre :

1. les règles métier sont écrites dans un contrat de `docs/` avant le code ;
2. les tests qui encodent ces règles existent et passent, y compris les tests
   de persistance concernés ;
3. `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build`, `pnpm push:check`
   et `pnpm weather:check` réussissent, ainsi que les parcours navigateur dès
   que Q5 existe ;
4. la recette utilisateur prévue est réalisée sur ordinateur et à 390 px
   lorsque l'interface change, sur données réelles lorsque la règle le permet ;
5. `docs/ETAT_DU_PROJET.md`, `CHANGELOG.md` et, s'il y a lieu,
   `docs/DECISIONS.md` sont à jour ;
6. le compte rendu contient les sorties réelles des contrôles, ce qui n'a pas
   été fait, la dette introduite et les questions ouvertes.

Une sous-tranche qui ne remplit pas l'un de ces points reste 🟡, quel que soit
l'avancement du code.

La version de référence de cette règle est la section « Définition de
“terminé” » d'`AGENTS.md` ; en cas d'écart, c'est elle qui fait foi.
