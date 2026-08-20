import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
export default function CartSummary() {

    const {subtotal,shipping,tax,total,clearCart } = useCart();

    return (
        <div className="col-lg-4">
            <div className="card shadow-sm border-0 bg-light">
                <div className="card-body p-4">
                    <h4 className="card-title mb-4 font-weight-bold">Order Summary</h4>

                    <div className="d-flex justify-content-between mb-2">
                        <span className="text-muted">Subtotal</span>
                        <span className="font-weight-bold">${subtotal.toFixed(2)}</span>
                    </div>

                    <div className="d-flex justify-content-between mb-2">
                        <span className="text-muted">Shipping</span>
                        <span>{shipping === 0 ? <strong className="text-success">FREE</strong> : `$${shipping.toFixed(2)}`}</span>
                    </div>

                    <div className="d-flex justify-content-between mb-3">
                        <span className="text-muted">Estimated Tax</span>
                        <span>${tax.toFixed(2)}</span>
                    </div>

                    <hr />

                    <div className="d-flex justify-content-between mb-4">
                        <span className="h5 font-weight-bold">Total</span>
                        <span className="h4 font-weight-bold text-primary">${total.toFixed(2)}</span>
                    </div>

                    <Link to="/checkout" className="btn btn-primary btn-lg w-100 shadow-sm" disabled>
                        Proceed to Checkout
                    </Link>
                    <button
                        className="btn btn-danger btn-lg w-100 shadow-sm  mt-3"
                        onClick={() => clearCart()}
                    >
                        Clear Cart
                    </button>

                    {subtotal < 50 && (
                        <div className="alert alert-info mt-3 mb-0 py-2 text-center free-shipping" >
                            Add <strong>${(50 - subtotal).toFixed(2)}</strong> more for <strong>FREE shipping!</strong>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}