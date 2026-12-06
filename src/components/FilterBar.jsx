function FilterBar({ 
    filterBy,
    filterText,
    onFilterByChange,
    onFilterTextChange 
}) {
    return (
        <div className="filter-bar">
            <select value={filterBy} onChange={onFilterByChange}>
                <option value="title">Title</option>
                <option value="year">Year</option>
            </select>
            <input
                type="text"
                value={filterText}
                onChange={onFilterTextChange}
                maxLength={filterBy === "year" ? 4 : undefined}
                inputMode={filterBy === "year" ? "numeric" : "text"}
                placeholder={`Filter by ${filterBy}...`}
            />
        </div>
    );
}

export default FilterBar;