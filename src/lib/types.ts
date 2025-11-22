export interface Airport {
    city: string;
    iata: string;
    airport: string;
}

export interface Fare {
    amount: number;
    currency: string;
    baggage_included: boolean;
    refundable: boolean;
    taxes: number;
    fees: number;
    total: number;
}

export interface Amenities {
    wifi: boolean;
    meals: boolean;
    power: boolean;
}

export interface Flight {
    id: string;
    airline: string;
    airline_code: string;
    flight_number: string;
    origin: Airport;
    destination: Airport;
    departure: string; // ISO 8601
    arrival: string; // ISO 8601
    duration_minutes: number;
    stops: number;
    stop_airports: string[];
    aircraft: string;
    cabin: string;
    fare: Fare;
    amenities: Amenities;
    booking_url: string;
}

export interface FilterState {
    origin: string[]; // IATA codes
    destination: string[]; // IATA codes
    departureDate: string | null; // ISO date string YYYY-MM-DD
    passengers: number;
    cabin: string[];
    priceRange: [number, number];
    stops: number[]; // 0, 1, 2
    airlines: string[]; // Airline codes
    timeOfDay: string[]; // 'morning', 'afternoon', 'evening'
    refundable: boolean;
    baggageIncluded: boolean;
}

export type SortOption = 'price_asc' | 'duration_asc' | 'departure_asc' | 'arrival_asc' | 'best_value';
