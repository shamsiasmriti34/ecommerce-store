import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import CartSummary from "./CartSummary.jsx";
import CartItem from "./CartItem.jsx";

export default function Cart() {
    const { cartItems,subtotal } = useCart();


    // Empty Cart UI
    if (cartItems.length === 0) {
        return (
            <div className="container mt-5 text-center py-5">
                <div className="card p-5 shadow-sm max-width-md mx-auto" style={{ maxWidth: "500px" }}>
                    <div className="mb-4">
                        <i className="bi bi-cart-x text-muted" style={{ fontSize: "4rem" }}></i>
                    </div>
                    <h2>Your Cart is Empty</h2>
                    <p className="text-muted">Looks like you haven't added anything to your cart yet.</p>
                    <Link to="/products" className="btn btn-primary btn-lg mt-3">
                        Continue Shopping
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="container mt-5 pb-5">
            <h1 className="mb-4 font-weight-bold">Shopping Cart</h1>

            <div className="row g-4">
                {/* Left Column: Cart Items List */}
                <CartItem />

                {/* Right Column: Cart Summary Card */}
                <CartSummary subtotal={subtotal} />
            </div>
        </div>
    );
}