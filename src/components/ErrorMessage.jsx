const ErrorMessage = ({
    message = 'Something went wrong. Please try again later.'
}) => {
    return (
        <div className="container py-4">
            <div
                className="alert alert-danger d-flex align-items-center"
                role="alert"
            >
                <span className="me-2 fs-4">⚠️</span>

                <div className="fw-semibold">
                    {message}
                </div>
            </div>
        </div>
    );
};

export default ErrorMessage;
