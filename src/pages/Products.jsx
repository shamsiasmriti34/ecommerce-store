import { useParams } from "react-router-dom";
import useProducts from "../hooks/useProducts";
import ProductCard from "../components/ProductCard";
import { formatCategoryName } from "../utils/formatText";
import NotFound from "./NotFound";
import Loading from "./Loading";

export default function Products() {
    const { category } = useParams();
    const { products, loading, error } = useProducts(category);

    if (loading) return <Loading message="Fetching Products..." />;
    if (error) return <NotFound error={error} />;
    if (!products || !products.length) return <NotFound error="Products Not Found" />;

    // Helper to format heading title
    const formattedTitle = category 
        ? formatCategoryName(category)
        : "All Products";

    return (
        <div className="container my-4">
            <h2 className="fw-bold mb-4">{formattedTitle}</h2>
            <div className="row g-4">
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
}