import { useEffect, useState } from "react";
import { getCategories } from "../services/productService";

export default function useCategories() {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        let isCurrent = true; 

        async function fetchCategories() {
            setLoading(true);
            setError("");
            try {
                const data = await getCategories();
                
                if (isCurrent) {
                    // DummyJSON returns an array directly: ["beauty", "fragrances", ...]
                    setCategories(Array.isArray(data) ? data : []);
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
        
        fetchCategories();

        return () => {
            isCurrent = false;
        };
    }, []);

    return { categories, loading, error };
}