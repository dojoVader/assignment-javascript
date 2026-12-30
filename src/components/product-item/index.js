import { TemplateManager } from '../../utils/template-manager.js';

await TemplateManager.registerTemplate('product-item', '../components/product-item/index.html');

/**
 * A product card. All of its content comes from slots:
 * image, badge, title, price, color (one element per colour) and more-colors.
 *
 * Set the `product` property to show the info button. Clicking it fires a
 * `product-details` event with the product in event.detail, which opens <product-details>.
 * The cart button fires `add-to-cart` in the same way, which <shopping-cart> counts.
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
        if (product) this.shadowRoot.querySelector('.image-link')?.setAttribute('href', `#/products/${product.id}`);
    }

    addToCart() {
        this.dispatchEvent(new CustomEvent('add-to-cart', { bubbles: true, composed: true, detail: structuredClone(this.product) }));
    }

    showDetails() {
        this.dispatchEvent(new CustomEvent('product-details', { bubbles: true, composed: true, detail: this.product }));
    }
}

customElements.define('product-item', ProductItem);
