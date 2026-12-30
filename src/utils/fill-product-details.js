import { formatPrice } from './format-price.js';


export function fillProductDetails(root, product) {
    const find = (selector) => root.querySelector(selector);
    const onSale = product.salePrice !== null;

    find('.image').src = product.image.url;
    find('.image').alt = product.image.alt;
    find('.collection').textContent = `${product.category.join(', ')} · ${product.collection.join(', ')}`;
    find('.current-price').textContent = formatPrice(onSale ? product.salePrice : product.price, product.currency);
    find('.old-price').textContent = onSale ? formatPrice(product.price, product.currency) : '';
    find('.description').textContent = product.description;
    find('.colour').textContent = product.colour;
    find('.units').textContent = product.units;
    find('.sku').textContent = product.sku;
    find('.sizes').replaceChildren(...product.variants.map(createSize));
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
