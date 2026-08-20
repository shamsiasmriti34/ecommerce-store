
const BASE_URL = "https://dummyjson.com/products";

export async function getProducts() {
    const res = await fetch(BASE_URL);
     if (!res.ok) {
        const errorData = await res.json(); 
        throw new Error("Failed to fetch products.");
    }
    return await res.json();
}

export async function getProductById(id) {
    const res = await fetch(`${BASE_URL}/${id}`);
    if (!res.ok) {
        const errorData = await res.json(); 
        throw new Error(errorData.message || errorData.error || "Product not found.");
    }
    return await res.json();
}

export async function searchProducts(query) {}

export async function getCategories() {}

export async function getProductsByCategory(category) {}