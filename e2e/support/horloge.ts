import type { BrowserContext, TestInfo } from '@playwright/test';
import { JOURNEYS_CLOCK_COOKIE } from '../../lib/services/journeys-clock.ts';

/**
 * L'horloge fixée des parcours (docs/browser-journeys-contract.md, « Horloge
 * fixée ») : un parcours qui mesure une page dépendant du jour la joue à
 * l'instant des mesures du contrat, le même à chaque exécution, quel que soit
 * le jour où la suite tourne.
 *
 * Le jeudi 26 novembre 2026 à 10 h, à l'heure de la ferme : le jour où les
 * bornes de « Semaine » au téléphone ont été mesurées (P67, sections 11 et 13
 * de docs/simplification-s4-contract.md), en pleine matinée, loin de minuit et
 * de la fin de semaine. Le lundi, la même page montre d'autres jours, d'autres
 * créneaux et une autre pluie : 1 841 px pour 1 750, le 30 novembre 2026,
 * d'où cette horloge.
 */
const INSTANT_DES_MESURES = Date.parse('2026-11-26T10:00:00+01:00');

/**
 * Règle le serveur et le navigateur sur un instant fixé, avant la première
 * page du parcours : le témoin `horloge-des-parcours` porte l'écart avec
 * l'heure réelle, que le serveur applique à chaque requête (`e2e-worker.ts`)
 * et que la page transmet au navigateur par le court script de la
 * démonstration (`app/layout.tsx`, `lib/domain/demo/browser-clock.ts`).
 * Ensuite, l'heure avance au rythme réel des deux côtés. Rend l'instant, pour
 * ce que le parcours date lui-même (la pose d'un matériel, par exemple).
 */
export async function reglerLHorlogeFixee(context: BrowserContext, testInfo: TestInfo, instant = INSTANT_DES_MESURES): Promise<number> {
  const adresse = testInfo.project.use.baseURL;
  if (!adresse) throw new Error('Adresse de base absente de la configuration Playwright.');
  await context.addCookies([{ name: JOURNEYS_CLOCK_COOKIE, value: String(instant - Date.now()), url: adresse }]);
  return instant;
}
