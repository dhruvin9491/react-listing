import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
    return (
        <main className="container d-flex align-items-center justify-content-center vh-100">
            <div className="card shadow-lg p-4 text-center" style={{ maxWidth: '450px' }}>
                <div className="card-body">
                    <h1 className="card-title mb-3">
                        🛍️ Product Listing
                    </h1>

                    <p className="card-text text-muted mb-4">
                        Browse and manage your products easily in one place.
                    </p>

                    <Link to="/products" className="btn btn-primary btn-lg w-100">
                        View Products
                    </Link>
                </div>
            </div>
        </main>
    );
}

export default Home;
