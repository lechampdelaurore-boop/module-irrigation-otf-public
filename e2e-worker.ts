import siteWorker from './site-worker';
import { runOnJourneysClock } from './lib/services/journeys-clock';

/**
 * Le point d'entrée du serveur des parcours navigateur (playwright.config.ts,
 * scripts/e2e-server.mjs), jamais déployé : `wrangler.jsonc` garde
 * `site-worker.ts`. C'est le Worker de production, tel quel, à une chose
 * près : une requête qui porte le témoin `horloge-des-parcours` se joue à
 * l'instant fixé que le parcours a choisi (`lib/services/journeys-clock.ts`,
 * docs/browser-journeys-contract.md, « Horloge fixée »). Sans le témoin,
 * rien ne change.
 */

type FetchHandler = { fetch: (request: Request, env: unknown, context: unknown) => Promise<Response> };

const e2eWorker: FetchHandler = {
  ...siteWorker,
  fetch(request: Request, env: unknown, context: unknown): Promise<Response> {
    return runOnJourneysClock(request.headers.get('cookie'), () => siteWorker.fetch(request, env, context));
  },
};

export default e2eWorker;
