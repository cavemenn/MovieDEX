import MovieCard from "../components/MovieCard.jsx";

function Watchlist({ watchlist, onAddToWatchlist, onRemoveFromWatchlist}) {

    if (watchlist.length === 0) {
        return (
            <div className="watchlist-container">
                <h1 className="title">Watchlist</h1>
                <p className="message">Your watchlist is empty.</p>
            </div>
        );
    }

    return (
        <div className="watchlist-container">
            <h1 className="title">Watchlist</h1>
            <p className="results-info">Total Movies in Watchlist: {watchlist.length}</p>
            <div className="movie-grid">
                {watchlist.map((movie) => (
                    <MovieCard 
                        key={movie.imdbID} 
                        movie={movie}
                        isSaved={true}
                        onAddToWatchlist={onAddToWatchlist}
                        onRemoveFromWatchlist={onRemoveFromWatchlist}
                    />
                ))}
            </div>
        </div>
    );
}

export default Watchlist;