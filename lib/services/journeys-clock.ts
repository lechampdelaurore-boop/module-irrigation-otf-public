import { cookieValue } from '../domain/demo/catalogue.ts';
import { millisecondsFromDays } from '../domain/units.ts';
import { installSimulatedDate, runWithClockOffset } from './demo-clock.ts';

/**
 * L'horloge fixée des parcours navigateur (docs/browser-journeys-contract.md,
 * « Horloge fixée »). Un parcours qui mesure une page dépendant du jour
 * (une hauteur au téléphone, par exemple) la joue à un instant fixé, le même
 * à chaque exécution, au lieu du jour où la suite tourne : il pose le témoin
 * `horloge-des-parcours`, l'écart en millisecondes entre cet instant et
 * l'heure réelle ; la page passe le même écart au navigateur, par le script
 * de la démonstration (`app/layout.tsx`, `lib/domain/demo/browser-clock.ts`).
 * L'heure avance ensuite au rythme réel, comme dans un moment de la
 * démonstration (`lib/services/demo-clock.ts`), pour que les créneaux passés
 * et « dans 2 h » gardent leur sens.
 *
 * Seul le point d'entrée des parcours (`e2e-worker.ts`), jamais déployé, s'en
 * sert ; il n'y répond que hors production, avec l'utilisateur de
 * démonstration, comme le témoin `demo-farm` (app/access-auth.ts). Sans le
 * témoin, la requête se joue à l'heure réelle, et l'horloge du Worker n'est
 * même pas remplacée.
 */

export const JOURNEYS_CLOCK_COOKIE = 'horloge-des-parcours';

/** Dix ans, de part et d'autre : au-delà, le témoin est une erreur, pas un instant choisi. */
const MAX_OFFSET_MS = millisecondsFromDays(3_660);

/** L'écart demandé par le témoin, ou `null` : pas de témoin, un témoin illisible, ou hors des parcours. */
export function journeysClockOffsetMs(cookieHeader: string | null, environment: { NODE_ENV?: string; LOCAL_DEMO_USER?: string }): number | null {
  if (environment.NODE_ENV === 'production' || environment.LOCAL_DEMO_USER !== 'true') return null;
  const value = cookieValue(cookieHeader, JOURNEYS_CLOCK_COOKIE);
  if (value === undefined || !/^-?\d{1,13}$/.test(value)) return null;
  const offset = Number(value);
  return Math.abs(offset) <= MAX_OFFSET_MS ? offset : null;
}

/** Exécute la requête à l'horloge que son témoin demande, ou à l'heure réelle. */
export function runOnJourneysClock<T>(cookieHeader: string | null, work: () => T): T {
  const offset = journeysClockOffsetMs(cookieHeader, process.env);
  if (offset === null) return work();
  installSimulatedDate();
  return runWithClockOffset(offset, work);
}
