import { NavLink } from "react-router-dom";
import { useCart } from "../../context/CartContext"; 
import {
    FaShoppingBag,
    FaHome,
    FaHeart,
    FaShoppingCart
} from "react-icons/fa";

export default function Navbar() {
    const { totalItems } = useCart();

    // Enhanced classes for subtle hover transitions and custom color styles
    const navLinkClass = ({ isActive }) =>
        `nav-link d-flex align-items-center px-3 py-2 rounded-2 transition-all ${
            isActive 
                ? "text-primary fw-bold bg-dark-subtle" 
                : "text-light-50 hover-light"
        }`;

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm sticky-top border-bottom border-secondary border-opacity-25 py-3">
            <div className="container">
                {/* Brand with a tech-accent gradient color styling */}
                <NavLink className="navbar-brand fw-extrabold fs-4 tracking-tight text-white d-flex align-items-center" to="/">
                    <span className="text-primary me-1">Shop</span>Sphere
                </NavLink>

                <button
                    className="navbar-toggler border-0 shadow-none"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                    aria-controls="navbarNav"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarNav">
                    <div className="navbar-nav ms-auto gap-2 mt-3 mt-lg-0 align-items-lg-center">
                        <NavLink to="/" className={navLinkClass}>
                            <FaHome className="me-2" />
                            Home
                        </NavLink>

                        <NavLink to="/products" className={navLinkClass}>
                            <FaShoppingBag className="me-2" />
                            Products
                        </NavLink>

                        <NavLink to="/wishlist" className={navLinkClass}>
                            <FaHeart className="me-2" />
                            Wishlist
                        </NavLink>

                        {/* Cart Link with a clean, contained badge relative layout */}
                        <NavLink to="/cart" className={`${navLinkClass} position-relative pr-lg-3`}>
                            <FaShoppingCart className="me-2" />
                            <span className="me-2">Cart</span>
                            {totalItems > 0 && (
                                <span className="badge rounded-pill bg-danger fs-7 shadow-sm animate-pop">
                                    {totalItems}
                                </span>
                            )}
                        </NavLink>
                    </div>
                </div>
            </div>
        </nav>
    );
}