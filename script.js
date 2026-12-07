// Schatzsuche – NotePlan 3.21+ loads index.html directly (plugin.type "html"),
// so this file only holds the settings hook. Edit index.html, app.js and styles.css for the view.

// Called by NotePlan after the user saves the plugin settings.
// Tells every open Schatzsuche view to read its settings again.
globalThis.onSettingsUpdated = async function() {
  const ids = new Set(['main:joergoyen.Schatzsuche:Schatzsuche', 'joergoyen.Schatzsuche'])
  try {
    for (const w of (NotePlan.htmlWindows || [])) {
      const id = w && (w.customId || w.id)
      if (id && String(id).includes('Schatzsuche')) ids.add(String(id))
    }
  } catch (e) {}
  for (const id of ids) {
    try {
      // end with a plain string: NotePlan cannot pass a Promise back
      await HTMLView.runJavaScript('if (window.schatzsucheSettingsUpdated) window.schatzsucheSettingsUpdated(); "ok"', id)
    } catch (e) {
      // view not open under this id – the view also re-reads its settings when it comes back into view
    }
  }
}

