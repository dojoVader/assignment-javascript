import { TemplateManager } from '../../utils/template-manager.js';
import { fillProductDetails } from '../../utils/fill-product-details.js';

await TemplateManager.registerTemplate('product-details', '../components/product-details/index.html');

/**
 * A modal with the details of one product. Place it once in the page. It opens when a
 * `product-details` event reaches the document, with the product in event.detail:
 *
 *   document.dispatchEvent(new CustomEvent('product-details', { detail: product }));
 */
export class ProductDetails extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' }).innerHTML = TemplateManager.getTemplate('product-details') ?? '';
        this.dialog = this.shadowRoot.querySelector('dialog');
        this.dialog?.addEventListener('click', (event) => this.handleClick(event));
    }

    connectedCallback() {
        document.addEventListener('product-details', this.handleOpen);
        window.addEventListener('hashchange', this.handleClose);   // e.g. the back button
    }

    disconnectedCallback() {
        document.removeEventListener('product-details', this.handleOpen);
        window.removeEventListener('hashchange', this.handleClose);
    }

    handleOpen = (event) => {
        if (!this.dialog || !event.detail) return;
        this.fill(event.detail);
        if (!this.dialog.open) this.dialog.showModal();
        this.dialog.scrollTop = 0;
    };

    handleClose = () => this.dialog?.close();

    handleClick(event) {
        // The content covers the whole dialog, so a click on the dialog itself is on the backdrop
        if (event.target === this.dialog || event.target.closest('.close')) this.handleClose();
    }

    fill(product) {
        this.shadowRoot.querySelector('.title').textContent = product.name;
        fillProductDetails(this.shadowRoot, product);
    }
}

customElements.define('product-details', ProductDetails);
