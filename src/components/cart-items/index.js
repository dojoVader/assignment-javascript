import { TemplateManager } from '../../utils/template-manager.js';
import { CartStorage } from '../../utils/cart-storage.js';
import { formatPrice } from '../../utils/format-price.js';
import { navigate } from '../../router/router-handler.js';

await TemplateManager.registerTemplate('cart-items', '../components/cart-items/index.html');

const getPrice = (item) => item.salePrice ?? item.price;

export class CartItems extends HTMLElement {
    #rows = new Map();   // product id -> <li>, so the buttons keep focus when the cart changes

    constructor() {
        super();
        this.attachShadow({ mode: 'open' }).innerHTML = TemplateManager.getTemplate('cart-items') ?? '';
        this.shadowRoot.querySelector('.checkout')?.addEventListener('click', () => {
            this.closest('[popover]')?.hidePopover();
            navigate('/checkout');
        });
    }

    connectedCallback() {
        document.addEventListener('cart-change', this.handleChange);
        this.render(CartStorage.load());
    }

    disconnectedCallback() {
        document.removeEventListener('cart-change', this.handleChange);
    }

    handleChange = (event) => this.render(event.detail);

    setQuantity(id, quantity) {
        this.dispatchEvent(new CustomEvent('cart-quantity', { bubbles: true, composed: true, detail: { id, quantity } }));
    }

    render(items) {
        const find = (selector) => this.shadowRoot.querySelector(selector);
        if (!find('ul')) return;

        const ids = new Set(items.map((item) => item.id));
        for (const [id, row] of this.#rows) {
            if (ids.has(id)) continue;
            row.remove();
            this.#rows.delete(id);
        }

        for (const item of items) {
            if (!this.#rows.has(item.id)) {
                const row = this.createRow(item);
                this.#rows.set(item.id, row);
                find('ul').append(row);
            }
            this.updateRow(this.#rows.get(item.id), item);
        }

        const isEmpty = items.length === 0;
        find('.empty').hidden = !isEmpty;
        find('ul').hidden = isEmpty;
        find('.summary').hidden = isEmpty;
        find('.checkout').hidden = isEmpty;
        if (!isEmpty) {
            const total = items.reduce((sum, item) => sum + getPrice(item) * item.quantity, 0);
            find('.total').textContent = formatPrice(total, items[0].currency);
        }
    }

    createRow(item) {
        const row = this.shadowRoot.querySelector('template').content.cloneNode(true).querySelector('li');
        const find = (selector) => row.querySelector(selector);

        find('img').src = item.image.url;
        find('.name').textContent = item.name;
        find('.colour').textContent = item.colour;
        find('.quantity').setAttribute('aria-label', `Quantity of ${item.name}`);
        find('.remove').setAttribute('aria-label', `Remove ${item.name}`);

        find('.decrease').addEventListener('click', () => this.setQuantity(item.id, Number(find('.value').textContent) - 1));
        find('.increase').addEventListener('click', () => this.setQuantity(item.id, Number(find('.value').textContent) + 1));
        find('.remove').addEventListener('click', () => {
            this.setQuantity(item.id, 0);
            this.shadowRoot.querySelector('h2').focus();   // the focused button is gone
        });
        return row;
    }

    updateRow(row, item) {
        row.querySelector('.value').textContent = item.quantity;
        row.querySelector('.decrease').disabled = item.quantity === 1;
        row.querySelector('.price').textContent = formatPrice(getPrice(item) * item.quantity, item.currency);
    }
}

customElements.define('cart-items', CartItems);
