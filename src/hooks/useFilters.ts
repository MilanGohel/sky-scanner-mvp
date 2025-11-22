import { useState, useEffect, useMemo, useCallback } from 'react';
import type { Flight, FilterState, SortOption } from '../lib/types';
import { calculateBestValueScore } from '../lib/heuristic';

const DEFAULT_FILTERS: FilterState = {
    origin: [],
    destination: [],
    departureDate: null,
    passengers: 1,
    cabin: [],
    priceRange: [0, 10000],
    stops: [],
    airlines: [],
    timeOfDay: [],
    refundable: false,
    baggageIncluded: false,
};

export function useFilters(flights: Flight[]) {
    const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
    const [sortBy, setSortBy] = useState<SortOption>('best_value');
    const [isInitialized, setIsInitialized] = useState(false);

    // Initialize from URL
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const newFilters = { ...DEFAULT_FILTERS };

        if (params.has('origin')) newFilters.origin = params.get('origin')?.split(',') || [];
        if (params.has('destination')) newFilters.destination = params.get('destination')?.split(',') || [];
        if (params.has('date')) newFilters.departureDate = params.get('date');
        if (params.has('passengers')) newFilters.passengers = parseInt(params.get('passengers') || '1', 10);
        if (params.has('cabin')) newFilters.cabin = params.get('cabin')?.split(',') || [];
        if (params.has('stops')) newFilters.stops = params.get('stops')?.split(',').map(Number) || [];
        if (params.has('airlines')) newFilters.airlines = params.get('airlines')?.split(',') || [];
        if (params.has('price_max')) newFilters.priceRange = [0, parseInt(params.get('price_max') || '10000', 10)];
        if (params.has('refundable')) newFilters.refundable = params.get('refundable') === 'true';
        if (params.has('baggage')) newFilters.baggageIncluded = params.get('baggage') === 'true';

        if (params.has('sort')) setSortBy(params.get('sort') as SortOption);

        setFilters(newFilters);
        setIsInitialized(true);
    }, []);

    // Sync to URL
    useEffect(() => {
        if (!isInitialized) return;

        const params = new URLSearchParams();
        if (filters.origin.length) params.set('origin', filters.origin.join(','));
        if (filters.destination.length) params.set('destination', filters.destination.join(','));
        if (filters.departureDate) params.set('date', filters.departureDate);
        if (filters.passengers > 1) params.set('passengers', filters.passengers.toString());
        if (filters.cabin.length) params.set('cabin', filters.cabin.join(','));
        if (filters.stops.length) params.set('stops', filters.stops.join(','));
        if (filters.airlines.length) params.set('airlines', filters.airlines.join(','));
        if (filters.priceRange[1] < 10000) params.set('price_max', filters.priceRange[1].toString());
        if (filters.refundable) params.set('refundable', 'true');
        if (filters.baggageIncluded) params.set('baggage', 'true');

        if (sortBy !== 'best_value') params.set('sort', sortBy);

        const newUrl = `${window.location.pathname}?${params.toString()}`;
        window.history.replaceState({}, '', newUrl);
    }, [filters, sortBy, isInitialized]);

    const filteredFlights = useMemo(() => {
        return flights.filter(flight => {
            if (filters.origin.length && !filters.origin.includes(flight.origin.iata)) return false;
            if (filters.destination.length && !filters.destination.includes(flight.destination.iata)) return false;

            if (filters.departureDate) {
                const flightDate = flight.departure.split('T')[0];
                if (flightDate !== filters.departureDate) return false;
            }

            if (filters.cabin.length && !filters.cabin.includes(flight.cabin)) return false;
            if (filters.stops.length && !filters.stops.includes(flight.stops)) return false;
            if (filters.airlines.length && !filters.airlines.includes(flight.airline_code)) return false;

            if (flight.fare.total > filters.priceRange[1]) return false;
            if (filters.refundable && !flight.fare.refundable) return false;
            if (filters.baggageIncluded && !flight.fare.baggage_included) return false;

            return true;
        });
    }, [flights, filters]);

    const sortedFlights = useMemo(() => {
        const sorted = [...filteredFlights];
        switch (sortBy) {
            case 'price_asc':
                sorted.sort((a, b) => a.fare.total - b.fare.total);
                break;
            case 'duration_asc':
                sorted.sort((a, b) => a.duration_minutes - b.duration_minutes);
                break;
            case 'departure_asc':
                sorted.sort((a, b) => new Date(a.departure).getTime() - new Date(b.departure).getTime());
                break;
            case 'arrival_asc':
                sorted.sort((a, b) => new Date(a.arrival).getTime() - new Date(b.arrival).getTime());
                break;
            case 'best_value':
            default:
                sorted.sort((a, b) => calculateBestValueScore(a) - calculateBestValueScore(b));
                break;
        }
        return sorted;
    }, [filteredFlights, sortBy]);

    const updateFilter = useCallback((key: keyof FilterState, value: any) => {
        setFilters(prev => ({ ...prev, [key]: value }));
    }, []);

    return {
        filters,
        updateFilter,
        sortBy,
        setSortBy,
        filteredFlights: sortedFlights,
        totalResults: filteredFlights.length,
        allFlights: flights // Return all flights for calculating counts/facets if needed
    };
}
