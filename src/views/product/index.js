import { TemplateManager } from '../../utils/template-manager.js';
import { renderPage } from '../../utils/render-page.js';

await TemplateManager.registerTemplate('product', 'product/index.html');

export function showProduct(productId) {
    const page = renderPage('Product', TemplateManager.getTemplate('product'));
    page.querySelector('[data-product-id]').textContent = productId;
}
