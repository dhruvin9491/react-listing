import { useEffect, useState } from 'react';
import { getProducts } from '../api/productAPI';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';

const ProductsList = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        getProducts()
            .then(res => setProducts(res.products))
            .catch(err => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <Loader />;

    if (error) return <ErrorMessage message={error} />;

    return (
        <main>
            <section className='bg-light py-5'>
                <div className="container">
                    <h2 className="mb-5 text-center">🛒 Products</h2>

                    <div className="row">
                        {products.length === 0 ? (
                            <p className="text-center text-muted">No products found.</p>
                        ) : (
                            products.map(product => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                />
                            ))
                        )}
                    </div>
                </div>
            </section>
        </main>
    );
};

export default ProductsList;