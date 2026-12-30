import { TemplateManager } from '../../utils/template-manager.js';
import { renderPage } from '../../utils/render-page.js';

await TemplateManager.registerTemplate('category', 'category/index.html');

export function showCategory(categoryName) {
    const title = categoryName[0].toUpperCase() + categoryName.slice(1);
    const page = renderPage(title, TemplateManager.getTemplate('category'));
    page.querySelector('[data-category]').textContent = title;
}
