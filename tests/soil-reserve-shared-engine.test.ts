import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { bedSoilReserve, dayBounds } from '../lib/domain/soil-reserve/gauge.ts';
import { VERSION_MOTEUR } from '../lib/domain/soil-reserve/shared-engine/moteur-hydrique.mjs';
import { SHARED_ENGINE_COPY } from '../lib/domain/soil-reserve/shared-engine/version.ts';
import { bareDay, crop, cropDay, dates, declaration, dryDays, observation, soilInput, soilRecord } from './support/soil-reserve-fixtures.ts';

/**
 * Le branchement de la jauge sur le moteur hydrique commun
 * (docs/shared-engine-adapter-contract.md) : la copie figée du moteur, les
 * passages entre tronçons, le sol qui ne retient rien et la consommation
 * impossible d'un couvert. L'ancien calcul, l'interrupteur et la comparaison
 * du matin sont retirés depuis la PR 3.
 */

const D1 = '2026-06-01';
const at = (date: string, hours: number) => new Date(dayBounds(date).from + hours * 3_600_000).toISOString();

const ENGINE_FOLDER = new URL('../lib/domain/soil-reserve/shared-engine/', import.meta.url);

test('la copie figée du moteur commun : chaque fichier a l’empreinte du manifeste, et aucun autre fichier n’est là', () => {
  for (const [file, fingerprint] of Object.entries(SHARED_ENGINE_COPY.files)) {
    assert.equal(createHash('sha256').update(readFileSync(new URL(file, ENGINE_FOLDER))).digest('hex'), fingerprint, file);
  }
  const folder = fileURLToPath(ENGINE_FOLDER);
  const present = readdirSync(folder, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => path.relative(folder, path.join(entry.parentPath, entry.name)).split(path.sep).join('/'));
  assert.deepEqual(present.sort(), [...Object.keys(SHARED_ENGINE_COPY.files), 'version.ts'].sort());
});

test('la copie figée du moteur commun : la version du manifeste est celle du moteur et de chaque en-tête, le commit est entier', () => {
  assert.equal(VERSION_MOTEUR, SHARED_ENGINE_COPY.version);
  assert.match(SHARED_ENGINE_COPY.commit, /^[0-9a-f]{40}$/);
  for (const file of Object.keys(SHARED_ENGINE_COPY.files).filter((name) => name !== 'NOTICE')) {
    const banner = `/* Moteur hydrique commun (OTF et Tlaloc) v${SHARED_ENGINE_COPY.version}. Licence PolyForm Shield 1.0.0 (LICENSE, NOTICE).`;
    assert.ok(readFileSync(new URL(file, ENGINE_FOLDER), 'utf8').startsWith(banner), `${file} : en-tête de version et de licence`);
  }
  assert.match(readFileSync(new URL('NOTICE', ENGINE_FOLDER), 'utf8'), /^Required Notice: /m);
});

test('les passages culture, sol nu, engrais vert puis culture gardent le % du plein', () => {
  const days = dates(D1, 8);
  const waterDays = days.map((date, index) => (index < 2 || index >= 6 ? cropDay(date, [crop({ etmMm: 3 })]) : bareDay(date, 4)));
  const gauge = bedSoilReserve(soilInput({
    waterDays,
    observations: [observation(80, at(D1, 6))],
    surfaceDeclarations: [declaration(days[2], 'bare'), declaration(days[4], 'green-manure-full')],
  }));
  assert.deepEqual(gauge.map((day) => day.mode), ['crop', 'crop', 'bare', 'bare', 'cover', 'cover', 'crop', 'crop']);
  assert.ok(gauge.every((day) => day.stateMm !== null), 'la jauge reste connue d’un bout à l’autre');
  // Du sol nu à l'engrais vert, à 30 cm tous deux, l'état passe tel quel ; de l'engrais vert à la culture, à 50 cm, le % du plein reste.
  assert.equal(gauge[4].capacityMm, gauge[3].capacityMm);
  assert.ok(Math.abs(gauge[4].startMm! - gauge[3].stateMm!) < 1e-12);
  assert.ok(gauge[6].capacityMm! > gauge[5].capacityMm!);
  assert.ok(Math.abs(gauge[6].startMm! / gauge[6].capacityMm! - gauge[5].stateMm! / gauge[5].capacityMm!) < 1e-12);
});

test('un sol qui ne retient rien (0 mm/m) vaut un sol absent : « Inconnue : aucune RFU saisie pour sa parcelle »', () => {
  const days = dates(D1, 3);
  const gauge = bedSoilReserve(soilInput({
    waterDays: days.map((date) => cropDay(date, [crop({ etmMm: 2 })])),
    rain: new Map([[days[0], { mm: 0, nature: 'gauge' }], [days[1], { mm: 12, nature: 'gauge' }], [days[2], { mm: 0, nature: 'gauge' }]]),
    // 0,4 mm/m au laboratoire, arrondi à 0 mm/m : une faute de saisie.
    soilRecords: [soilRecord({ labRfuMmPerMeter: 0.4 })],
    observations: [observation(50, at(D1, 6))],
  }));
  // L'ancien calcul, retiré, y comptait un état de 0 mm et tout l'apport en drainage (D-301).
  for (const day of gauge) {
    assert.deepEqual([day.mode, day.capacityMm, day.stateMm, day.drainageMm, day.unknown], [null, null, null, 0, { kind: 'no-soil' }]);
  }
});

test('un sol sans réserve au milieu des jours coupe le suivi : le tronçon suivant part inconnu, « pas encore de départ »', () => {
  const days = dates(D1, 5);
  const gauge = bedSoilReserve(soilInput({
    waterDays: days.map((date) => cropDay(date, [crop({ etmMm: 2 })])),
    soilRecords: [
      soilRecord(),
      soilRecord({ labRfuMmPerMeter: 0.4, effectiveFrom: days[2], recordedAt: `${days[2]}T08:00:00.000Z` }),
      soilRecord({ effectiveFrom: days[3], recordedAt: `${days[3]}T08:00:00.000Z` }),
    ],
    observations: [observation(50, at(D1, 6)), observation(60, at(days[4], 12))],
  }));
  assert.deepEqual(gauge.map((day) => day.stateMm === null), [false, false, true, true, false]);
  assert.deepEqual(gauge[2].unknown, { kind: 'no-soil' });
  assert.deepEqual(gauge[3].unknown, { kind: 'not-started' });
  assert.equal(gauge[4].restart, 'observation');
});

test('une consommation impossible sous un couvert (ET0 négative) rend le jour inconnu au lieu d’un nombre faux', () => {
  const days = dates(D1, 3);
  const gauge = bedSoilReserve(soilInput({
    waterDays: [bareDay(days[0], 4), bareDay(days[1], -1), bareDay(days[2], 4)],
    rain: dryDays(days),
    observations: [observation(50, at(D1, 6))],
    surfaceDeclarations: [declaration(D1, 'green-manure-full')],
  }));
  // L'ancien calcul, retiré, comptait une consommation négative : la jauge montait sans eau (D-301).
  assert.deepEqual([gauge[0].restart, gauge[0].unknown], ['observation', null]);
  assert.deepEqual([gauge[1].stateMm, gauge[1].unknown], [null, { kind: 'missing-et0', date: days[1] }]);
  assert.deepEqual([gauge[2].stateMm, gauge[2].unknown], [null, { kind: 'missing-et0', date: days[1] }]);
});
