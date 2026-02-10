import { useEffect, useState } from 'react';
import { getCatogaryList, getCatogaryWiseProducts, getProducts } from '../api/productAPI';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';

const ProductsList = () => {
    const [catogaries, setCatogaries] = useState([]);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // useEffect(() => {
    //     setLoading(true);

    //     Promise.all([getProducts(), getCatogaryList()])
    //         .then(([productRes, categoryRes]) => {
    //             setProducts(productRes.products);
    //             setCatogaries(categoryRes);
    //         })
    //         .catch(err => setError(err.message))
    //         .finally(() => setLoading(false));
    // }, []);


    // Use commented code to call multiple API on component mount not below code

    
    useEffect(() => {
        getProducts()
            .then(res => setProducts(res.products))
            .catch(err => setError(err.message))
            .finally(() => setLoading(false));

        getCatogaryList()
            .then(res => setCatogaries(res))
            .catch(err => setError(err.message))
            .finally(() => setLoading(false));

    }, []);

    const handleProductByCatogry = (catogary) => {
        setLoading(true);
        setError(null);

        // const apiCall = catogary === 'All' ? getProducts() : getCatogaryWiseProducts(catogary);
        // apiCall
        //     .then(res => setProducts(res.products))
        //     .catch(err => setError(err.message))
        //     .finally(() => setLoading(false));



        // Use Commented code to call API not using below code



        if (catogary !== 'All') {
            getCatogaryWiseProducts(catogary)
                .then(res => setProducts(res.products))
                .catch(err => setError(err.message))
                .finally(() => setLoading(false));
        } else {
            getProducts()
                .then(res => setProducts(res.products))
                .catch(err => setError(err.message))
                .finally(() => setLoading(false));
        }
    }

    if (loading) return <Loader />;

    if (error) return <ErrorMessage message={error} />;

    return (
        <main>
            <section className='bg-dark py-5'>
                <div className="container">
                    <h2 className="mb-5 text-center text-white">🛒 Products</h2>
                    <div className='w-25 mx-auto mb-5'>
                        {
                            products.length > 0 && catogaries.length > 0 && (
                                <select onChange={(e) => handleProductByCatogry(e.target.value)} className='form-control form-select' name="" id="">
                                    <option>All</option>
                                    {
                                        catogaries.map(catogary => (
                                            <option key={catogary} value={catogary}>{catogary}</option>
                                        ))
                                    }
                                </select>
                            )
                        }
                    </div>
                    <div className="row">
                        {products.length === 0 ? (
                            <p className="text-center text-danger">No products found.</p>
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