export default {
  async fetch() {
    return new Response(JSON.stringify({
      ok: true,
      worker: "POMP NET MOHAMMAD RUNTIME CHECK",
      runtime: "alive",
      timestamp: new Date().toISOString()
    }), {
      status: 200,
      headers: {
        "content-type": "application/json; charset=utf-8",
        "cache-control": "no-store"
      }
    });
  }
};
