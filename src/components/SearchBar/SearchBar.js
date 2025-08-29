import React, { useState, useEffect, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Input from '../UI/Input';
import Button from '../UI/Button';
import useDebounce from '../../hooks/useDebounce';
import {
  selectSearchTerm,
  setSearchTerm,
} from '../../store/slices/productSlice';
import './SearchBar.css';

const SearchBar = React.memo(() => {
  const dispatch = useDispatch();
  const searchTerm = useSelector(selectSearchTerm);
  const [localSearchTerm, setLocalSearchTerm] = useState(searchTerm);

  const debouncedSearchTerm = useDebounce(localSearchTerm, 500);
  useEffect(() => {
    dispatch(setSearchTerm(debouncedSearchTerm));
  }, [debouncedSearchTerm, dispatch]);
  useEffect(() => {
    setLocalSearchTerm(searchTerm);
  }, [searchTerm]);

  const handleSearchChange = useCallback((e) => {
    setLocalSearchTerm(e.target.value);
  }, []);

  const handleClearSearch = useCallback(() => {
    setLocalSearchTerm('');
  }, []);

  const handleSearchSubmit = useCallback((e) => {
    e.preventDefault();
    dispatch(setSearchTerm(localSearchTerm));
  }, [localSearchTerm, dispatch]);

  return (
    <div className="search-bar">
      <form onSubmit={handleSearchSubmit} className="search-form">
        <div className="search-input-container">
          <Input
            type="text"
            placeholder="Search products by name, category, or description..."
            value={localSearchTerm}
            onChange={handleSearchChange}
            className="search-input"
          />
          {localSearchTerm && (
            <Button
              type="button"
              variant="outline"
              size="small"
              onClick={handleClearSearch}
              className="search-clear-btn"
              aria-label="Clear search"
            >
              ×
            </Button>
          )}
        </div>
        <Button
          type="submit"
          variant="primary"
          size="medium"
          className="search-submit-btn"
        >
          Search
        </Button>
      </form>
      
      {searchTerm && (
        <div className="search-status">
          <span className="search-indicator">
            Searching for: <strong>"{searchTerm}"</strong>
          </span>
        </div>
      )}
    </div>
  );
});

SearchBar.displayName = 'SearchBar';

export default SearchBar;
