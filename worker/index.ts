import { Container, getRandom } from '@cloudflare/containers';

export class StatementParserContainer extends Container {
  defaultPort = 8787;
  sleepAfter = '10m';
  pingEndpoint = '/api/health';
  enableInternet = true;
}

interface Env {
  ASSETS: Fetcher;
  STATEMENT_PARSER: DurableObjectNamespace<StatementParserContainer>;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname.startsWith('/api/')) {
      const container = await getRandom(env.STATEMENT_PARSER, 3);
      await container.startAndWaitForPorts();
      return container.fetch(request);
    }

    return env.ASSETS.fetch(request);
  }
};
