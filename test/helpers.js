// Fake player: replaces the global fetch so no test touches the network.
export function mockPlayer(t, { alive = true, playing = false, media } = {}) {
  const state = { alive, playing, media, calls: [] };
  t.mock.method(globalThis, 'fetch', async (url, init) => {
    const endpoint = new URL(url).pathname.slice(1);
    state.calls.push({ endpoint, body: JSON.parse(init.body) });
    if (!state.alive) {
      throw new Error('connect ECONNREFUSED');
    }
    const ok = (data) => ({
      ok: true,
      status: 200,
      json: async () => ({ ErrorCode: 'None', ...data }),
    });
    if (endpoint === 'IsAlive' || endpoint === 'StartVideo') return ok({});
    if (endpoint === 'IsPlaying') return ok({ IsPlaying: state.playing });
    if (endpoint === 'LastMedia') return ok(state.media ?? {});
    return { ok: false, status: 404, json: async () => ({}) };
  });
  return state;
}

export const MEDIA = { Id: 'a1b2', Title: 'Dune', PosterUrl: 'http://x/p.jpg' };
