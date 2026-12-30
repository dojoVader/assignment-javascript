export class CartStorage {
    static KEY = 'kewo-cart';


    static load() {
        try {
            const items = JSON.parse(localStorage.getItem(CartStorage.KEY));
            return Array.isArray(items) ? items.filter(CartStorage.isValidItem) : [];
        } catch (error) {
            console.error('Error loading the cart:', error);
            return [];
        }
    }

    static save(items) {
        try {
            localStorage.setItem(CartStorage.KEY, JSON.stringify(items));
        } catch (error) {
            console.error('Error saving the cart:', error);
        }
    }

    static isValidItem(item) {
        return Number.isInteger(item?.id) && typeof item.name === 'string' && typeof item.price === 'number'
            && Number.isInteger(item.quantity) && item.quantity > 0;
    }
}
