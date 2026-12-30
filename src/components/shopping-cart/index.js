import { TemplateManager } from '../../utils/template-manager.js';
import { CartStorage } from '../../utils/cart-storage.js';

await TemplateManager.registerTemplate('shopping-cart', '../components/shopping-cart/index.html');


export class ShoppingCart extends HTMLElement {
    #items = CartStorage.load();

    constructor() {
        super();
        this.attachShadow({ mode: 'open' }).innerHTML = TemplateManager.getTemplate('shopping-cart') ?? '';
        this.button = this.shadowRoot.querySelector('button');
        this.countLabel = this.shadowRoot.querySelector('.count');
    }

    connectedCallback() {
        document.addEventListener('add-to-cart', this.handleAdd);
        document.addEventListener('cart-quantity', this.handleQuantity);
        document.addEventListener('cart-clear', this.handleClear);
        window.addEventListener('storage', this.handleStorage);   // changes made in other tabs
        // The popovertarget attribute cannot see outside the shadow DOM, but this property can
        if (this.button) this.button.popoverTargetElement = document.getElementById(this.getAttribute('menu'));
        this.render();
    }

    disconnectedCallback() {
        document.removeEventListener('add-to-cart', this.handleAdd);
        document.removeEventListener('cart-quantity', this.handleQuantity);
        document.removeEventListener('cart-clear', this.handleClear);
        window.removeEventListener('storage', this.handleStorage);
    }

    get count() {
        return this.#items.reduce((total, item) => total + item.quantity, 0);
    }

    handleAdd = (event) => {
        const product = event.detail;
        const item = this.#items.find((item) => item.id === product.id);
        if (item) item.quantity += 1;
        else this.#items.push({ ...product, quantity: 1 });
        this.update();
    };

    handleQuantity = (event) => {
        const { id, quantity } = event.detail;
        if (quantity > 0) {
            const item = this.#items.find((item) => item.id === id);
            if (item) item.quantity = quantity;
        } else {
            this.#items = this.#items.filter((item) => item.id !== id);
        }
        this.update();
    };

    handleClear = () => {
        this.#items = [];
        this.update();
    };

    handleStorage = () => {
        this.#items = CartStorage.load();
        this.render();
        this.notify();
    };

    update() {
        CartStorage.save(this.#items);
        this.render();
        this.notify();
    }

    notify() {
        this.dispatchEvent(new CustomEvent('cart-change', { bubbles: true, detail: structuredClone(this.#items) }));
    }

    render() {
        if (!this.button) return;
        const count = this.count;
        const items = count === 1 ? '1 item' : `${count} items`;
        this.button.setAttribute('aria-label', `Open cart, ${items}`);
        this.countLabel.textContent = count > 99 ? '99+' : count;
        this.countLabel.hidden = count === 0;
    }
}

customElements.define('shopping-cart', ShoppingCart);
