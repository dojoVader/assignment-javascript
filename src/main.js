import { bindRoutes, handleRouteChange } from './router/router-handler.js';
import { showList } from './views/home';
import { showCategory } from './views/category';
import { showProduct } from './views/product';
import { showCheckout } from './views/checkout';
import { showNotFound } from './views/page-not-found';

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
