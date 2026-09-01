import { useState } from "react";
import useCategories from "../hooks/useCategories";
import CategoryCard from "../components/CategoryCard";
import NotFound from "./NotFound";
import Loading from "./Loading";

export default function Categories() {
    const { categories, loading, error } = useCategories();
    const [searchQuery, setSearchQuery] = useState("");

    if (loading) return <Loading message="Loading Categories..." />;
    if (error) return <NotFound error={error} />;
    if (!categories || !categories.length) return <NotFound error="Data Not Found" />;

    // Filter categories based on search input
    const filteredCategories = categories.filter((cat) =>
        cat.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="container my-4">
            <section className="mb-5">
                {/* Header & Right-Aligned Search Bar */}
                <div className="categories-header">
                    <h3 className="categories-title">Shop by Category</h3>

                    <form 
                        onSubmit={(e) => e.preventDefault()} 
                        className="category-search-form"
                    >
                        <input 
                            type="text" 
                            className="category-search-input"
                            placeholder="Search category..." 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </form>
                </div>

                {/* Category Grid / Empty State */}
                {filteredCategories.length === 0 ? (
                    <div className="no-results-message">
                        No categories matching "{searchQuery}"
                    </div>
                ) : (
                    <div className="row g-4">
                        {filteredCategories.map((cat, index) => (
                            <CategoryCard key={cat || index} category={cat} />
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
}