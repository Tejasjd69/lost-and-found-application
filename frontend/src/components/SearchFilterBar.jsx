import './SearchFilterBar.css';

function SearchFilterBar({ search, onSearchChange, location, onLocationChange, filter, onFilterChange, showTypeFilter }) {
  return (
    <div className="search-bar">
      <input
        type="text"
        className="search-bar__input"
        placeholder="Search by item name, location, or description..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        aria-label="Search items"
      />

      {onLocationChange ? (
        <input
          type="text"
          className="search-bar__input search-bar__input--location"
          placeholder="Filter by location"
          value={location}
          onChange={(e) => onLocationChange(e.target.value)}
          aria-label="Filter by location"
        />
      ) : null}

      {showTypeFilter ? (
        <div className="search-bar__pills" role="group" aria-label="Filter by type">
          {['all', 'lost', 'found'].map((option) => (
            <button
              key={option}
              type="button"
              className={`search-bar__pill${filter === option ? ' search-bar__pill--active' : ''}`}
              onClick={() => onFilterChange(option)}
            >
              {option === 'all' ? 'All' : option === 'lost' ? 'Lost' : 'Found'}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export default SearchFilterBar;
