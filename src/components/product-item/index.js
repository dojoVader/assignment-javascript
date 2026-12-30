import { TemplateManager } from '../../utils/template-manager.js';

await TemplateManager.registerTemplate('product-item', '../components/product-item/index.html');

/**
 * A product card. All of its content comes from slots:
 * image, badge, like, liked, title, price, color (one element per colour) and more-colors.
 *
 * The `liked` attribute holds the like state. Clicking the button toggles it and
 * fires a `like-change` event with { liked } in event.detail.
 */
export class ProductItem extends HTMLElement {
    static observedAttributes = ['liked'];

    constructor() {
        super();
        this.attachShadow({ mode: 'open' }).innerHTML = TemplateManager.getTemplate('product-item') ?? '';
        this.likeButton = this.shadowRoot.querySelector('.like');
        this.likeButton?.addEventListener('click', () => this.toggleLike());
    }

    attributeChangedCallback() {
        this.likeButton?.setAttribute('aria-pressed', this.hasAttribute('liked'));
    }

    toggleLike() {
        const liked = this.toggleAttribute('liked');
        this.dispatchEvent(new CustomEvent('like-change', { bubbles: true, detail: { liked } }));
    }
}

customElements.define('product-item', ProductItem);
