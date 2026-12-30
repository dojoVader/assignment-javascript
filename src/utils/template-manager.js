
const TEMPLATE_PATH = new URL('../views/', import.meta.url);


export class TemplateManager {
    static templates = new Map();

    static registerTemplate(name, template) {
        return fetch(new URL(template, TEMPLATE_PATH))
            .then(response => {
                if (!response.ok) throw new Error(`HTTP ${response.status}`);
                return response.text();
            })
            .then(html => {
                TemplateManager.templates.set(name, html);
            })
            .catch(error => {
                console.error(`Error loading template "${name}":`, error);
            });
    }

    static renderTemplate(name, callbackFunc) {
        const template = TemplateManager.templates.get(name);
        if (template) {
            callbackFunc(template);
        }
    }

    static getTemplate(name) {
        return TemplateManager.templates.get(name);
    }
}
