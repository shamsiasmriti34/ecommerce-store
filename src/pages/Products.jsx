import { useParams } from "react-router-dom";
import { useState, useMemo } from "react";
import useProducts from "../hooks/useProducts";
import ProductCard from "../components/ProductCard";
import { formatCategoryName } from "../utils/formatText";
import NotFound from "./NotFound";
import Loading from "./Loading";

export default function Products() {
    const { category: routeCategory } = useParams();
    const { products, loading, error } = useProducts(routeCategory);

    // State management
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 20; // Adjust items per page as needed

    // 1. Extract unique categories from products list for the dropdown
    const availableCategories = products 
    ? Array.from(new Set(products.map((p) => p.category).filter(Boolean)))
    : [];

    // 2. Filter products by BOTH search query AND selected category
    const filteredProducts = useMemo(() => {
        if (!products) return [];
        const query = searchQuery.toLowerCase().trim();

        return products.filter((product) => {
            // Text Search Match
            const matchesTitle = product.title?.toLowerCase().includes(query);
            const matchesProductCategory = product.category?.toLowerCase().includes(query);
            const matchesSearch = matchesTitle || matchesProductCategory;

            // Category Dropdown Match
            const matchesCategoryDropdown =
                selectedCategory === "all" || product.category === selectedCategory;

            return matchesSearch && matchesCategoryDropdown;
        });
    }, [products, searchQuery, selectedCategory]);

    // 3. Calculate pagination metrics based on FILTERED results
    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;

    // 4. Slice the filtered list for the current page display
    const currentProducts = filteredProducts.slice(indexOfFirstItem, indexOfLastItem);

    // Reset back to page 1 whenever search query changes
    const handleSearchChange = (e) => {
        setSearchQuery(e.target.value);
        //setSelectedCategory("all");
        setCurrentPage(1);
    };

    // Reset back to page 1 whenever category dropdown changes
    const handleCategoryChange = (e) => {
        setSelectedCategory(e.target.value);
        setSearchQuery("");
        setCurrentPage(1);
    };

    if (loading) return <Loading message="Fetching Products..." />;
    if (error) return <NotFound error={error} />;
    if (!products || !products.length) return <NotFound error="Products Not Found" />;

    const formattedTitle = routeCategory
        ? formatCategoryName(routeCategory)
        : "All Products";

    return (
        <div className="container my-4">
            {/* Header, Category Filter & Search Bar */}
            <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 mb-4">
                <h2 className="fw-bold mb-0">{formattedTitle}</h2>

                <div className="d-flex flex-column flex-sm-row gap-2" style={{ maxWidth: "500px", width: "100%" }}>
                    {/* Category Dropdown Filter */}
                    {!routeCategory && (
                        <select
                            className="form-select"
                            value={selectedCategory}
                            onChange={handleCategoryChange}
                        >
                            <option value="all">All Categories</option>
                            {availableCategories.map((cat) => (
                                <option key={cat} value={cat}>
                                    {formatCategoryName(cat)}
                                </option>
                            ))}
                        </select>
                    )}

                    {/* Search Input */}
                    <form onSubmit={(e) => e.preventDefault()} className="w-100">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Search product..."
                            value={searchQuery}
                            onChange={handleSearchChange}
                        />
                    </form>
                </div>
            </div>

            {/* Product Grid / Empty State */}
            {filteredProducts.length === 0 ? (
                <div className="text-center py-5 text-muted">
                    <p className="fs-5 mb-0">No products match your filter criteria.</p>
                </div>
            ) : (
                <>
                    <div className="row g-4 mb-4">
                        {currentProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>

                    {/* Pagination Navigation */}
                    {totalPages > 1 && (
                        <nav className="d-flex justify-content-center mt-4">
                            <ul className="pagination">
                                {/* Previous Button */}
                                <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                                    <button
                                        className="page-link"
                                        onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                                    >
                                        Previous
                                    </button>
                                </li>

                                {/* Page Numbers */}
                                {[...Array(totalPages)].map((_, index) => {
                                    const pageNum = index + 1;
                                    return (
                                        <li
                                            key={pageNum}
                                            className={`page-item ${currentPage === pageNum ? "active" : ""}`}
                                        >
                                            <button
                                                className="page-link"
                                                onClick={() => setCurrentPage(pageNum)}
                                            >
                                                {pageNum}
                                            </button>
                                        </li>
                                    );
                                })}

                                {/* Next Button */}
                                <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
                                    <button
                                        className="page-link"
                                        onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                                    >
                                        Next
                                    </button>
                                </li>
                            </ul>
                        </nav>
                    )}
                </>
            )}
        </div>
    );
}