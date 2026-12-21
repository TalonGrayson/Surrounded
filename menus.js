// Surrounded: make the side menus full height.
//
// Steam opens the main menu (and on some setups Quick Access) in their own small windows,
// which Millennium doesn't load themes into. This script runs in the Big Picture window,
// finds those windows through Steam's gamepad navigation, and adds the full-height rule
// to each one. It only adds a style; nothing else in those windows is touched.
(() => {
  if (window.__surroundedMenus) return;
  window.__surroundedMenus = true;

  const STYLE_ID = 'surrounded-side-panels';
  const CSS = `
    /* Main menu (left): no room kept for the hidden top bar and footer */
    .MpPJsmTR8Mc-:not(.nJb6Jf1jg10-),
    .cTzdmBsj0u8-:not(.sqoqMrIC9GY-) {
      height: 100% !important;
      margin-top: 0 !important;
      margin-bottom: 0 !important;
    }
    /* Quick Access (right) */
    .vAH3wKorak0-:not(.-eJ3d4HHysw-) { top: 0 !important; bottom: 0 !important; }
    .zubxFHIEp78-:not(.-eJ3d4HHysw-) { height: 100% !important; }
  `;

  function menuWindows() {
    const found = new Set();
    try {
      const sources = window.opener?.SteamUIStore?.m_GamepadNavigationManager?.m_rgGamepadInputSources;
      for (const source of Object.values(sources || {})) {
        const w = source?.m_targetWindow;
        if (w && /^(MainMenu|QuickAccess)_/.test(w.name)) found.add(w);
      }
    } catch { /* Steam changed its internals: do nothing */ }
    return found;
  }

  function apply() {
    for (const w of menuWindows()) {
      try {
        const doc = w.document;
        if (!doc?.head || doc.getElementById(STYLE_ID)) continue;
        const style = doc.createElement('style');
        style.id = STYLE_ID;
        style.textContent = CSS;
        doc.head.appendChild(style);
      } catch { /* window closing or not ready: try again next time */ }
    }
  }

  apply();
  // The menu windows can be created later or recreated, so check again every few seconds.
  setInterval(apply, 3000);
})();
