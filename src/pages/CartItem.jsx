import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import { IoTrashBin } from "react-icons/io5";

export default function CartItem() {
    const { cartItems, updateQuantity, removeFromCart } = useCart();
    return (
        <div className="col-lg-8">
            <div className="card shadow-sm border-0">
                <div className="card-body p-4">
                    {cartItems.map((item, index) => (
                        <div key={item.id}>
                            <div className="row align-items-center py-3">
                                {/* Product Image */}
                                <div className="col-3 col-md-2 text-center">
                                    <img
                                        src={item.thumbnail}
                                        alt={item.title}
                                        className="img-fluid rounded border p-1 cart-product-img"
                                    />
                                </div>

                                {/* Product Title & Individual Price */}
                                <div className="col-9 col-md-4">
                                    <h6 className="mb-1 text-truncate" title={item.title}>
                                        <Link to={`/products/${item.id}`} className="text-dark text-decoration-none font-weight-bold">
                                            {item.title}
                                        </Link>
                                    </h6>
                                    <p className="text-muted mb-0">${item.price.toFixed(2)} each</p>
                                </div>

                                {/* Quantity Controls */}
                                <div className="col-6 col-md-3 mt-3 mt-md-0">
                                    <div className="input-group input-group-sm qty-btn" >
                                        {item.quantity > 1 ? (
                                            <button
                                                className="btn btn-outline-secondary"
                                                onClick={() => updateQuantity(item.id, -1)}
                                            >
                                                -
                                            </button>
                                        ) : (
                                            <button className="btn btn-outline-secondary" disabled>
                                                -
                                            </button>
                                        )}

                                        <span className="form-control text-center bg-light">{item.quantity}</span>
                                        { item.quantity<item.stock?(
                                             <button
                                            className="btn btn-outline-secondary"
                                            onClick={() => updateQuantity(item.id, 1)}
                                        >
                                            +
                                        </button>
                                        ):(
                                             <button className="btn btn-outline-secondary" disabled>
                                                +
                                            </button>
                                        
                                        )}
                                       
                                    </div>
                                </div>

                                {/* Total Price & Delete Button */}
                                <div className="col-6 col-md-3 text-end mt-3 mt-md-0">
                                    <span className="h6 d-block mb-1 font-weight-bold">
                                        ${(item.price * item.quantity).toFixed(2)}
                                    </span>
                                    <button
                                        className="btn btn-sm btn-outline-danger"
                                        onClick={() => removeFromCart(item.id)}
                                    >
                                       <IoTrashBin />
                                    </button>
                                </div>
                            </div>
                            {/* Add separator line between all items except the last one */}
                            {index < cartItems.length - 1 && <hr className="text-muted opacity-25" />}
                        </div>
                    ))}
                </div>
            </div>

            <div className="mt-3">
                <Link to="/products" className="btn btn-outline-secondary">
                    ← Continue Shopping
                </Link>
            </div>
        </div>
    )
}