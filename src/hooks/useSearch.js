import { useState, useEffect, useMemo } from 'react';
import useDebounce from './useDebounce';

/**
 * Custom hook for search and filter functionality
 * @param {Array} data - Array of items to search
 * @param {Object} options - Search configuration options
 * @returns {Object} - Search state and methods
 */
const useSearch = (data = [], options = {}) => {
  const {
    searchFields = ['title', 'content'], // Fields to search in
    debounceDelay = 300, // Debounce delay in ms
    caseSensitive = false, // Case sensitive search
    minSearchLength = 0, // Minimum search term length
  } = options;

  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({});
  const [sortBy, setSortBy] = useState('updatedAt');
  const [sortOrder, setSortOrder] = useState('desc'); // 'asc' or 'desc'

  // Debounce search term to avoid excessive filtering
  const debouncedSearchTerm = useDebounce(searchTerm, debounceDelay);

  // Memoized filtered and sorted results
  const results = useMemo(() => {
    let filteredData = [...data];

    // Apply search filter
    if (debouncedSearchTerm && debouncedSearchTerm.length >= minSearchLength) {
      const searchTermProcessed = caseSensitive 
        ? debouncedSearchTerm 
        : debouncedSearchTerm.toLowerCase();

      filteredData = filteredData.filter(item => {
        return searchFields.some(field => {
          const fieldValue = item[field];
          if (!fieldValue) return false;
          
          const processedFieldValue = caseSensitive 
            ? fieldValue.toString() 
            : fieldValue.toString().toLowerCase();
            
          return processedFieldValue.includes(searchTermProcessed);
        });
      });
    }

    // Apply additional filters
    Object.entries(filters).forEach(([filterKey, filterValue]) => {
      if (filterValue !== undefined && filterValue !== null && filterValue !== '') {
        filteredData = filteredData.filter(item => {
          if (Array.isArray(filterValue)) {
            return filterValue.includes(item[filterKey]);
          }
          return item[filterKey] === filterValue;
        });
      }
    });

    // Apply sorting
    if (sortBy) {
      filteredData.sort((a, b) => {
        let aValue = a[sortBy];
        let bValue = b[sortBy];

        // Handle different data types
        if (typeof aValue === 'string') {
          aValue = caseSensitive ? aValue : aValue.toLowerCase();
          bValue = caseSensitive ? bValue : bValue.toLowerCase();
        }

        if (typeof aValue === 'number' || aValue instanceof Date) {
          return sortOrder === 'asc' ? aValue - bValue : bValue - aValue;
        }

        // String comparison
        if (aValue < bValue) {
          return sortOrder === 'asc' ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortOrder === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }

    return filteredData;
  }, [
    data, 
    debouncedSearchTerm, 
    filters, 
    sortBy, 
    sortOrder, 
    searchFields, 
    caseSensitive, 
    minSearchLength
  ]);

  // Search methods
  const clearSearch = () => {
    setSearchTerm('');
  };

  const setFilter = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  const removeFilter = (key) => {
    setFilters(prev => {
      const newFilters = { ...prev };
      delete newFilters[key];
      return newFilters;
    });
  };

  const clearFilters = () => {
    setFilters({});
  };

  const clearAll = () => {
    setSearchTerm('');
    setFilters({});
  };

  // Sorting methods
  const setSorting = (field, order = 'desc') => {
    setSortBy(field);
    setSortOrder(order);
  };

  const toggleSortOrder = () => {
    setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
  };

  // Search statistics
  const stats = {
    totalItems: data.length,
    filteredItems: results.length,
    hasSearch: debouncedSearchTerm.length > 0,
    hasFilters: Object.keys(filters).length > 0,
    hasResults: results.length > 0,
    searchTermLength: debouncedSearchTerm.length,
  };

  return {
    // Search state
    searchTerm,
    debouncedSearchTerm,
    filters,
    sortBy,
    sortOrder,
    
    // Results
    results,
    stats,
    
    // Search methods
    setSearchTerm,
    clearSearch,
    
    // Filter methods
    setFilter,
    removeFilter,
    clearFilters,
    
    // Combined methods
    clearAll,
    
    // Sorting methods
    setSorting,
    setSortBy,
    setSortOrder,
    toggleSortOrder,
    
    // Convenience getters
    isEmpty: results.length === 0,
    hasResults: results.length > 0,
    isSearching: debouncedSearchTerm.length >= minSearchLength,
    isFiltering: Object.keys(filters).length > 0,
  };
};

export default useSearch;
