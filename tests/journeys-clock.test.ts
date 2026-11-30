import assert from 'node:assert/strict';
import { afterEach, test } from 'node:test';
import { uninstallSimulatedDate } from '../lib/services/demo-clock.ts';
import { JOURNEYS_CLOCK_COOKIE, journeysClockOffsetMs, runOnJourneysClock } from '../lib/services/journeys-clock.ts';

/**
 * L'horloge fixée des parcours navigateur (docs/browser-journeys-contract.md,
 * « Horloge fixée ») : le témoin `horloge-des-parcours` décale l'heure d'une
 * requête, seulement hors production et avec l'utilisateur de démonstration ;
 * sans témoin, l'horloge du Worker reste l'horloge réelle, pas même remplacée.
 */

const RealDate = globalThis.Date;
const PARCOURS = { NODE_ENV: 'development', LOCAL_DEMO_USER: 'true' };
const ENVIRONNEMENT_DE_DEPART = { NODE_ENV: process.env.NODE_ENV, LOCAL_DEMO_USER: process.env.LOCAL_DEMO_USER };
/** Quatre jours, quatre minutes et cinq secondes, en arrière. */
const ECART_MS = -((4 * 24 * 60 + 4) * 60 + 5) * 1000;

afterEach(() => {
  uninstallSimulatedDate();
  for (const [cle, valeur] of Object.entries(ENVIRONNEMENT_DE_DEPART)) {
    if (valeur === undefined) delete process.env[cle];
    else process.env[cle] = valeur;
  }
});

function temoin(valeur: string): string {
  return `demo-farm=p67-semaine-telephone; ${JOURNEYS_CLOCK_COOKIE}=${valeur}; autre=1`;
}

test('le témoin donne l’écart, en millisecondes, positif ou négatif', () => {
  assert.equal(journeysClockOffsetMs(temoin(String(ECART_MS)), PARCOURS), ECART_MS);
  assert.equal(journeysClockOffsetMs(temoin('86400000'), PARCOURS), 86_400_000);
  assert.equal(journeysClockOffsetMs(temoin('0'), PARCOURS), 0);
});

test('sans témoin, ou un témoin illisible ou démesuré : l’heure réelle', () => {
  assert.equal(journeysClockOffsetMs(null, PARCOURS), null);
  assert.equal(journeysClockOffsetMs('demo-farm=p67', PARCOURS), null);
  for (const valeur of ['', 'demain', '12.5', '1e9', '-', '0x10', '99999999999999']) {
    assert.equal(journeysClockOffsetMs(temoin(valeur), PARCOURS), null, valeur);
  }
  // Plus de dix ans : une erreur, pas un instant choisi.
  assert.equal(journeysClockOffsetMs(temoin(String(3_661 * 24 * 3_600_000)), PARCOURS), null);
});

test('jamais en production, jamais sans l’utilisateur de démonstration', () => {
  assert.equal(journeysClockOffsetMs(temoin(String(ECART_MS)), { NODE_ENV: 'production', LOCAL_DEMO_USER: 'true' }), null);
  assert.equal(journeysClockOffsetMs(temoin(String(ECART_MS)), { NODE_ENV: 'development' }), null);
  assert.equal(journeysClockOffsetMs(temoin(String(ECART_MS)), { NODE_ENV: 'development', LOCAL_DEMO_USER: 'false' }), null);
});

test('la requête qui porte le témoin se joue à l’heure décalée, qui avance ensuite au rythme réel', () => {
  Object.assign(process.env, PARCOURS);
  const avant = RealDate.now();
  const lue = runOnJourneysClock(temoin(String(ECART_MS)), () => ({ now: Date.now(), date: new Date().getTime() }));
  const apres = RealDate.now();
  for (const instant of [lue.now, lue.date]) {
    assert.ok(instant >= avant + ECART_MS && instant <= apres + ECART_MS, `${instant} hors de [${avant + ECART_MS}, ${apres + ECART_MS}]`);
  }
  // Hors de la requête, l'horloge réelle.
  assert.ok(Math.abs(Date.now() - RealDate.now()) < 1_000);
});

test('sans témoin, la requête se joue à l’heure réelle et l’horloge n’est pas remplacée', () => {
  Object.assign(process.env, PARCOURS);
  const lue = runOnJourneysClock('demo-farm=p67', () => Date.now());
  assert.ok(Math.abs(lue - RealDate.now()) < 1_000);
  assert.equal(globalThis.Date, RealDate);
});

test('hors des parcours, le témoin est ignoré', () => {
  process.env.LOCAL_DEMO_USER = 'false';
  const lue = runOnJourneysClock(temoin(String(ECART_MS)), () => Date.now());
  assert.ok(Math.abs(lue - RealDate.now()) < 1_000);
  assert.equal(globalThis.Date, RealDate);
});
