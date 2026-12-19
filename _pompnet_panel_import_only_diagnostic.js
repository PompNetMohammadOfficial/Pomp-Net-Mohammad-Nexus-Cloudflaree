import panelModule from "./_pompnet_worker_no_sockets_probe.js";

export default {
  async fetch() {
    const imported = typeof panelModule?.fetch === "function";
    return new Response(JSON.stringify({
      ok: imported,
      module_imported: imported,
      fetch_export_type: typeof panelModule?.fetch
    }), {
      status: imported ? 200 : 503,
      headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }
    });
  }
};
