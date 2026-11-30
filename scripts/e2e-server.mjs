import { spawn, spawnSync } from 'node:child_process';
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

/**
 * Le serveur des parcours navigateur (playwright.config.ts ;
 * docs/browser-journeys-contract.md) : la même application que la
 * production, démarrée sur le point d'entrée `e2e-worker.ts`, qui ajoute
 * l'horloge fixée des parcours (« Horloge fixée »), sans jamais toucher
 * `wrangler.jsonc`.
 *
 * La base locale est d'abord remise à zéro (scripts/reset-local-database.mjs,
 * qui vérifie aussi les réglages de démonstration de `.dev.vars`). Puis une
 * configuration locale est écrite sous `.wrangler/e2e/` (ignoré par Git) :
 * celle de la production, le point d'entrée seul changé ; `.dev.vars` est
 * recopié à côté, le runtime le lisant près de sa configuration. La base
 * locale reste celle des parcours, sous `.wrangler/state/`.
 *
 * Usage : node scripts/e2e-server.mjs <port>
 */
const port = process.argv[2] ?? '3100';
const root = process.cwd();
const directory = path.join(root, '.wrangler', 'e2e');

const reset = spawnSync(process.execPath, ['scripts/reset-local-database.mjs'], { stdio: 'inherit' });
if (reset.status !== 0) process.exit(reset.status ?? 1);

// `wrangler.jsonc` ne porte que des commentaires sur des lignes entières.
const production = JSON.parse(readFileSync('wrangler.jsonc', 'utf8').split('\n').filter((line) => !/^\s*\/\//.test(line)).join('\n'));
const parcours = {
  ...production,
  // Les chemins se lisent depuis le dossier du fichier : ils sont donnés en entier.
  main: path.join(root, 'e2e-worker.ts'),
  assets: { ...production.assets, directory: path.join(root, production.assets.directory) },
  d1_databases: production.d1_databases.map((database) => ({ ...database, migrations_dir: path.join(root, database.migrations_dir) })),
};

mkdirSync(directory, { recursive: true });
const configPath = path.join(directory, 'wrangler.jsonc');
writeFileSync(configPath, `${JSON.stringify(parcours, null, 2)}\n`);
copyFileSync('.dev.vars', path.join(directory, '.dev.vars'));
console.log(`Configuration des parcours écrite : ${path.relative(root, configPath)}`);

const server = spawn(process.execPath, ['node_modules/vinext/dist/cli.js', 'dev', '--host', '127.0.0.1', '--port', port], {
  stdio: 'inherit',
  env: { ...process.env, IRRIGATION_WRANGLER_CONFIG: configPath },
});
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => server.kill(signal));
server.on('exit', (code) => process.exit(code ?? 0));
