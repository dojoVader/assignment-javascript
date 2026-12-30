const pageTitle = document.querySelector('.page-title');
const mainApp = document.querySelector('#mainApp');

/**
 * Shows a page: sets the heading and replaces the content of #mainApp.
 * Returns #mainApp so a view can fill in its template.
 */
export function renderPage(title, html = '') {
    pageTitle.textContent = title;
    mainApp.innerHTML = html;
    return mainApp;
}
