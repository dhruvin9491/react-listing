import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getProductById } from '../api/productAPI';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';

const ProductDetails = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        getProductById(id)
            .then(res => setProduct(res))
            .catch(err => setError(err.message))
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) return <Loader />;

    if (error) return <ErrorMessage message={error} />;

    const {
        title,
        description,
        price,
        discountPercentage,
        rating,
        stock,
        brand,
        category,
        thumbnail,
        warrantyInformation,
        shippingInformation,
        availabilityStatus,
        reviews
    } = product;

    const discountedPrice = (
        price - (price * discountPercentage) / 100
    ).toFixed(2);

    return (
        <div className="container py-4">
            <div className="row g-4">
                {/* LEFT - IMAGE */}
                <div className="col-md-5">
                    <div className="card border-0 shadow-sm">
                        <img
                            src={thumbnail}
                            alt={title}
                            className="img-fluid rounded"
                        />
                    </div>
                </div>

                {/* RIGHT - DETAILS */}
                <div className="col-md-7">
                    <h2 className="fw-bold">{title}</h2>

                    <p className="text-muted mb-1">
                        {brand} • {category}
                    </p>

                    <div className="d-flex align-items-center mb-3">
                        <span className="badge bg-success me-2">
                            ⭐ {rating}
                        </span>
                        <span className="text-muted small">
                            {availabilityStatus}
                        </span>
                    </div>

                    {/* PRICE */}
                    <div className="mb-3">
                        <span className="fs-3 fw-bold text-primary me-2">
                            ${discountedPrice}
                        </span>
                        <span className="text-muted text-decoration-line-through me-2">
                            ${price}
                        </span>
                        <span className="badge bg-danger">
                            {discountPercentage.toFixed(0)}% OFF
                        </span>
                    </div>

                    <p className="mb-4">{description}</p>

                    {/* INFO LIST */}
                    <ul className="list-group list-group-flush mb-4">
                        <li className="list-group-item">
                            <strong>Stock:</strong> {stock}
                        </li>
                        <li className="list-group-item">
                            <strong>Warranty:</strong> {warrantyInformation}
                        </li>
                        <li className="list-group-item">
                            <strong>Shipping:</strong> {shippingInformation}
                        </li>
                    </ul>

                    {/* ACTION */}
                    <button className="btn btn-primary btn-lg w-100">
                        Add to Cart
                    </button>
                </div>
            </div>

            {/* REVIEWS */}
            <div className="row mt-5">
                <div className="col-12">
                    <h4 className="mb-3">Customer Reviews</h4>

                    {reviews.length === 0 ? (
                        <p className="text-muted">No reviews yet.</p>
                    ) : (
                        <div className="list-group">
                            {reviews.map((review, index) => (
                                <div
                                    key={index}
                                    className="list-group-item"
                                >
                                    <div className="d-flex justify-content-between">
                                        <strong>{review.reviewerName}</strong>
                                        <span className="badge bg-warning text-dark">
                                            ⭐ {review.rating}
                                        </span>
                                    </div>

                                    <p className="mb-1">{review.comment}</p>

                                    <small className="text-muted">
                                        {new Date(
                                            review.date
                                        ).toLocaleDateString()}
                                    </small>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
