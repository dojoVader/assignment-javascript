import { TemplateManager } from '../../utils/template-manager.js';
import { CartStorage } from '../../utils/cart-storage.js';
import { navigate } from '../../router/router-handler.js';

await TemplateManager.registerTemplate('checkout-form', '../components/checkout-form/index.html');

export class CheckoutForm extends HTMLElement {
    #items = [];
    #placed = false;

    constructor() {
        super();
        this.attachShadow({ mode: 'open' }).innerHTML = TemplateManager.getTemplate('checkout-form') ?? '';
        this.form = this.shadowRoot.querySelector('form');
        this.form?.addEventListener('submit', (event) => this.placeOrder(event));
        for (const button of this.shadowRoot.querySelectorAll('.home')) {
            button.addEventListener('click', () => navigate('/'));
        }
    }

    connectedCallback() {
        document.addEventListener('cart-change', this.handleChange);
        this.render(CartStorage.load());
    }

    disconnectedCallback() {
        document.removeEventListener('cart-change', this.handleChange);
    }

    handleChange = (event) => this.render(event.detail);

    render(items) {
        if (!this.form || this.#placed) return;
        this.#items = items;
        const isEmpty = items.length === 0;
        this.form.hidden = isEmpty;
        this.shadowRoot.querySelector('.nothing').hidden = !isEmpty;
        this.shadowRoot.querySelector('.layout').classList.toggle('empty', isEmpty);
    }

    // The browser only fires submit when every field is valid
    placeOrder(event) {
        event.preventDefault();
        if (this.#placed || this.#items.length === 0) return;
        this.#placed = true;

        // TODO: send the order to a server. For now it only empties the cart.
        const customer = Object.fromEntries(new FormData(this.form));
        const count = this.#items.reduce((total, item) => total + item.quantity, 0);
        this.dispatchEvent(new CustomEvent('cart-clear', { bubbles: true, composed: true }));

        const done = this.shadowRoot.querySelector('.done');
        done.querySelector('.message').textContent =
            `Thanks, ${customer.name}. Your order of ${count === 1 ? '1 item' : `${count} items`} has been placed.`;
        this.shadowRoot.querySelector('.layout').hidden = true;
        done.hidden = false;
        done.querySelector('h2').focus();
    }
}

customElements.define('checkout-form', CheckoutForm);
