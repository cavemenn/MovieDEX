function SearchBar({ inputValue, onInputChange, onSubmit }) {
    return (
        <form onSubmit={onSubmit}>
            <input
                type="text"
                value={inputValue}
                onChange={onInputChange}
                placeholder="Search for a movie..."
            />
            <button type="submit">Search</button>
        </form>
    );
}

export default SearchBar;