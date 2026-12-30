import { TemplateManager } from '../../utils/template-manager.js';
import { formatPrice } from '../../utils/format-price.js';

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
        const find = (selector) => this.shadowRoot.querySelector(selector);
        const onSale = product.salePrice !== null;

        find('.image').src = product.image.url;
        find('.image').alt = product.image.alt;
        find('.collection').textContent = `${product.category.join(', ')} · ${product.collection.join(', ')}`;
        find('.title').textContent = product.name;
        find('.current-price').textContent = formatPrice(onSale ? product.salePrice : product.price, product.currency);
        find('.old-price').textContent = onSale ? formatPrice(product.price, product.currency) : '';
        find('.description').textContent = product.description;
        find('.colour').textContent = product.colour;
        find('.units').textContent = product.units;
        find('.sku').textContent = product.sku;
        find('.sizes').replaceChildren(...product.variants.map(createSize));
    }
}

function createSize({ size, units }) {
    const item = document.createElement('li');
    item.textContent = size;
    if (units === 0) {
        item.className = 'sold-out';
        const note = document.createElement('span');
        note.className = 'visually-hidden';
        note.textContent = ' (sold out)';
        item.append(note);
    }
    return item;
}

customElements.define('product-details', ProductDetails);
