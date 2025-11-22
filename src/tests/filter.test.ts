import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useFilters } from '../hooks/useFilters';
import type { Flight } from '../lib/types';

// Mock data
const mockFlights: Flight[] = [
    {
        id: '1',
        airline: 'Airline A',
        airline_code: 'AA',
        flight_number: 'AA123',
        origin: { city: 'London', iata: 'LHR', airport: 'Heathrow' },
        destination: { city: 'New York', iata: 'JFK', airport: 'JFK' },
        departure: '2023-10-10T10:00:00Z',
        arrival: '2023-10-10T18:00:00Z',
        duration_minutes: 480,
        stops: 0,
        stop_airports: [],
        aircraft: 'Boeing 777',
        cabin: 'Economy',
        fare: { amount: 500, currency: 'USD', baggage_included: true, refundable: false, taxes: 50, fees: 20, total: 570 },
        amenities: { wifi: true, meals: true, power: true },
        booking_url: 'http://example.com'
    },
    {
        id: '2',
        airline: 'Airline B',
        airline_code: 'BB',
        flight_number: 'BB456',
        origin: { city: 'London', iata: 'LHR', airport: 'Heathrow' },
        destination: { city: 'New York', iata: 'JFK', airport: 'JFK' },
        departure: '2023-10-10T12:00:00Z',
        arrival: '2023-10-10T22:00:00Z',
        duration_minutes: 600,
        stops: 1,
        stop_airports: ['CDG'],
        aircraft: 'Airbus A350',
        cabin: 'Economy',
        fare: { amount: 400, currency: 'USD', baggage_included: false, refundable: true, taxes: 40, fees: 10, total: 450 },
        amenities: { wifi: false, meals: true, power: false },
        booking_url: 'http://example.com'
    }
];

describe('useFilters', () => {
    beforeEach(() => {
        window.history.replaceState({}, '', '/');
    });

    it('should return all flights initially', () => {
        const { result } = renderHook(() => useFilters(mockFlights));
        expect(result.current.filteredFlights).toHaveLength(2);
    });

    it('should filter by stops', () => {
        const { result } = renderHook(() => useFilters(mockFlights));

        act(() => {
            result.current.updateFilter('stops', [0]);
        });

        expect(result.current.filteredFlights).toHaveLength(1);
        expect(result.current.filteredFlights[0].id).toBe('1');
    });

    it('should filter by price', () => {
        const { result } = renderHook(() => useFilters(mockFlights));

        act(() => {
            result.current.updateFilter('priceRange', [0, 500]);
        });

        expect(result.current.filteredFlights).toHaveLength(1);
        expect(result.current.filteredFlights[0].id).toBe('2'); // Total 450
    });

    it('should filter by airline', () => {
        const { result } = renderHook(() => useFilters(mockFlights));

        act(() => {
            result.current.updateFilter('airlines', ['AA']);
        });

        expect(result.current.filteredFlights).toHaveLength(1);
        expect(result.current.filteredFlights[0].airline_code).toBe('AA');
    });

    it('should sort by price ascending', () => {
        const { result } = renderHook(() => useFilters(mockFlights));

        act(() => {
            result.current.setSortBy('price_asc');
        });

        expect(result.current.filteredFlights[0].id).toBe('2'); // 450 < 570
        expect(result.current.filteredFlights[1].id).toBe('1');
    });

    it('should sort by duration ascending', () => {
        const { result } = renderHook(() => useFilters(mockFlights));

        act(() => {
            result.current.setSortBy('duration_asc');
        });

        expect(result.current.filteredFlights[0].id).toBe('1'); // 480 < 600
        expect(result.current.filteredFlights[1].id).toBe('2');
    });
});
