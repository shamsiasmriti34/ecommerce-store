import { Link, useParams } from "react-router-dom";
import useProduct from "../hooks/useProduct";
import NotFound from "./NotFound";
import Loading from "./Loading";
import { useCart } from "../context/CartContext";
import { useWishList } from "../context/WishListContext";

export default function ProductDetails() {
    const { id } = useParams();
    const { product, loading, error } = useProduct(id);
    const { addToCart } = useCart();
    const { addToWishList } = useWishList();

    if (loading) return <Loading message="Fetching Product Details" />;
    if (error) return <NotFound error={error} />
    if (!product) return <NotFound error="Product Not Found" />;

    return (
        <div className="container mt-5">
            <Link to="/products" className="btn btn-outline-secondary mb-4">← Back to Products</Link>

            <div className="row align-items-center">
                <div className="col-md-6 text-center">
                    <img
                        src={product.thumbnail}
                        alt={product.title}
                        className="img-fluid rounded shadow"
                        style={{ maxHeight: "400px", objectFit: "contain" }}
                    />
                </div>
                <div className="col-md-6">
                    <h1 className="display-5 font-weight-bold">{product.title}</h1>
                    <h2 className="fw-bold text-success">${product.price}</h2>
                    <p className="lead text-muted">{product.description}</p>
                    <hr />
                    <p><strong>Brand:</strong> {product.brand || "Generic"}</p>
                    <p><strong>Category:</strong> {product.category}</p>
                    <p><strong>Stock Status:</strong> {product.availabilityStatus}</p>
                    <button
                        className="btn btn-primary btn-lg mt-3"
                        onClick={() => {
                            addToCart(product);
                        }}
                    >
                        Add to Cart
                    </button>
                    <button
                        className="btn btn-secondary btn-lg mt-3"
                        onClick={() => {
                            addToWishList(product);
                        }}
                    >
                        Add to Wish List
                    </button>
                </div>
            </div>
        </div>
    );
}