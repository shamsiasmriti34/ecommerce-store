import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { FaCreditCard, FaLock, FaArrowLeft, FaShoppingBag } from "react-icons/fa";

export default function Checkout() {
    const { cartItems, totalItems, subtotal,shipping,tax,total, } = useCart();

    const [formData, setFormData] = useState({
        firstName: "", lastName: "", email: "", address: "", 
        city: "", zip: "", cardName: "", cardNumber: "", expiry: "", cvc: ""
    });

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handlePlaceOrder = (e) => {
        e.preventDefault();
        alert("Thank you for your order! Processing payment...");
    };

    // Empty Cart State View
    if (cartItems.length === 0) {
        return (
            <div className="container my-3 text-center py-5">
                <div className="mb-4 text-muted"><FaShoppingBag size={64} /></div>
                <h2 className="fw-bold mb-3">Your Cart is Empty</h2>
                <p className="text-muted mb-4">You cannot proceed to checkout without items in your shopping bag.</p>
                <Link to="/products" className="btn btn-primary px-4 py-2">
                    Continue Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="container my-3">
            <h2 className="fw-bold text-black-50 mb-4 pb-2 border-bottom border-secondary border-opacity-25">
                Secure Checkout
            </h2>

            <form onSubmit={handlePlaceOrder} className="row g-4">
                
                {/* LEFT SIDE: Billing & Payment Information Forms */}
                <div className="col-lg-7">
                    
                    {/* Shipping Address Fields */}
                    <div className="card bg-dark text-light border-secondary border-opacity-25 shadow-sm p-4 mb-4">
                        <h5 className="fw-bold text-white mb-4">1. Shipping Information</h5>
                        <div className="row g-3">
                            <div className="col-md-6">
                                <label className="form-label small text-white-50">First Name</label>
                                <input type="text" name="firstName" required className="form-control bg-transparent border-secondary text-white shadow-none" onChange={handleInputChange} />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label small text-white-50">Last Name</label>
                                <input type="text" name="lastName" required className="form-control bg-transparent border-secondary text-white shadow-none" onChange={handleInputChange} />
                            </div>
                            <div className="col-12">
                                <label className="form-label small text-white-50">Email Address</label>
                                <input type="email" name="email" required className="form-control bg-transparent border-secondary text-white shadow-none" onChange={handleInputChange} />
                            </div>
                            <div className="col-12">
                                <label className="form-label small text-white-50">Street Address</label>
                                <input type="text" name="address" required className="form-control bg-transparent border-secondary text-white shadow-none" placeholder="Apartment, suite, unit, etc." onChange={handleInputChange} />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label small text-white-50">City</label>
                                <input type="text" name="city" required className="form-control bg-transparent border-secondary text-white shadow-none" onChange={handleInputChange} />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label small text-white-50">ZIP / Postal Code</label>
                                <input type="text" name="zip" required className="form-control bg-transparent border-secondary text-white shadow-none" onChange={handleInputChange} />
                            </div>
                        </div>
                    </div>

                    {/* Payment Information Fields */}
                    <div className="card bg-dark text-light border-secondary border-opacity-25 shadow-sm p-4">
                        <h5 className="fw-bold text-white mb-4 d-flex align-items-center justify-content-between">
                            <span>2. Payment Details</span>
                            <FaCreditCard className="text-primary" />
                        </h5>
                        <div className="row g-3">
                            <div className="col-12">
                                <label className="form-label small text-white-50">Name on Card</label>
                                <input type="text" name="cardName" required className="form-control bg-transparent border-secondary text-white shadow-none" onChange={handleInputChange} />
                            </div>
                            <div className="col-12">
                                <label className="form-label small text-white-50">Card Number</label>
                                <input type="text" name="cardNumber" maxLength="16" required className="form-control bg-transparent border-secondary text-white shadow-none" placeholder="1234 5678 9101 1121" onChange={handleInputChange} />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label small text-white-50">Expiration Date</label>
                                <input type="text" name="expiry" placeholder="MM/YY" required className="form-control bg-transparent border-secondary text-white shadow-none" onChange={handleInputChange} />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label small text-white-50">CVC / CVV</label>
                                <input type="password" name="cvc" maxLength="3" required className="form-control bg-transparent border-secondary text-white shadow-none" placeholder="•••" onChange={handleInputChange} />
                            </div>
                        </div>
                    </div>

                    {/* Back Link Option */}
                    <div className="mt-3">
                        <Link to="/cart" className="text-primary text-decoration-none small d-inline-flex align-items-center gap-2">
                            <FaArrowLeft size={12} /> Back to Shopping Cart
                        </Link>
                    </div>
                </div>

                {/* RIGHT SIDE: Sticky Order Summary & Pay Button Panel */}
                <div className="col-lg-5 position-lg-sticky top-0" style={{ height: "fit-content" }}>
                    <div className="card bg-dark text-light border-secondary border-opacity-25 shadow-sm p-4">
                        <h5 className="fw-bold text-white mb-3">Order Summary</h5>
                        
                        {/* Cart Item Row List Container */}
                        <div className="overflow-auto mb-3 pe-1" style={{ maxHeight: "240px" }}>
                            {cartItems.map((item) => (
                                <div key={item.id} className="d-flex align-items-center gap-3 py-2 border-bottom border-secondary border-opacity-10">
                                    <div className="position-relative bg-light rounded px-2 py-1 text-dark text-center" style={{ minWidth: "40px" }}>
                                        <span className="small fw-bold">x{item.quantity}</span>
                                    </div>
                                    <div className="flex-grow-1 min-w-0">
                                        <h6 className="mb-0 text-white text-truncate small">{item.title}</h6>
                                        <small className="text-white-50">${item.price.toFixed(2)} each</small>
                                    </div>
                                    <span className="text-white small fw-semibold">
                                        ${(item.price * item.quantity).toFixed(2)}
                                    </span>
                                </div>
                            ))}
                        </div>

                        {/* Price Calculations breakdown layout */}
                        <div className="d-flex justify-content-between small text-white-50 mb-2">
                            <span>Subtotal ({totalItems} items)</span>
                            <span>${subtotal.toFixed(2)}</span>
                        </div>
                        <div className="d-flex justify-content-between small text-white-50 mb-3">
                            <span>Shipping</span>
                            <span>{shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</span>
                        </div>

                        <hr className="border-secondary border-opacity-50 my-3" />

                        <div className="d-flex justify-content-between fw-bold text-white fs-5 mb-4">
                            <span>Total Due</span>
                            <span className="text-primary">${total.toFixed(2)}</span>
                        </div>

                        {/* Secure Action Button */}
                        <button type="submit" className="btn btn-primary btn-lg w-100 d-flex align-items-center justify-content-center gap-2 shadow-sm py-2 fs-6">
                            <FaLock size={14} /> Place Secure Order
                        </button>

                        <div className="text-center text-white-50 small mt-3 d-flex align-items-center justify-content-center gap-1">
                            <FaLock size={10} className="text-success" /> 256-Bit Encrypted Secure Connection
                        </div>
                    </div>
                </div>

            </form>
        </div>
    );
}