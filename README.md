# assignment-javascript
Assignment for Building a Cart application 

Hi, so this is the assignment, but before you start, this is a simple explanation behind the rationale of building the project this way. 

In light of using no JavaScript framework, I decided to take advantage of the Web Component API because it's meant to replace the need for frameworks and libraries. It allows us to create reusable components that can be used across different projects without worrying about dependencies or conflicts with other code.

## Folder Structure and Classes

```text
assignment-javascript/
├── index.html
├── style.css
├── package.json
└── src/
    ├── main.js
    ├── components/
    │   ├── cart-items/
    │   ├── checkout-form/
    │   ├── product-details/
    │   ├── product-item/
    │   └── shopping-cart/
    ├── data/
    │   └── inventory.json
    ├── router/
    │   └── router-handler.js
    ├── utils/
    │   ├── cart-storage.js
    │   ├── fill-product-details.js
    │   ├── format-price.js
    │   ├── load-products.js
    │   ├── render-page.js
    │   └── template-manager.js
    └── views/
        ├── category/
        ├── checkout/
        ├── home/
        ├── page-not-found/
        └── product/
```

Each folder in `components/` and `views/` has an `index.html` (the template) and an `index.js` (the logic).

- **`src/components/`**: This folder contains all the re-usable components with the templates separated.
- **`src/data/`**: This folder contains the data for the products and categories.
- **`src/router/`**: This folder contains the router handler for the application.
- **`src/utils/`**: This folder contains utility functions for the application.
- **`src/views/`**: This folder contains the views for the application, which are rendered based on the routes defined in `main.js`.
- **`src/main.js`**: This is the entry point of the application, where the routes are defined and the router is initialized.


### Rational for custom classes:

**TemplateManager:** A simple static class that manages templates for the component, it keeps the template in memory and allows us to clone it when needed.

**CacheStorage:** A simple static class that manages the cart items in local storage, it allows us to add, remove and get items from the cart.

**Native Dispatch Event:** I initially had my mind on a Publish/Subscribe pattern, but I realized that the native dispatch event is a better approach because it's built-in and allows us to communicate between components without having to worry about dependencies or conflicts with other code.

### What could be better:

loadData refetches the data every time a route is changed, this could be improved by caching the data in memory and only fetching it once. This would improve the performance of the application.

