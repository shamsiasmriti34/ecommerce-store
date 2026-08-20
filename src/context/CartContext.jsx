// src/context/CartContext.jsx
import { createContext, useContext, useState, useEffect } from "react";
import { getLocalStorage, setLocalStorage } from '../Services/localStorageService';

const CartContext = createContext();

// 2. Create the Provider Component
export function CartProvider({ children }) {
    const [cartItems, setCartItems] = useState(() => {
        const saved = getLocalStorage("cart_items");
        return saved ? saved : [];
    });

    useEffect(() => {
        setLocalStorage("cart_items", cartItems)
    }, [cartItems]);

    // Add a product to the cart (or increase quantity if it already exists)
    const addToCart = (product) => {
        setCartItems((prevItems) => {
            const existingItem = prevItems.find((item) => item.id === product.id);
            if (existingItem) {
                return prevItems.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...prevItems, { ...product, quantity: 1 }];
        });
    };

    // Remove item completely
    const removeFromCart = (id) => {
        setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
    };

    const clearCart = () => {
        setCartItems([]);
    }

    // Update quantity
    const updateQuantity = (id, amount) => {
        setCartItems((prevItems) =>
            prevItems.map((item) => {
                if (item.id === id) {
                    const newQty = item.quantity + amount;
                    return { ...item, quantity: Math.max(1, Math.min(item.stock || 99, newQty)) };
                }
                return item;
            })
        );
    };
    const isInCart = (productId)=>{
        return cartItems.some((item) => item.id === productId)};

    // Calculate total items (for Navbar badge)
    const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);
    const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const shipping = subtotal > 50 || subtotal === 0 ? 0 : 4.99; // Free shipping over $50
    const tax = subtotal * 0.08; // 8% sales tax
    const total = subtotal + shipping + tax;

    // 3. Broadcast everything your pages need through the value prop
    return (
        <CartContext.Provider
            value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart, isInCart, 
                totalItems, subtotal, shipping,tax,total }}
        >
            {children}
        </CartContext.Provider>
    );
}


export function useCart() {
    const context = useContext(CartContext);

    if (!context) {
        throw new Error("useCart must be used within a CartProvider");
    }

    return context;
}