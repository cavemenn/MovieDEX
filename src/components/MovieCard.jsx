function MovieCard({ movie, isSaved, onAddToWatchlist, onRemoveFromWatchlist }) {
    return (
        <div className="movie-card">

            {movie.Poster !== "N/A" ? (
                <img src={movie.Poster} alt={movie.Title} width="150" />
            ) : (
                <div className="no-poster">No poster available</div>
            )}

            <div className="movie-info">
                <h3>{movie.Title}</h3>
                <p>{movie.Year}</p>
                <button 
                    className={isSaved ? "btn-remove" : "btn-add"}
                    onClick={() => {
                        if (isSaved) {
                            onRemoveFromWatchlist(movie);
                        } else {
                            onAddToWatchlist(movie);
                        }
                    }}>
                        {isSaved ? "Remove from Watchlist" : "Add to Watchlist"}
                </button>
            </div>
        </div>
    );
}

export default MovieCard;