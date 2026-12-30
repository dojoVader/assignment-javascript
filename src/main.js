import { bindRoutes, handleRouteChange } from './router/router-handler.js';
import { showList } from './views/home/index.js';
import { showCategory } from './views/category/index.js';
import { showProduct } from './views/product/index.js';
import { showCheckout } from './views/checkout/index.js';
import { showNotFound } from './views/page-not-found/index.js';
import './components/product-item/index.js';
import './components/product-details/index.js';
import './components/shopping-cart/index.js';
import './components/cart-items/index.js';
import './components/checkout-form/index.js';

/**
 *  Defined Routes for our application
 */
const routes = [
    { pattern: /^\/$/,                view: () => handleRouteChange('home', showList) },
    { pattern: /^\/category\/([\w-]+)$/, view: (name) => handleRouteChange('category', () => showCategory(name)) },
    { pattern: /^\/products\/(\d+)$/,  view: (id) => handleRouteChange('product', () => showProduct(Number(id))) },
    { pattern: /^\/checkout$/,         view: () => handleRouteChange('checkout', showCheckout) },
];

bindRoutes(routes, showNotFound);
