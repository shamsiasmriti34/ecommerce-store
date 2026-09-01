import { Link } from "react-router-dom";
import { formatCategoryName } from "../utils/formatText";

export default function CategoryCard({ category }) {
    return (
        <div className="col-6 col-md-3">
            <Link 
                to={`/products/category/${category}`} 
                className="text-decoration-none d-block h-100"
            >
                <div className="card h-100 bg-dark text-white border-secondary border-opacity-25 overflow-hidden position-relative shadow-sm hover-top py-4 px-2">
                    <div className="card-body text-center d-flex align-items-center justify-content-center">
                        <h5 className="card-title text-white fw-bold mb-0">
                            {formatCategoryName(category)}
                        </h5>
                    </div>
                </div>
            </Link>
        </div>
    );
}