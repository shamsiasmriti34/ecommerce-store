export default function Loading({message}) {
   return (
        <div className="d-flex flex-column align-items-center justify-content-center py-5 my-4">
            <div 
                className="spinner-border text-primary mb-3 loading-spinner" role="status"  >
                <span className="visually-hidden">Loading...</span>
            </div>
            <h5 className="text-secondary fs-6 text-uppercase fw-bold tracking-wider m-0">
                {message}
            </h5>
            <p className="text-muted small mb-0">Please wait a moment...</p>
        </div>
    );
}