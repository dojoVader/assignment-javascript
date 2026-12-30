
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


export function navigate(path) {
    location.hash = path;                      // fires hashchange, which renders the view
}


function handleLinkClick(event) {
    const link = event.target.closest('a[data-links]');
    // Leave new-tab and other modified clicks to the browser
    if (!link || event.button !== 0 || event.metaKey || event.ctrlKey ||
        event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigate(link.getAttribute('data-links').replace(/^#/, ''));
}


export function bindRoutes(appRoutes, showNotFound) {
    routes = appRoutes;
    notFoundView = showNotFound;

    document.addEventListener('click', handleLinkClick);
    window.addEventListener('hashchange', renderTemplate);   // links, typed URLs, back and forward
    renderTemplate();
}
