import React, { useMemo } from 'react';
import type { FilterState, Flight } from '../lib/types';
import { X } from 'lucide-react';
import './FiltersPanel.css';

interface FiltersPanelProps {
  filters: FilterState;
  updateFilter: (key: keyof FilterState, value: any) => void;
  allFlights: Flight[];
  isOpen: boolean;
  onClose: () => void;
}

export const FiltersPanel: React.FC<FiltersPanelProps> = ({
  filters,
  updateFilter,
  allFlights,
  isOpen,
  onClose
}) => {
  // Derive unique airlines from data
  const uniqueAirlines = useMemo(() => {
    const airlines = new Set<string>();
    const airlineMap = new Map<string, string>();
    allFlights.forEach(f => {
      airlines.add(f.airline_code);
      airlineMap.set(f.airline_code, f.airline);
    });
    return Array.from(airlines).map(code => ({ code, name: airlineMap.get(code) }));
  }, [allFlights]);

  const handleStopChange = (stop: number) => {
    const newStops = filters.stops.includes(stop)
      ? filters.stops.filter(s => s !== stop)
      : [...filters.stops, stop];
    updateFilter('stops', newStops);
  };

  const handleAirlineChange = (code: string) => {
    const newAirlines = filters.airlines.includes(code)
      ? filters.airlines.filter(a => a !== code)
      : [...filters.airlines, code];
    updateFilter('airlines', newAirlines);
  };

  return (
    <aside className={`filters-panel ${isOpen ? 'open' : ''}`}>
      <div className="filters-header">
        <h2>Filters</h2>
        <button className="close-filters" onClick={onClose} aria-label="Close filters">
          <X size={24} />
        </button>
      </div>

      <div className="filter-group">
        <h3>Stops</h3>
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={filters.stops.includes(0)}
            onChange={() => handleStopChange(0)}
          />
          Direct
        </label>
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={filters.stops.includes(1)}
            onChange={() => handleStopChange(1)}
          />
          1 Stop
        </label>
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={filters.stops.includes(2)}
            onChange={() => handleStopChange(2)}
          />
          2+ Stops
        </label>
      </div>

      <div className="filter-group">
        <h3>Price</h3>
        <div className="price-slider-container">
          <input
            type="range"
            min="0"
            max="5000"
            step="50"
            value={filters.priceRange[1]}
            onChange={(e) => updateFilter('priceRange', [0, parseInt(e.target.value)])}
            className="price-slider"
          />
          <div className="price-label">
            Up to ${filters.priceRange[1]}
          </div>
        </div>
      </div>

      <div className="filter-group">
        <h3>Cabin Class</h3>
        <select
          value={filters.cabin[0] || ''}
          onChange={(e) => updateFilter('cabin', e.target.value ? [e.target.value] : [])}
          className="filter-select"
        >
          <option value="">Any</option>
          <option value="Economy">Economy</option>
          <option value="Premium Economy">Premium Economy</option>
          <option value="Business">Business</option>
          <option value="First">First</option>
        </select>
      </div>

      <div className="filter-group">
        <h3>Airlines</h3>
        {uniqueAirlines.map(airline => (
          <label key={airline.code} className="checkbox-label">
            <input
              type="checkbox"
              checked={filters.airlines.includes(airline.code)}
              onChange={() => handleAirlineChange(airline.code)}
            />
            {airline.name}
          </label>
        ))}
      </div>

      <div className="filter-group">
        <h3>Options</h3>
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={filters.refundable}
            onChange={(e) => updateFilter('refundable', e.target.checked)}
          />
          Refundable only
        </label>
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={filters.baggageIncluded}
            onChange={(e) => updateFilter('baggageIncluded', e.target.checked)}
          />
          Baggage included
        </label>
      </div>
    </aside>
  );
};
