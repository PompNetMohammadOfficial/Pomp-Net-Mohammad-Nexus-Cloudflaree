import panelModule from "./_pompnet_worker_no_sockets_probe.js";

export default {
  async fetch(request, env, ctx) {
    return panelModule.fetch(request, env, ctx);
  }
};
