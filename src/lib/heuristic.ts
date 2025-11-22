import type { Flight } from './types';

/**
 * Calculates a "Best Value" score for a flight.
 * Lower score is better.
 * 
 * Heuristic:
 * - Price is the dominant factor (70% weight normalized)
 * - Duration is the secondary factor (30% weight normalized)
 * 
 * Formula:
 * Score = (Price * 1) + (DurationMinutes * 2)
 * 
 * We treat 1 minute of travel time as roughly equivalent to $2 in "pain" (arbitrary heuristic for MVP).
 * This means saving 1 hour (60 mins) is worth paying $120 more.
 */
export function calculateBestValueScore(flight: Flight): number {
    const price = flight.fare.total;
    const duration = flight.duration_minutes;

    // Simple linear combination
    // Adjust weights to tune the heuristic
    const priceWeight = 1.0;
    const durationWeight = 2.0; // $2 per minute value of time

    return (price * priceWeight) + (duration * durationWeight);
}
