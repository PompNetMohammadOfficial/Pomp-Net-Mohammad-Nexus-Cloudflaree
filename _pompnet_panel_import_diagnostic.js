import panelWorker from "./_worker.js";

export default {
  async fetch(request) {
    const panelFetchAvailable = typeof panelWorker?.fetch === "function";
    return new Response(JSON.stringify({
      ok: panelFetchAvailable,
      diagnostic: "POMP NET PANEL MODULE IMPORT",
      panel_module_loaded: panelFetchAvailable
    }), {
      status: panelFetchAvailable ? 200 : 500,
      headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
    });
  }
};
