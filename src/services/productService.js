
const BASE_URL = "https://dummyjson.com/products";

export async function getProducts() {
    const res = await fetch(`${BASE_URL}?limit=0`); 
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

export async function getCategories() {
    const res=await fetch(`${BASE_URL}/category-list`);
    if(!res.ok){
        const errorData=await res.json();
        throw new Error(errorData.message || errorData.error || "Failed to fetch Category.")
    }
    return await res.json();
}

export async function getProductsByCategory(category) {
    const res=await fetch(`${BASE_URL}/category/${category}`);
     if(!res.ok){
        const errorData=await res.json();
        throw new Error(errorData.message || errorData.error || "products not found.")
    }
    return await res.json();
}