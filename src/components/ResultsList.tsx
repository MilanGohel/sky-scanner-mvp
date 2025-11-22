import React, { useState } from 'react';
import type { Flight, SortOption } from '../lib/types';
import { FlightCard } from './FlightCard';
import './ResultsList.css';

interface ResultsListProps {
  flights: Flight[];
  totalResults: number;
  sortBy: SortOption;
  setSortBy: (option: SortOption) => void;
  loading: boolean;
}

const PAGE_SIZE = 10;

export const ResultsList: React.FC<ResultsListProps> = ({
  flights,
  totalResults,
  sortBy,
  setSortBy,
  loading
}) => {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + PAGE_SIZE);
  };

  const visibleFlights = flights.slice(0, visibleCount);

  if (loading) {
    return <div className="results-loading">Loading flights...</div>;
  }

  if (totalResults === 0) {
    return (
      <div className="results-empty">
        <h3>No flights found</h3>
        <p>Try adjusting your filters to see more results.</p>
      </div>
    );
  }

  return (
    <div className="results-list">
      <div className="results-header">
        <div className="results-count">
          <strong>{totalResults}</strong> results found
        </div>
        <div className="sort-controls">
          <label>Sort by:</label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="sort-select"
          >
            <option value="best_value">Best Value</option>
            <option value="price_asc">Cheapest</option>
            <option value="duration_asc">Fastest</option>
            <option value="departure_asc">Earliest Departure</option>
            <option value="arrival_asc">Earliest Arrival</option>
          </select>
        </div>
      </div>

      <div className="flight-cards-container">
        {visibleFlights.map(flight => (
          <FlightCard key={flight.id} flight={flight} />
        ))}
      </div>

      {visibleCount < totalResults && (
        <button className="load-more-button" onClick={handleLoadMore}>
          Show more results
        </button>
      )}
    </div>
  );
};
