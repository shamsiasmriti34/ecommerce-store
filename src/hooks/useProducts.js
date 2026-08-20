import { useEffect, useState } from "react";
import { getProducts } from "../services/productService";


export default function useProducts() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [products, setProducts] = useState([]);

    useEffect(() => {
        let isCurrent = true; // 1. Create a flag

        async function fetchProducts() {
            setLoading(true);
            setError("");
            try {
                const data = await getProducts();
                
                // 2. Only update state if this component instance is still active
                if (isCurrent) {
                    setProducts(data.products);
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
        
        fetchProducts();

        // 3. Clean up and flip the flag when the component unmounts
        return () => {
            isCurrent = false;
        };
    }, []);

    return { products, loading, error };
}