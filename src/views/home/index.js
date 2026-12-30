import { TemplateManager } from '../../utils/template-manager.js';
import { renderPage } from '../../utils/render-page.js';

await TemplateManager.registerTemplate('home', 'home/index.html');

export function showList() {
    renderPage('Latest Collections', TemplateManager.getTemplate('home'));
}
