function Pagination({ currentPage, totalPages, loading, onPrevious, onNext }) {
    if (totalPages === 0) return null; // Don't render pagination if there are no results
    
    return (
        <div className="pagination">
            <button onClick={onPrevious} disabled={currentPage === 1 || loading}>
                Previous
            </button>
            <span> Page {currentPage} of {totalPages} </span>
            <button onClick={onNext} disabled={currentPage === totalPages || loading}>
                Next
            </button>
        </div>
    );
}

export default Pagination;  