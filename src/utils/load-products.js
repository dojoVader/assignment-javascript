let request = null;

// Loads inventory.json once and shares it between the views
export function loadProducts() {
    request ??= fetchProducts().catch((error) => {
        request = null;   // so the next page can try again
        throw error;
    });
    return request;
}

async function fetchProducts() {
    // Resolved from this file, because fetch paths are otherwise relative to the page
    const response = await fetch(new URL('../data/inventory.json', import.meta.url));
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
}
