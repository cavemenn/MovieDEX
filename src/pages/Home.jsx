import { useState, useEffect } from "react";

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

function Home() {    
    const [movies, setMovies] = useState([]);
    const [searchTerm, setSearchTerm] = useState("Batman");
    const [inputValue, setInputValue] = useState("Batman");
    const [filterText, setFilterText] = useState("");
    const [filterBy, setFilterBy] = useState("title");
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
                `https://www.omdbapi.com/?apikey=${API_KEY}&s=${searchTerm}&type=movie&page=1`
                );
                const data = await response.json(); 

                if (data.Response === "True") { 
                setMovies(data.Search); // if true, it will give out 3 keys which are Search, totalResults, Response
                } else {
                setMovies([]); // if false, will give our 2 keys which are Response and Error. So we will set movies to an empty array
                console.log(data.Error);
                setError(data.Error); // Set the error message from the API response
                }
            } catch (err) {
                console.log(err);
                setError("Something went wrong. Please try again."); // For whatever other errors that may occur
                setMovies([]);
            } finally {
                setLoading(false);
            }
        }
        
        fetchMovies();
    
    }, [searchTerm]);

    function handleSearch(e) {
        e.preventDefault();
        const trimmed = inputValue.trim();
        if (trimmed === "") return;
        setSearchTerm(trimmed);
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

    return (
        
        <div>
        <h1>MovieDEX</h1>

        <form onSubmit={handleSearch}>
            <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Search for a movie..."
            />
            <button type="submit">Search</button>
        </form>

        <input
            type="text"
            value={filterText}
            onChange={handleFilterChange}
            maxLength={filterBy === "year" ? 4 : undefined}
            inputMode={filterBy === "year" ? "numeric" : "text"}
            placeholder={`Filter by ${filterBy}...`}
        />
        <select value={filterBy} onChange={(e) => {
            setFilterBy(e.target.value);
            setFilterText("");
        }}>
            <option value="title">Title</option>
            <option value="year">Year</option>
        </select>

        {loading && <p>Loading...</p>}
        {error && <p>{error}</p>}

        <div>
            {filteredMovies.map((movie) => (
            <div key={movie.imdbID}>
                <img src={movie.Poster} alt={movie.Title} width="150" />
                <h3>{movie.Title}</h3>
                <p>{movie.Year}</p>
            </div>
            ))}
        </div>
        {/* confirm that got the movie which poster, title & year */}
        </div>    
    );
}

export default Home;