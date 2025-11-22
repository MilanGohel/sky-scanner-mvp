import React, { useState, useEffect } from 'react';
import type { FilterState } from '../lib/types';
import { Search, Calendar, MapPin } from 'lucide-react';
import './SearchBar.css';

interface SearchBarProps {
  filters: FilterState;
  updateFilter: (key: keyof FilterState, value: any) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({ filters, updateFilter }) => {
  const [origin, setOrigin] = useState(filters.origin[0] || '');
  const [destination, setDestination] = useState(filters.destination[0] || '');
  const [date, setDate] = useState(filters.departureDate || '');

  // Sync local state when filters change externally (e.g. URL)
  useEffect(() => {
    if (filters.origin[0]) setOrigin(filters.origin[0]);
    if (filters.destination[0]) setDestination(filters.destination[0]);
    if (filters.departureDate) setDate(filters.departureDate);
  }, [filters]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    updateFilter('origin', origin ? [origin] : []);
    updateFilter('destination', destination ? [destination] : []);
    updateFilter('departureDate', date || null);
  };

  return (
    <div className="search-bar-container">
      <form className="search-bar" onSubmit={handleSearch}>
        <div className="search-input-group">
          <MapPin size={18} className="search-icon" />
          <input
            type="text"
            placeholder="From (e.g. LHR)"
            value={origin}
            onChange={(e) => setOrigin(e.target.value.toUpperCase())}
            className="search-input"
          />
        </div>
        
        <div className="search-input-group">
          <MapPin size={18} className="search-icon" />
          <input
            type="text"
            placeholder="To (e.g. JFK)"
            value={destination}
            onChange={(e) => setDestination(e.target.value.toUpperCase())}
            className="search-input"
          />
        </div>

        <div className="search-input-group">
          <Calendar size={18} className="search-icon" />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="search-input"
          />
        </div>

        <button type="submit" className="search-button">
          <Search size={20} />
          <span>Search</span>
        </button>
      </form>
    </div>
  );
};
