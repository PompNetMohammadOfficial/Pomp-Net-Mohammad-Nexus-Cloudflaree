import panelModule from "./_pompnet_worker_no_sockets_probe.js";

export default {
  async fetch(request, env, ctx) {
    // Exercise only the imported module's health branch. The previous probe
    // forwarded "/" and accidentally ran the full panel/D1 request path,
    // so its 1101 result did not isolate module initialization.
    const healthUrl = new URL("/__pompnet_health", request.url);
    const response = await panelModule.fetch(new Request(healthUrl), env, ctx);
    const health = await response.json();
    const loaded = response.ok && health.ok === true && health.runtime === "alive";
    return new Response(JSON.stringify({
      ok: loaded,
      panel_module_loaded: loaded,
      health
    }), {
      status: loaded ? 200 : 503,
      headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }
    });
  }
};
