import useProducts from "../hooks/useProducts";
import ProductCard from "../components/ProductCard";
import NotFound from "./NotFound";
import Loading from "./Loading";

export default function Products() {
    const { products, loading, error } = useProducts();

    if (loading) return <Loading message="Fetching Products" />;
    if (error) return <NotFound error={error} />;
    if (!products || !products.length) return <NotFound error="Products Not Found" />;

    return (
        <div className="container my-4">
            <div className="row g-4">
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
}