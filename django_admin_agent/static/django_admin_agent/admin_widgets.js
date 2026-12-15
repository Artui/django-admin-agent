// Bootstrap for the saved widgets listed on an admin page. Loaded as an ES module by
// the list's template tag alone, so a page without the tag fetches none of this.
// Comments above the first statement never name the ES keyword: Django's hashed-name
// rewriting would start a match there.
const LISTS = "ag-ui-widgets.django-admin-agent-widgets";

// Synchronous from defineWidgets on: the lists start to load there, and words set in
// the same task reach every card before it is drawn.
function showWidgets(defineWidgets) {
  defineWidgets();
  for (const list of document.querySelectorAll(LISTS)) {
    const strings = list.getAttribute("data-widgets-strings");
    if (strings !== null) {
      list.strings = JSON.parse(strings);
    }
  }
}

// What draws the lists did not load: they stay empty, and the rest of the page works.
try {
  const entry = await import("./agents-web-components.widget.bundle.js");
  showWidgets(entry.defineWidgets);
} catch (error) {
  console.warn("django-admin-agent: saved widgets stay off:", error);
}
