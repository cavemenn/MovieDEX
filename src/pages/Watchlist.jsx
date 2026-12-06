import MovieCard from "../components/MovieCard.jsx";

function Watchlist({ watchlist, onAddToWatchlist, onRemoveFromWatchlist}) {

    if (watchlist.length === 0) {
        return (
            <div>
                <h1>Watchlist</h1>
                <p>Your watchlist is empty.</p>
            </div>
        );
    }

    return (
        <div>
            <h1>Watchlist</h1>
            <p>Total Movies in Watchlist: {watchlist.length}</p>
            <div>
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