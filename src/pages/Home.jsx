import { Link } from "react-router-dom";
import useProducts from "../hooks/useProducts";
import useCategories from "../hooks/useCategories";
import ProductCard from "../components/ProductCard";
import CategoryCard from "../components/CategoryCard";
import Slider from "./Slider";
import Loading from "./Loading";

import { 
    FaShippingFast, 
    FaShieldAlt, 
    FaSyncAlt, 
    FaHeadset, 
    FaFire 
} from "react-icons/fa";

export default function Home() {
    const { products, loading: productsLoading } = useProducts();
    const { categories, loading: categoriesLoading } = useCategories();
    const featuredProducts = products ? products.slice(0, 4) : [];

    return (
        <div className="homepage-wrapper">
            <Slider />

            {/* 2. Value Proposition Bar */}
            <section className="container mb-5">
                <div className="row g-4 text-center">
                    <div className="col-6 col-md-3">
                        <div className="p-3 bg-dark text-light rounded border border-secondary border-opacity-25 h-100">
                            <FaShippingFast className="text-primary fs-2 mb-2" />
                            <h6 className="fw-bold mb-1">Free Shipping</h6>
                            <p className="small text-muted mb-0">On orders over $50</p>
                        </div>
                    </div>
                    <div className="col-6 col-md-3">
                        <div className="p-3 bg-dark text-light rounded border border-secondary border-opacity-25 h-100">
                            <FaShieldAlt className="text-primary fs-2 mb-2" />
                            <h6 className="fw-bold mb-1">Secure Payments</h6>
                            <p className="small text-muted mb-0">100% encrypted checkout</p>
                        </div>
                    </div>
                    <div className="col-6 col-md-3">
                        <div className="p-3 bg-dark text-light rounded border border-secondary border-opacity-25 h-100">
                            <FaSyncAlt className="text-primary fs-2 mb-2" />
                            <h6 className="fw-bold mb-1">30-Day Returns</h6>
                            <p className="small text-muted mb-0">Hassle-free guarantee</p>
                        </div>
                    </div>
                    <div className="col-6 col-md-3">
                        <div className="p-3 bg-dark text-light rounded border border-secondary border-opacity-25 h-100">
                            <FaHeadset className="text-primary fs-2 mb-2" />
                            <h6 className="fw-bold mb-1">24/7 Support</h6>
                            <p className="small text-muted mb-0">Dedicated help desk</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. Shop By Category Grid */}
            <section className="container mb-5">
                <div className="d-flex align-items-center justify-content-between mb-4">
                    <h3 className="fw-bold mb-0">Shop by Category</h3>
                    <Link to="/categories" className="text-primary text-decoration-none fw-semibold">
                        View All
                    </Link>
                </div>

                {categoriesLoading ? (
                    <Loading message="Loading Categories..." />
                ) : (
                    <div className="row g-4">
                        {categories.slice(0, 8).map((cat, index) => (
                            <CategoryCard key={cat || index} category={cat} />
                        ))}
                    </div>
                )}
            </section>

            {/* 4. Featured / Trending Products Showcase */}
            <section id="featured" className="container mb-5">
                <div className="d-flex align-items-center justify-content-between mb-4">
                    <div className="d-flex align-items-center gap-2">
                        <FaFire className="text-danger fs-4" />
                        <h3 className="fw-bold text-white mb-0">Trending Products</h3>
                    </div>
                    <Link to="/products" className="btn btn-outline-primary btn-sm">
                        Browse Catalog
                    </Link>
                </div>

                {productsLoading ? (
                    <Loading message="Loading Featured Products..." />
                ) : (
                    <div className="row g-4">
                        {featuredProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                )}
            </section>

            {/* 5. Promotional Offer Banner */}
            <section className="container mb-5">
                <div className="bg-primary bg-gradient text-white rounded-4 p-5 text-center position-relative overflow-hidden shadow-lg">
                    <h2 className="display-6 fw-bold mb-2">Get 20% Off Your First Purchase</h2>
                    <p className="lead mb-4 opacity-75">
                        Subscribe to our newsletter and unlock exclusive discounts today.
                    </p>
                    <div className="row justify-content-center">
                        <div className="col-12 col-md-6">
                            <form onSubmit={(e) => e.preventDefault()} className="d-flex gap-2">
                                <input 
                                    type="email" 
                                    className="form-control form-control-lg border-0" 
                                    placeholder="Enter your email address"
                                />
                                <button type="submit" className="btn btn-dark btn-lg px-4 text-nowrap">
                                    Subscribe
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}