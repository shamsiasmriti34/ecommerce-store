import { Link } from "react-router-dom";
import { useWishList } from "../context/WishListContext";
import ProductCard from "../components/ProductCard";
import { FaHeart, FaTrash, FaShoppingCart, FaShoppingBag } from "react-icons/fa";
export default function WishList() {

    const { wishlists,clearWishlist } = useWishList();
    if (wishlists.length === 0) {
        return (
            <div className="container my-5 text-center py-5">
                <div className="mb-4 text-muted">
                    <FaHeart size={64} className="text-secondary opacity-50" />
                </div>
                <h2 className="fw-bold text-white mb-2">Your Wishlist is Empty</h2>
                <p className="text-muted mb-4">Tap the heart icon on products you love to save them here.</p>
                <Link to="/products" className="btn btn-primary px-4 py-2">
                    Explore Products
                </Link>
            </div>
        );
    }

    return (
        <div className="container my-5">
            <div className="d-flex align-items-center gap-3 mb-4 pb-2 border-bottom border-secondary border-opacity-25">
                <FaHeart className="text-danger fs-3" />
                <h2 className="fw-bold text-black mb-0">My Saved Items</h2>
                <span className="badge bg-secondary rounded-pill fs-6 ms-2">
                    {wishlists.length} {wishlists.length === 1 ? "item" : "items"}
                </span>
                <div className="ms-auto">
                    <button className="btn btn-danger " onClick={() => clearWishlist()} > clear wishlist</button>
                </div>
            </div>


            {/* Wishlist Responsive Card Grid Layout */}
            <div className="row g-4">
                {wishlists.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    )
}