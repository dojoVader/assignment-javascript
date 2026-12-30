const pageTitle = document.querySelector('.page-title');
const mainApp = document.querySelector('#mainApp');


export function renderPage(title, html = '') {
    pageTitle.textContent = title;
    mainApp.innerHTML = html;
    return mainApp;
}
