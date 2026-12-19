export default {
  async fetch() {
    try {
      const panelModule = await import("./_pompnet_worker_no_sockets_probe.js");
      const panelWorker = panelModule?.default;
      const panelFetchAvailable = typeof panelWorker?.fetch === "function";
      return new Response(JSON.stringify({
        ok: panelFetchAvailable,
        diagnostic: "POMP NET PANEL MODULE DYNAMIC IMPORT",
        panel_module_loaded: panelFetchAvailable
      }), {
        status: panelFetchAvailable ? 200 : 500,
        headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
      });
    } catch (error) {
      return new Response(JSON.stringify({
        ok: false,
        diagnostic: "POMP NET PANEL MODULE DYNAMIC IMPORT",
        error_name: String(error?.name || "Error"),
        error_message: String(error?.message || error),
        error_stack: String(error?.stack || "").slice(0, 6000)
      }), {
        status: 200,
        headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
      });
    }
  }
};
