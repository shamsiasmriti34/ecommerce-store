import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWishList } from "../context/WishListContext";
import { FaHeart, FaShoppingCart, FaCheck } from "react-icons/fa";

export default function ProductCard({ product }) {
    const { isInCart, addToCart } = useCart();
    const { isInWishlist, addToWishList, removeFromWishList } = useWishList();

    const inCart = isInCart(product.id);
    const inWishlist = isInWishlist(product.id);

    const handleWishlistClick = () => {
        if (inWishlist) {
            removeFromWishList(product.id);
        } else {
            addToWishList(product);
        }
    };

    return (
        <div className="col-sm-6 col-md-4 col-lg-3">
            <div className="card h-100 shadow-sm product-card">

                {/* Floating Wishlist Button */}
                <button
                    className={`wishlist-btn ${inWishlist ? "active" : ""}`}
                    onClick={handleWishlistClick}
                    title={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
                    aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
                >
                    <FaHeart />
                </button>

                {/* Image Wrapper with Hover Overlay */}
                <div className="product-img-wrapper">
                    <img
                        src={product.thumbnail}
                        className="card-img-top img-fluid card-img"
                        alt={product.title}
                    />

                    {/* Dark Overlay & Details Button revealed on hover */}
                    <div className="hover-overlay">
                        <Link
                            to={`/products/${product.id}`}
                            className="btn btn-light btn-sm fw-semibold shadow-sm px-3"
                        >
                            Details
                        </Link>
                    </div>
                </div>

                {/* Card Body */}
                <div className="card-body flex-grow-1 d-flex flex-column p-3">
                    <div>
                        <h5 className="card-title product-title">
                            {product.title}
                        </h5>
                        <h4 className="fw-bold text-primary product-price mb-3">
                            ${product.price.toFixed(2)}
                        </h4>
                    </div>
                    {/* Bottom Action: Cart Button Only */}
                    <div className="mt-auto">
                        {inCart ? (
                            <button className="btn w-100 cart-btn btn-success" disabled>
                                <FaCheck className="me-1" /> Added
                            </button>
                        ) : (
                            <button
                                className="btn w-100 cart-btn btn-primary"
                                onClick={() => addToCart(product)}
                            >
                                <FaShoppingCart className="me-1" /> Add to Cart
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}