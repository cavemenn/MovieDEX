function MovieCard({ movie, isSaved, onAddToWatchlist, onRemoveFromWatchlist }) {
    return (
        <div>
            <img src={movie.Poster} alt={movie.Title} width="150" />
            <h3>{movie.Title}</h3>
            <p>{movie.Year}</p>
            <button onClick={() => {
                if (isSaved) {
                    onRemoveFromWatchlist(movie);
                } else {
                    onAddToWatchlist(movie);
                }
            }}>
                {isSaved ? "Remove from Watchlist" : "Add to Watchlist"}
            </button>
        </div>
    );
}

export default MovieCard;