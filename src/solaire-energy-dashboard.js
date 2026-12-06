const CARD_TAG = "solaire-energy-dashboard";
const CARD_VERSION = "0.1.0";

class SolaireEnergyDashboard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._prefs = null;
    this._loading = false;
    this._error = null;
  }

  setConfig(config) {
    this.config = config || {};
    this._render();
    this._loadPreferences();
  }

  set hass(hass) {
    this._hass = hass;
    if (this.isConnected && !this._prefs && !this._loading) {
      this._loadPreferences();
    }
  }

  getCardSize() {
    return 6;
  }

  async _loadPreferences() {
    if (!this._hass || this._loading || this._prefs) return;
    this._loading = true;
    this._error = null;
    this._render();

    try {
      // Home Assistant Energy preferences are the source of truth.
      this._prefs = await this._hass.callWS({ type: "energy/get_prefs" });
    } catch (err) {
      this._error = err?.message || String(err);
    } finally {
      this._loading = false;
      this._render();
    }
  }

  _getCount(key) {
    const value = this._prefs?.[key];
    return Array.isArray(value) ? value.length : 0;
  }

  _render() {
    const prefs = this._prefs;
    const sources = prefs?.energy_sources || [];
    const devices = prefs?.device_consumption || [];
    const gasDevices = prefs?.device_consumption_gas || [];
    const waterDevices = prefs?.device_consumption_water || [];

    const sourceRows = sources.map((source) => {
      const type = source.type || "source";
      const statistic = source.stat_energy_from || source.stat_energy_to || source.stat_consumption || "Statistique configurée";
      return `<li><strong>${this._escape(type)}</strong><span>${this._escape(statistic)}</span></li>`;
    }).join("");

    const deviceRows = devices.map((device) => {
      const name = device.name || device.stat_consumption || "Appareil";
      return `<li><span>${this._escape(name)}</span><small>${this._escape(device.stat_consumption || "")}</small></li>`;
    }).join("");

    this.shadowRoot.innerHTML = `
      <style>
        :host { display:block; color:var(--primary-text-color); }
        ha-card { padding:16px; }
        h2 { margin:0 0 14px; font-size:1.25rem; }
        h3 { margin:18px 0 8px; font-size:1rem; }
        .status { color:var(--secondary-text-color); padding:10px 0; }
        .grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(180px,1fr)); gap:10px; }
        .metric { background:var(--secondary-background-color); border-radius:12px; padding:12px; }
        .metric b { display:block; font-size:1.5rem; }
        ul { list-style:none; padding:0; margin:0; }
        li { display:flex; justify-content:space-between; gap:12px; padding:8px 0; border-bottom:1px solid var(--divider-color); overflow-wrap:anywhere; }
        small, li span:last-child { color:var(--secondary-text-color); }
        .note { color:var(--secondary-text-color); font-size:.9rem; margin-top:12px; }
      </style>
      <ha-card>
        <h2>Solaire Domotique – Energy Dashboard</h2>
        ${this._loading ? '<div class="status">Lecture de la configuration Énergie…</div>' : ""}
        ${this._error ? `<div class="status">Impossible de lire la configuration Énergie : ${this._escape(this._error)}</div>` : ""}
        ${prefs ? `
          <div class="grid">
            <div class="metric"><b>${sources.length}</b><span>Sources Énergie</span></div>
            <div class="metric"><b>${devices.length}</b><span>Appareils individuels</span></div>
            <div class="metric"><b>${gasDevices.length}</b><span>Appareils gaz</span></div>
            <div class="metric"><b>${waterDevices.length}</b><span>Appareils eau</span></div>
          </div>
          <h3>Sources configurées</h3>
          <ul>${sourceRows || "<li>Aucune source configurée.</li>"}</ul>
          <h3>Appareils individuels</h3>
          <ul>${deviceRows || "<li>Aucun appareil individuel configuré.</li>"}</ul>
          <p class="note">Cette version valide la détection automatique. Les répartitions et graphiques seront ajoutés après validation des statistiques Home Assistant.</p>
        ` : ""}
      </ha-card>
    `;
  }

  _escape(value) {
    return String(value ?? "").replace(/[&<>"']/g, (char) => ({
      "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
    })[char]);
  }
}

if (!customElements.get(CARD_TAG)) {
  customElements.define(CARD_TAG, SolaireEnergyDashboard);
}

window.customCards = window.customCards || [];
window.customCards.push({
  type: CARD_TAG,
  name: "Solaire Domotique Energy Dashboard",
  description: "Dashboard Énergie basé sur la configuration native Home Assistant."
});

console.info(`%c ${CARD_TAG} %c ${CARD_VERSION} `, "color:white;background:#03a9f4;font-weight:bold;", "color:#03a9f4;font-weight:bold;");
