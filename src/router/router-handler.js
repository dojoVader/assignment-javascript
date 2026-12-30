/**
 * @description Minimal routing for the application. It matches location.pathname against
 * the routes bound in main.js and renders the appropriate view.
 */

let routes = [];
let notFoundView = () => {};

export function handleRouteChange(routeName, callbackFunction) {
    callbackFunction();
}

export function renderTemplate() {
    for (const { pattern, view } of routes) {
        const match = location.pathname.match(pattern);
        if (match) return view(...match.slice(1));
    }
    notFoundView();
}

export function navigate(path) {
    history.pushState({}, '', path);
    renderTemplate();                          // pushState fires no event
}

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
 */
export function bindRoutes(appRoutes, showNotFound) {
    routes = appRoutes;
    notFoundView = showNotFound;

    document.addEventListener('click', handleLinkClick);
    window.addEventListener('popstate', renderTemplate);   // back and forward buttons

    renderTemplate();
}
