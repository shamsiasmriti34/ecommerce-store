import { useEffect, useState } from "react";
import { getProductById } from "../services/productService";

export default function useProduct(id) {
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let isCurrent = true;
        if (!id) {
            setLoading(false);
            return;
        }

        async function fetchProduct() {
            setLoading(true);
            setError("");
            setProduct(null);
            try {
                const data = await getProductById(id);
                console.log(data);
                if (isCurrent) {
                    setProduct(data);
                }
            } catch (err) {
                if (isCurrent) {
                    setError(err.message || "Failed to fetch product details");
                }
            } finally {
                if (isCurrent) {
                    setLoading(false);
                }
            }
        }

        fetchProduct();

        return () => {
            isCurrent = false;
        };
    }, [id]);

    return { product, loading, error };
}