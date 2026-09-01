import { useEffect, useState } from "react";
import { getProducts, getProductsByCategory } from "../services/productService";

export default function useProducts(category = null) {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [products, setProducts] = useState([]);

    useEffect(() => {
        let isCurrent = true; 

        async function fetchProductsData() {
            setLoading(true);
            setError("");
            try {
                const data = category 
                    ? await getProductsByCategory(category) 
                    : await getProducts();
                
                if (isCurrent) {
                    setProducts(data.products || []);
                }
            } catch (err) {
                if (isCurrent) {
                    setError(err.message || "Something went wrong");
                }
            } finally {
                if (isCurrent) {
                    setLoading(false);
                }
            }
        }
        
        fetchProductsData();

        return () => {
            isCurrent = false;
        };
    }, [category]);

    return { products, loading, error };
}