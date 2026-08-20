import { Link } from "react-router-dom";
import {
    FaFacebookF,
    FaTwitter,
    FaInstagram,
    FaLinkedinIn,
    FaEnvelope
} from "react-icons/fa";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-dark text-light border-top border-secondary border-opacity-25 mt-5 pt-5 pb-3">
            <div className="container">
                <div className="row g-4">

                    {/* Column 1: Brand & About */}
                    <div className="col-lg-4 col-md-6">
                        <h5 className="text-white fw-bold mb-3">
                            <span className="text-primary">Shop</span>Sphere
                        </h5>
                        <p className="text-white small">
                            Your ultimate destination for curated premium beauty, cosmetics, and everyday essentials. Seamless shopping, delivered right to your door.
                        </p>
                        {/* Social Icons */}
                        <div className="d-flex gap-2 mt-3">
                            <a href="#" className="btn btn-sm btn-outline-secondary rounded-circle text-light hover-primary" style={{ width: "32px", height: "32px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                <FaFacebookF size={14} />
                            </a>
                            <a href="#" className="btn btn-sm btn-outline-secondary rounded-circle text-light hover-primary" style={{ width: "32px", height: "32px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                <FaTwitter size={14} />
                            </a>
                            <a href="#" className="btn btn-sm btn-outline-secondary rounded-circle text-light hover-primary" style={{ width: "32px", height: "32px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                <FaInstagram size={14} />
                            </a>
                            <a href="#" className="btn btn-sm btn-outline-secondary rounded-circle text-light hover-primary" style={{ width: "32px", height: "32px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                <FaLinkedinIn size={14} />
                            </a>
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div className="col-lg-2 col-md-6 ms-lg-auto">
                        <h6 className="text-white fw-bold mb-3">Quick Links</h6>
                        <ul className="list-unstyled small d-flex flex-column gap-2">
                            <li><Link to="/" className="text-white-50 text-decoration-none link-light">Home</Link></li>
                            <li><Link to="/products" className="text-white-50 text-decoration-none link-light">Products</Link></li>
                            <li><Link to="/wishlist" className="text-white-50 text-decoration-none link-light">Wishlist</Link></li>
                            <li><Link to="/cart" className="text-white-50 text-decoration-none link-light">Shopping Cart</Link></li>
                        </ul>
                    </div>

                    {/* Column 3: Customer Service */}
                    <div className="col-lg-2 col-md-6">
                        <h6 className="text-white fw-bold mb-3">Customer Service</h6>
                        <ul className="list-unstyled small d-flex flex-column gap-2">
                            <li><a href="#" className="text-white-50 text-decoration-none link-light">Contact Us</a></li>
                            <li><a href="#" className="text-white-50 text-decoration-none link-light">FAQs</a></li>
                            <li><a href="#" className="text-white-50 text-decoration-none link-light">Shipping & Returns</a></li>
                            <li><a href="#" className="text-white-50 text-decoration-none link-light">Privacy Policy</a></li>
                        </ul>
                    </div>

                    {/* Column 4: Newsletter Subscription */}
                    <div className="col-lg-3 col-md-6">
                        <h6 className="text-white fw-bold mb-3">Stay Updated</h6>
                        <p className="small mb-3">Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.</p>
                        <form onSubmit={(e) => e.preventDefault()} className="input-group input-group-sm">
                            <span className="input-group-text bg-secondary border-secondary text-light">
                                <FaEnvelope />
                            </span>
                            <input
                                type="email"
                                className="form-control bg-dark border-secondary text-white shadow-none"
                                placeholder="Enter your email"
                                aria-label="Email Address"
                            />
                            <button className="btn btn-primary shadow-none" type="submit" disabled>Join</button>
                        </form>
                    </div>

                </div>

                <hr className="border-secondary border-opacity-50 my-4" />

                {/* Bottom Bar */}
                <div className="row align-items-center">
                    <div className="col-md-6 text-center text-md-start mb-2 mb-md-0">
                        <span className="small">&copy; {currentYear} ShopSphere. All rights reserved.</span>
                    </div>
                    <div className="col-md-6 text-center text-md-end">
                        <span className=" small me-3">Built with React & Bootstrap</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}