import { useState, useEffect } from "react";
import SearchBar from "../components/SearchBar.jsx";
import FilterBar from "../components/FilterBar.jsx";
import MovieCard from "../components/MovieCard.jsx";
import Pagination from "../components/Pagination.jsx";
import heroImg from "../assets/director-logo.gif";

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

function Home({ watchlist, onAddToWatchlist, onRemoveFromWatchlist  }) {    
    const [movies, setMovies] = useState([]);
    const [searchTerm, setSearchTerm] = useState("Batman");
    const [inputValue, setInputValue] = useState("Batman");
    const [filterText, setFilterText] = useState("");
    const [filterBy, setFilterBy] = useState("title");
    const [currentPage, setCurrentPage] = useState(1);
    const [totalResults, setTotalResults] = useState(0);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchMovies() {

            if (searchTerm.trim() === "") {
                setMovies([]);
                setError("Please enter a search term.");
                return;
            }

            setLoading(true);
            setError("");

            try {
                const response = await fetch(
                `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(searchTerm)}&type=movie&page=${currentPage}`
                );
                const data = await response.json(); 

                if (data.Response === "True") { 
                    setMovies(data.Search); // if true, it will give out 3 keys which are Search, totalResults, Response
                    setTotalResults(Number(data.totalResults));
                } else {
                    setMovies([]); // if false, will give our 2 keys which are Response and Error. So we will set movies to an empty array
                    console.log(data.Error);
                    setTotalResults(0);
                    setError(data.Error); // Set the error message from the API response
                }
            } catch (err) {
                console.log(err);
                setError("Something went wrong. Please try again."); // For whatever other errors that may occur
                setMovies([]);
                setTotalResults(0);
            } finally {
                setLoading(false);
            }
        }
        
        fetchMovies();
    
    }, [searchTerm, currentPage]);

    function handleSearch(e) {
        e.preventDefault();
        const trimmed = inputValue.trim();
        if (trimmed === "") return;
        setSearchTerm(trimmed);
        setCurrentPage(1); // Reset to first page on new search
        setFilterText(""); // Reset filter text on new search
    }

    function handleFilterChange(e) {
        let value = e.target.value;
        if (filterBy === "year") {
            // Allow only numbers for year filter
            value = value.replace(/\D/g, "");
        }
        setFilterText(value);
    }

    const filteredMovies = movies.filter((movie) => {
        if (filterBy === "title") {
            return movie.Title.toLowerCase().includes(filterText.toLowerCase());
        } else if (filterBy === "year") {
            return movie.Year.includes(filterText);
        }
        return true;
    });

    const totalPages = Math.min(Math.ceil(totalResults / 10), 100); // OMDB API has a maximum of 1000 results (100 pages)

    function handlePageChange(newPage) {
        if (newPage >= 1 && newPage <= totalPages) {
            setCurrentPage(newPage);
        }
    }

    return (
        
        <div className="home-container">
            <img src={heroImg} alt="MovieDEX Logo" className="logo" />
            {/* <h1 className="title">MovieDEX</h1> */}
            <h2 className="subtitle">Have a seat.</h2>

            <div className="search-filter-container">
                <SearchBar
                    inputValue={inputValue}
                    onInputChange={(e) => setInputValue(e.target.value)}
                    onSubmit={handleSearch}
                />

                <FilterBar
                    filterBy={filterBy}
                    filterText={filterText}
                    onFilterByChange={(e) => setFilterBy(e.target.value)}
                    onFilterTextChange={handleFilterChange}
                />
            </div>


            {loading && <p className="message">Loading...</p>}
            {error && <p className="message error">{error}</p>}

            <p className="results-info">Total Results: {totalResults} | Showing {filteredMovies.length}</p>

            <div className="movie-grid">
                {filteredMovies.map((movie) => (
                    <MovieCard 
                    key={movie.imdbID} 
                    movie={movie}
                    isSaved={watchlist.some((m) => m.imdbID === movie.imdbID)}
                    onAddToWatchlist={onAddToWatchlist}
                    onRemoveFromWatchlist={onRemoveFromWatchlist}
                    />
                ))}
            </div>

            <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                loading={loading}
                onPrevious={() => handlePageChange(currentPage - 1)}
                onNext={() => handlePageChange(currentPage + 1)}
            />

        </div>    
    );
}

export default Home;