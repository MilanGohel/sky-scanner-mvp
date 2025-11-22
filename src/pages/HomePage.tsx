import React, { useState } from 'react';
import { useFlights } from '../hooks/useFlights';
import { useFilters } from '../hooks/useFilters';
import { SearchBar } from '../components/SearchBar';
import { FiltersPanel } from '../components/FiltersPanel';
import { ResultsList } from '../components/ResultsList';
import { Filter } from 'lucide-react';

export const HomePage: React.FC = () => {
  const { flights, loading, error } = useFlights();
  const { 
    filters, 
    updateFilter, 
    sortBy, 
    setSortBy, 
    filteredFlights, 
    totalResults,
    allFlights 
  } = useFilters(flights);

  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  if (error) {
    return <div className="app-error">Error: {error}</div>;
  }

  return (
    <div className="home-page">
      <SearchBar filters={filters} updateFilter={updateFilter} />

      <main className="main-content">
        <div className="mobile-filter-toggle">
          <button 
            className="filter-toggle-button"
            onClick={() => setIsMobileFiltersOpen(true)}
          >
            <Filter size={18} />
            Filters
            {filteredFlights.length > 0 && <span className="filter-badge">{filteredFlights.length}</span>}
          </button>
        </div>

        <div className="layout-grid">
          <FiltersPanel 
            filters={filters} 
            updateFilter={updateFilter} 
            allFlights={allFlights}
            isOpen={isMobileFiltersOpen}
            onClose={() => setIsMobileFiltersOpen(false)}
          />
          
          <ResultsList 
            flights={filteredFlights} 
            totalResults={totalResults}
            sortBy={sortBy}
            setSortBy={setSortBy}
            loading={loading}
          />
        </div>
      </main>
    </div>
  );
};
