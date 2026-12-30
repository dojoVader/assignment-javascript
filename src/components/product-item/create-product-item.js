import './index.js';

const NEW_FOR_DAYS = 30;

// CSS backgrounds for the colour names used in inventory.json
const SWATCHES = {
    'Beige': '#d9c7a3',
    'Black': '#1b1b1b',
    'Blue': '#2f5fb3',
    'Brown': '#6f4429',
    'Burgundy': '#7a2e3d',
    'Camel': '#c19a6b',
    'Cream': '#f3ead7',
    'Crimson': '#b01e3f',
    'Green': '#4c5f4a',
    'Grey': '#8d8d8d',
    'Khaki': '#77704f',
    'Leopard': 'radial-gradient(#3b2414 30%, #c8964f 35%)',
    'Light Blue': '#9dbbd6',
    'Multicolour': 'conic-gradient(#d9534f, #f0c04c, #5aa469, #3f7cc4, #d9534f)',
    'Mustard': '#d19a1f',
    'Natural': '#e2cfa8',
    'Navy': '#1f2a4d',
    'Olive': '#6b6b3a',
    'Pink': '#dc8fae',
    'Red': '#a8272d',
    'Tan': '#c58a4e',
    'Teal': '#1f8a94',
    'White': '#ffffff',
    'Yellow': '#efbb3a',
};

function slotted(tag, slot, text = '') {
    const element = document.createElement(tag);
    element.slot = slot;
    element.textContent = text;
    return element;
}

function formatPrice(amount, currency) {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount);
}

function getBadge(product) {
    if (product.salePrice !== null) return 'Sale';
    const ageInDays = (Date.now() - new Date(product.dateAdded)) / 86_400_000;
    return ageInDays <= NEW_FOR_DAYS ? 'New In' : '';
}


export function createProductItem(product) {
    const item = document.createElement('product-item');

    const image = slotted('img', 'image');
    image.loading = 'lazy';
    image.alt = product.image.alt;
    image.src = product.image.url;

    const title = slotted('a', 'title', product.name);
    title.dataset.links = `#/products/${product.id}`;

    const price = slotted('span', 'price', formatPrice(product.salePrice ?? product.price, product.currency));
    if (product.salePrice !== null) {
        const oldPrice = document.createElement('s');
        oldPrice.className = 'old-price';
        oldPrice.textContent = formatPrice(product.price, product.currency);
        price.prepend(oldPrice, ' ');
    }

    item.append(image, title, price);

    for (const name of new Set(product.variants.map((variant) => variant.colour))) {
        const color = slotted('span', 'color');
        color.style.background = SWATCHES[name] ?? '#d4d4d4';
        //Rounded look to make it appear stylish
        color.style.borderRadius = '50%';
        color.title = name;
        color.setAttribute('role', 'img');
        color.setAttribute('aria-label', name);
        item.append(color);
    }

    const badge = getBadge(product);
    if (badge) item.append(slotted('span', 'badge', badge));

    return item;
}
