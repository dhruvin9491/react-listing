const Loader = ({ text = 'Loading, please wait...' }) => {
    return (
        <div className="d-flex justify-content-center align-items-center py-5">
            <div className="text-center">
                <div
                    className="spinner-border text-primary mb-3"
                    role="status"
                    aria-hidden="true"
                ></div>

                <div className="text-muted fw-semibold">
                    {text}
                </div>
            </div>
        </div>
    );
};

export default Loader;
