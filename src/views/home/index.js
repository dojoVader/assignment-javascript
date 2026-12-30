import { TemplateManager } from '../../utils/template-manager.js';
import { renderPage } from '../../utils/render-page.js';
import { createProductItem } from '../../components/product-item/create-product-item.js';

await TemplateManager.registerTemplate('home', 'home/index.html');

export async function showList() {
    const page = renderPage('Latest Collections', TemplateManager.getTemplate('home'));
    // Look these up now: the user may open another page while the data is loading
    const status = page.querySelector('.product-status');
    const grid = page.querySelector('.product-grid');

    try {
        const products = await loadData();
        grid.append(...products.map(createProductItem));
        status.remove();
    } catch (error) {
        console.error('Error loading products:', error);
        status.textContent = 'Sorry, we could not load the products. Please try again later.';
    }
}

async function loadData() {
    // Resolved from this file, because fetch paths are otherwise relative to the page
    const response = await fetch(new URL('../../data/inventory.json', import.meta.url));
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
}
