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
        reviews = []
    } = product;

    const discountedPrice = (
        price - (price * discountPercentage) / 100
    ).toFixed(2);

    return (
        <div className="container py-5">
            <div className="row g-5 align-items-start">
                {/* IMAGE */}
                <div className="col-md-5">
                    <div className="card border-0 shadow-sm p-3">
                        <img
                            src={thumbnail}
                            alt={title}
                            className="img-fluid rounded"
                            style={{ objectFit: 'cover' }}
                        />
                    </div>
                </div>

                {/* DETAILS */}
                <div className="col-md-7">
                    <h2 className="fw-bold mb-2">{title}</h2>

                    <p className="text-muted mb-3">
                        {brand} • {category}
                    </p>

                    <div className="d-flex gap-2 mb-3">
                        <span className="badge bg-success px-3 py-2">
                            ⭐ {rating}
                        </span>
                        <span className="badge bg-secondary px-3 py-2">
                            {availabilityStatus}
                        </span>
                        <span className={`badge px-3 py-2 ${stock > 0 ? 'bg-info' : 'bg-danger'}`}>
                            Stock: {stock}
                        </span>
                    </div>

                    {/* PRICE */}
                    <div className="p-3 bg-light rounded mb-4">
                        <span className="fs-2 fw-bold text-primary me-3">
                            ${discountedPrice}
                        </span>
                        <span className="text-muted text-decoration-line-through me-2">
                            ${price}
                        </span>
                        <span className="badge bg-danger">
                            {discountPercentage.toFixed(0)}% OFF
                        </span>
                    </div>

                    <p className="mb-4 text-secondary">{description}</p>

                    {/* INFO */}
                    <div className="row mb-4">
                        <div className="col-sm-6 mb-2">
                            <strong>Warranty:</strong>
                            <div className="text-muted">{warrantyInformation}</div>
                        </div>
                        <div className="col-sm-6 mb-2">
                            <strong>Shipping:</strong>
                            <div className="text-muted">{shippingInformation}</div>
                        </div>
                    </div>

                    {/* ACTION */}
                    <button className="btn btn-primary btn-lg w-100 shadow-sm">
                        🛒 Add to Cart
                    </button>
                </div>
            </div>

            {/* REVIEWS */}
            <div className="row mt-5">
                <div className="col-12">
                    <h4 className="fw-bold mb-4">Customer Reviews</h4>

                    {reviews.length === 0 ? (
                        <p className="text-muted">No reviews yet.</p>
                    ) : (
                        <div className="row g-3">
                            {reviews.map((review, index) => (
                                <div key={index} className="col-md-6">
                                    <div className="card h-100 shadow-sm border-0">
                                        <div className="card-body">
                                            <div className="d-flex justify-content-between mb-2">
                                                <strong>{review.reviewerName}</strong>
                                                <span className="badge bg-warning text-dark">
                                                    ⭐ {review.rating}
                                                </span>
                                            </div>

                                            <p className="text-muted mb-2">
                                                {review.comment}
                                            </p>

                                            <small className="text-secondary">
                                                {new Date(review.date).toLocaleDateString()}
                                            </small>
                                        </div>
                                    </div>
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
