import { TemplateManager } from '../../utils/template-manager.js';
import { renderPage } from '../../utils/render-page.js';
import { loadProducts } from '../../utils/load-products.js';
import { fillProductDetails } from '../../utils/fill-product-details.js';
import { showNotFound } from '../page-not-found/index.js';

await TemplateManager.registerTemplate('product', 'product/index.html');

export async function showProduct(productId) {
    const status = renderPage('Product', '<p class="product-status" role="status">Loading product…</p>').firstElementChild;
    window.scrollTo(0, 0);

    try {
        const product = (await loadProducts()).find(({ id }) => id === productId);
        if (!status.isConnected) return;   // the user has already opened another page
        if (!product) return showNotFound();

        const page = renderPage(product.name, TemplateManager.getTemplate('product'));
        fillProductDetails(page, product);
        page.querySelector('.add-to-cart').addEventListener('click', () => {
            document.dispatchEvent(new CustomEvent('add-to-cart', { detail: structuredClone(product) }));
        });
    } catch (error) {
        console.error('Error loading the product:', error);
        status.textContent = 'Sorry, we could not load this product. Please try again later.';
    }
}
