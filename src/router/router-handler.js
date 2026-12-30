/**
 * @description Minimal routing for the application. It matches the URL hash (e.g., #/category/women)
 * against the routes bound in main.js and renders the appropriate view.
 */

let routes = [];
let notFoundView = () => {};

export function handleRouteChange(routeName, callbackFunction) {
    callbackFunction();
}

export function renderTemplate() {
    const path = location.hash.slice(1) || '/';   // no hash means home
    for (const { pattern, view } of routes) {
        const match = path.match(pattern);
        if (match) return view(...match.slice(1));
    }
    notFoundView();
}

// Triggers a route change
export function navigate(path) {
    location.hash = path;                      // fires hashchange, which renders the view
}

// Registers on the whole document in case we deal with dynamic content
function handleLinkClick(event) {
    const link = event.target.closest('a[data-links]');
    // Leave new-tab and other modified clicks to the browser
    if (!link || event.button !== 0 || event.metaKey || event.ctrlKey ||
        event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigate(link.getAttribute('data-links').replace(/^#/, ''));
}

/**
 * Registers the routes, starts listening for navigation and renders the current page.
 * Call it once, when the application starts.
 * @param appRoutes - The routes to bind
 * @param showNotFound - The function to call when a route is not found
 */
export function bindRoutes(appRoutes, showNotFound) {
    routes = appRoutes;
    notFoundView = showNotFound;

    document.addEventListener('click', handleLinkClick);
    window.addEventListener('hashchange', renderTemplate);   // links, typed URLs, back and forward

    renderTemplate();
}
