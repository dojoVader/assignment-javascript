import { TemplateManager } from '../../utils/template-manager.js';
import { renderPage } from '../../utils/render-page.js';
import { loadProducts } from '../../utils/load-products.js';
import { createProductItem } from '../../components/product-item/create-product-item.js';

await TemplateManager.registerTemplate('home', 'home/index.html');

export async function showList() {
    const page = renderPage('Latest Collections', TemplateManager.getTemplate('home'));
    // Look these up now: the user may open another page while the data is loading
    const status = page.querySelector('.product-status');
    const grid = page.querySelector('.product-grid');

    try {
        const products = await loadProducts();
        grid.append(...products.map(createProductItem));
        status.remove();
    } catch (error) {
        console.error('Error loading products:', error);
        status.textContent = 'Sorry, we could not load the products. Please try again later.';
    }
}
