import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import ItemCard from '../components/ItemCard';
import SearchFilterBar from '../components/SearchFilterBar';
import { getItems, getLostItems, getFoundItems, deleteItem } from '../services/api';
import './ItemsPage.css';

// mode: 'lost' | 'found' | 'all' — controls which items are fetched and whether
// the Lost/Found/All filter pills are shown
function ItemsPage({ mode }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [deletingId, setDeletingId] = useState(null);

  const title = mode === 'lost' ? 'Lost Items' : mode === 'found' ? 'Found Items' : 'All Items';
  const description =
    mode === 'lost'
      ? 'Browse items other students have lost around campus.'
      : mode === 'found'
      ? 'Browse items other students have found around campus.'
      : 'Browse everything posted by students so far.';

  const fetchItems = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = {};
      if (search.trim()) params.search = search.trim();
      if (location.trim()) params.location = location.trim();

      let result;
      if (mode === 'lost') {
        result = await getLostItems(params);
      } else if (mode === 'found') {
        result = await getFoundItems(params);
      } else {
        if (typeFilter !== 'all') params.type = typeFilter;
        result = await getItems(params);
      }
      setItems(result.data || []);
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [mode, search, location, typeFilter]);

  useEffect(() => {
    // Debounce so we don't hammer the API on every keystroke
    const t = setTimeout(fetchItems, 300);
    return () => clearTimeout(t);
  }, [fetchItems]);

  async function handleDelete(item) {
    const confirmed = window.confirm(`Delete "${item.itemName}"? This cannot be undone.`);
    if (!confirmed) return;

    setDeletingId(item._id);
    try {
      await deleteItem(item._id);
      setItems((prev) => prev.filter((i) => i._id !== item._id));
    } catch (err) {
      alert(err.message || 'Something went wrong. Please try again.');
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h1>{title}</h1>
          <p>{description}</p>
        </div>

        <SearchFilterBar
          search={search}
          onSearchChange={setSearch}
          location={location}
          onLocationChange={setLocation}
          filter={typeFilter}
          onFilterChange={setTypeFilter}
          showTypeFilter={mode === 'all'}
        />

        {loading ? (
          <div className="state-message">
            <span className="spinner" aria-hidden="true" /> Loading items...
          </div>
        ) : error ? (
          <div className="alert alert--error">{error}</div>
        ) : items.length === 0 ? (
          <div className="state-message">
            No items found. Try a different search, or{' '}
            <Link to="/post" className="items-page__link">
              post one
            </Link>
            .
          </div>
        ) : (
          <div className="grid">
            {items.map((item) => (
              <ItemCard
                key={item._id}
                item={item}
                onDelete={deletingId === item._id ? undefined : handleDelete}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ItemsPage;
