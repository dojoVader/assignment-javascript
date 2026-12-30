import { TemplateManager } from '../../utils/template-manager.js';
import { renderPage } from '../../utils/render-page.js';

await TemplateManager.registerTemplate('checkout', 'checkout/index.html');

export function showCheckout() {
    renderPage('Checkout', TemplateManager.getTemplate('checkout'));
}
