import React from 'react';
import { useNavigate } from 'react-router-dom';

function Error() {
    const navigate = useNavigate();
    return (
        <main className="container d-flex align-items-center justify-content-center vh-100">
            <div className="text-center">
                <h1 className="display-1 fw-bold text-danger">404</h1>

                <h2 className="mb-3">Page Not Found</h2>

                <p className="text-muted mb-4">
                    Sorry, the page you are looking for doesn’t exist or has been moved.
                </p>

                <button type='button' onClick={() => navigate(-1)} className="btn btn-outline-primary btn-lg">
                    ⬅ Go Back Home
                </button>
            </div>
        </main>
    );
}

export default Error;