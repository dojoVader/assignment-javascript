// Resolved from this file, so it works whatever page URL the router has set
const TEMPLATE_PATH = new URL('../views/', import.meta.url);

/**
 * A simple template manager that allows registering and rendering HTML templates. Allows easy loading of templates from folders
 */
export class TemplateManager {
    constructor() {
        this.templates = new Map();
    }

    registerTemplate(name, template) {
        return fetch(new URL(template, TEMPLATE_PATH))
            .then(response => {
                if (!response.ok) throw new Error(`HTTP ${response.status}`);
                return response.text();
            })
            .then(html => {
                this.templates.set(name, html);
            })
            .catch(error => {
                console.error(`Error loading template "${name}":`, error);
            });
    }

    renderTemplate(name, callbackFunc) {
        const template = this.templates.get(name);
        if (template) {
            callbackFunc(template);
        }
    }

    getTemplate(name) {
        return this.templates.get(name);
    }


}