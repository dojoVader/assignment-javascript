import { TemplateManager } from '../../utils/template-manager.js';
import { renderPage } from '../../utils/render-page.js';

await TemplateManager.registerTemplate('page-not-found', 'page-not-found/index.html');

export function showNotFound() {
    renderPage('Page not found', TemplateManager.getTemplate('page-not-found'));
}
