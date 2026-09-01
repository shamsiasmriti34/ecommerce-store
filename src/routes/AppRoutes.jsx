import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";
import { CartProvider } from "../context/CartContext";

import Layout from "../components/layout/Layout";

import Home from "../pages/Home";
import Products from "../pages/Products";
import Categories from "../pages/Categories";
import ProductDetails from "../pages/ProductDetails";
import Cart from "../pages/Cart";
import WishList from "../pages/WishList";
import Checkout from "../pages/Checkout";
import NotFound from "../pages/NotFound";
import { WishListProvider } from "../context/WishListContext";

export default function AppRoutes() {
    return (
        <BrowserRouter>
            <CartProvider>
                <WishListProvider>
                    <Routes>

                        <Route element={<Layout />}>

                            <Route path="/" element={<Home />} />

                            <Route path="/categories" element={<Categories />} />

                            <Route path="/products" element={<Products />} />

                            <Route path="/products/category/:category" element={<Products />} />

                            <Route path="/products/:id" element={<ProductDetails />} />

                            <Route path="/cart" element={<Cart />} />

                            <Route path="/wishlist" element={<WishList />} />

                            <Route path="/checkout" element={<Checkout />} />

                            <Route path="*" element={<NotFound />} />

                        </Route>

                    </Routes>
                </WishListProvider>
            </CartProvider>
        </BrowserRouter>
    );
}