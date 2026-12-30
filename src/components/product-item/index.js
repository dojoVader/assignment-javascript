import { TemplateManager } from '../../utils/template-manager.js';

await TemplateManager.registerTemplate('product-item', '../components/product-item/index.html');

/**
 * A product card. All of its content comes from slots:
 * image, badge, title, price, color (one element per colour) and more-colors.
 *
 * Set the `product` property to show the info button. Clicking it fires a
 * `product-details` event with the product in event.detail, which opens <product-details>.
 */
export class ProductItem extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' }).innerHTML = TemplateManager.getTemplate('product-item') ?? '';
        this.infoButton = this.shadowRoot.querySelector('.info');
        this.infoButton?.addEventListener('click', () => this.showDetails());
        this.shadowRoot.querySelector('.add-to-cart')?.addEventListener('click', () => this.addToCart());
    }

    #product = null;

    get product() {
        return this.#product;
    }

    set product(product) {
        this.#product = product;
        if (this.infoButton) this.infoButton.hidden = !product;
    }

    addToCart() {
        // TODO: add this.product to the cart
    }

    showDetails() {
        this.dispatchEvent(new CustomEvent('product-details', { bubbles: true, composed: true, detail: this.product }));
    }
}

customElements.define('product-item', ProductItem);
