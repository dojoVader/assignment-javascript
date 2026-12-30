import { bindRoutes, handleRouteChange } from './router/router-handler.js';
import { TemplateManager } from './utils/template-manager.js';

const templates = new TemplateManager();
const pageTitle = document.querySelector('.page-title');
const mainApp = document.querySelector('#mainApp');

function renderPage(html = '', title = 'Latest Collections') {
    pageTitle.textContent = title;
    mainApp.innerHTML = html;
}

function showList() {
    renderPage();
    console.log('Product list page rendered');
}

function showCategory(categoryName) {
    renderPage();
    console.log(`Category page rendered for: ${categoryName}`);
}

function showProduct(productId) {
    renderPage();
    console.log(`Product page rendered for product ID: ${productId}`);
}

function showCheckout() {
    renderPage();
    console.log('Checkout page rendered');
}

function showNotFound() {
    renderPage(templates.getTemplate('not-found'), 'Page not found');
}

/**
 *  Defined Routes for our application
 */
const routes = [
    { pattern: /^\/(?:index\.html)?$/, view: () => handleRouteChange('home', showList) },
    { pattern: /^\/category\/([\w-]+)$/, view: (name) => handleRouteChange('category', () => showCategory(name)) },
    { pattern: /^\/products\/(\d+)$/,  view: (id) => handleRouteChange('product', () => showProduct(Number(id))) },
    { pattern: /^\/checkout$/,         view: () => handleRouteChange('checkout', showCheckout) },
];

// Load the template first, so it is ready if the first page is not found
await templates.registerTemplate('not-found', 'page-not-found.html');
bindRoutes(routes, showNotFound);
