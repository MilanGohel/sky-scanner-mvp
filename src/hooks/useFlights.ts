import { useState, useEffect } from 'react';
import type { Flight } from '../lib/types';
import flightsData from '../../data/flights.json';

export function useFlights() {
    const [flights, setFlights] = useState<Flight[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        // Simulate network delay
        const timer = setTimeout(() => {
            try {
                // Validate data structure roughly (in a real app, use Zod)
                if (Array.isArray(flightsData)) {
                    setFlights(flightsData as Flight[]);
                } else {
                    setError('Invalid data format');
                }
            } catch (err) {
                setError('Failed to load flights');
            } finally {
                setLoading(false);
            }
        }, 500);

        return () => clearTimeout(timer);
    }, []);

    return { flights, loading, error };
}
