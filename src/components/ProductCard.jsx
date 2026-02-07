import { useNavigate } from 'react-router-dom';

const ProductCard = ({ product }) => {
    const navigate = useNavigate();

    const {
        id,
        title,
        price,
        thumbnail,
        rating,
        discountPercentage,
        brand
    } = product;

    return (
        <div className="col-xl-3 col-lg-4 col-md-6 col-sm-12 mb-4">
            <div
                className="card h-100 border-0 shadow-sm product-card"
                onClick={() => navigate(`/products/${id}`)}
                role="button"
            >
                <div className="product-img-wrapper">
                    <img
                        src={thumbnail}
                        alt={title}
                        className="product-img"
                    />

                    {discountPercentage && (
                        <span className="badge bg-success discount-badge">
                            {discountPercentage.toFixed(0)}% OFF
                        </span>
                    )}
                </div>

                <div className="card-body p-3">
                    <p className="text-muted small mb-1">{brand}</p>

                    <h6 className="product-title">
                        {title}
                    </h6>

                    <div className="d-flex align-items-center mb-2">
                        <span className="rating-badge">
                            ⭐ {rating}
                        </span>
                    </div>

                    <div className="d-flex justify-content-between align-items-center">
                        <span className="price">
                            ${price}
                        </span>

                        <button className="btn btn-sm btn-outline-primary">
                            View
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;