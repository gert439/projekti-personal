import React, { createContext, useState, useContext } from 'react';

const FilterContext = createContext();

export const useFilters = () => {
  const context = useContext(FilterContext);
  if (!context) {
    throw new Error('useFilters must be used within a FilterProvider');
  }
  return context;
};

export const FilterProvider = ({ children }) => {
  const [filters, setFilters] = useState({
    brand: [],
    priceRange: [0, 2000],
    category: [],
    inStock: false,
    rating: 0,
    sortBy: 'featured' // featured, priceLow, priceHigh, rating, newest
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('grid'); // grid ose list

  const toggleBrand = (brand) => {
    setFilters(prev => {
      const brands = prev.brand.includes(brand)
        ? prev.brand.filter(b => b !== brand)
        : [...prev.brand, brand];
      return { ...prev, brand: brands };
    });
  };

  const setPriceRange = (min, max) => {
    setFilters(prev => ({ ...prev, priceRange: [min, max] }));
  };

  const toggleCategory = (category) => {
    setFilters(prev => {
      const categories = prev.category.includes(category)
        ? prev.category.filter(c => c !== category)
        : [...prev.category, category];
      return { ...prev, category: categories };
    });
  };

  const toggleInStock = () => {
    setFilters(prev => ({ ...prev, inStock: !prev.inStock }));
  };

  const setRating = (rating) => {
    setFilters(prev => ({ ...prev, rating }));
  };

  const setSortBy = (sortBy) => {
    setFilters(prev => ({ ...prev, sortBy }));
  };

  const resetFilters = () => {
    setFilters({
      brand: [],
      priceRange: [0, 2000],
      category: [],
      inStock: false,
      rating: 0,
      sortBy: 'featured'
    });
    setSearchQuery('');
  };

  const filterProducts = (products) => {
    let filtered = [...products];

    // Filtro sipas kërkimit
    if (searchQuery) {
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filtro sipas brandit
    if (filters.brand.length > 0) {
      filtered = filtered.filter(p => filters.brand.includes(p.brand));
    }

    // Filtro sipas kategorisë
    if (filters.category.length > 0) {
      filtered = filtered.filter(p => filters.category.includes(p.category));
    }

    // Filtro sipas çmimit
    filtered = filtered.filter(p => 
      p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]
    );

    // Filtro sipas stock
    if (filters.inStock) {
      filtered = filtered.filter(p => p.inStock);
    }

    // Filtro sipas rating
    if (filters.rating > 0) {
      filtered = filtered.filter(p => p.rating >= filters.rating);
    }

    // Sorto
    switch (filters.sortBy) {
      case 'priceLow':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'priceHigh':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        filtered.sort((a, b) => b.id - a.id);
        break;
      default: // featured
        filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    return filtered;
  };

  return (
    <FilterContext.Provider value={{
      filters,
      searchQuery,
      viewMode,
      setSearchQuery,
      setViewMode,
      toggleBrand,
      setPriceRange,
      toggleCategory,
      toggleInStock,
      setRating,
      setSortBy,
      resetFilters,
      filterProducts
    }}>
      {children}
    </FilterContext.Provider>
  );
};