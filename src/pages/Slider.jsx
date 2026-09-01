import { Link } from "react-router-dom";
import { FaArrowRight, FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function Slider() {
    const slides = [
        {
            id: 1,
            cssClass: "hero-slide-1",
            badge: "Limited Time Offer",
            subtitle: "UP TO 40% OFF EVERYTHING",
            title: "Summer Tech Clearance",
            description: "Upgrade your setup with premium electronics, high-end audio, and smart accessories.",
            buttonText: "Shop Tech Deals",
            link: "/products"
        },
        {
            id: 2,
            cssClass: "hero-slide-2",
            badge: "New Season Arrival",
            subtitle: "MODERN ESSENTIALS 2026",
            title: "Elevate Your Daily Style",
            description: "Discover modern, minimalist apparel collections crafted with premium sustainable fabrics.",
            buttonText: "Explore Collection",
            link: "/products"
        },
        {
            id: 3,
            cssClass: "hero-slide-3",
            badge: "Exclusive Collection",
            subtitle: "HANDCRAFTED & TIMELESS",
            title: "Luxury Accessories & Gear",
            description: "Statement pieces made to stand out. Find the perfect gift for someone special or yourself.",
            buttonText: "Claim Discount",
            link: "/products"
        }
    ];

    return (
        <section className="hero-slider-section">
            <div 
                id="fullScreenHeroCarousel" 
                className="carousel slide carousel-fade" 
                data-bs-ride="carousel"
                data-bs-interval="6000"
            >
                {/* Carousel Bottom Indicators */}
                <div className="carousel-indicators mb-2">
                    {slides.map((_, index) => (
                        <button
                            key={index}
                            type="button"
                            data-bs-target="#fullScreenHeroCarousel"
                            data-bs-slide-to={index}
                            className={`hero-indicator-btn ${index === 0 ? "active" : ""}`}
                            aria-current={index === 0 ? "true" : "false"}
                            aria-label={`Slide ${index + 1}`}
                        ></button>
                    ))}
                </div>

                {/* Carousel Items */}
                <div className="carousel-inner">
                    {slides.map((slide, index) => (
                        <div 
                            key={slide.id} 
                            className={`carousel-item hero-slide-item ${slide.cssClass} ${index === 0 ? "active" : ""}`}
                        >
                            <div className="hero-overlay-mask">
                                <div className="container">
                                    <div className="row">
                                        <div className="col-12 col-md-9 col-lg-7 text-white">
                                            
                                            <div className="d-flex align-items-center gap-2 mb-2">
                                                <span className="badge bg-primary px-2 py-1 text-uppercase small">
                                                    {slide.badge}
                                                </span>
                                                <span className="text-warning fw-bold text-uppercase hero-subtitle">
                                                    {slide.subtitle}
                                                </span>
                                            </div>
                                            
                                            <h2 className="fw-black mb-2 text-white hero-title">
                                                {slide.title}
                                            </h2>
                                            
                                            <p className="text-light opacity-75 mb-3 hero-description">
                                                {slide.description}
                                            </p>
                                            
                                            <div className="d-flex gap-2">
                                                <Link 
                                                    to={slide.link} 
                                                    className="btn btn-primary btn-sm px-3 py-2 fw-bold d-flex align-items-center gap-2 shadow"
                                                >
                                                    {slide.buttonText} <FaArrowRight size={12} />
                                                </Link>
                                                <a 
                                                    href="#featured" 
                                                    className="btn btn-outline-light btn-sm px-3 py-2 fw-semibold"
                                                >
                                                    View Trending
                                                </a>
                                            </div>

                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Arrow Controls */}
                <button 
                    className="carousel-control-prev" 
                    type="button" 
                    data-bs-target="#fullScreenHeroCarousel" 
                    data-bs-slide="prev"
                >
                    <span className="hero-control-btn">
                        <FaChevronLeft size={14} />
                    </span>
                    <span className="visually-hidden">Previous</span>
                </button>
                
                <button 
                    className="carousel-control-next" 
                    type="button" 
                    data-bs-target="#fullScreenHeroCarousel" 
                    data-bs-slide="next"
                >
                    <span className="hero-control-btn">
                        <FaChevronRight size={14} />
                    </span>
                    <span className="visually-hidden">Next</span>
                </button>

            </div>
        </section>
    );
}