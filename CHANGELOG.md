# Changelog

## [0.1.0] - 2025-11-22

### Added
- **Data Generation**: Implemented `generate_flights.cjs` to create realistic flight data (25+ entries) with varied airlines, prices, and schedules.
- **Core UI**: Built `FlightCard`, `FiltersPanel`, `SearchBar`, and `ResultsList` components adhering to strict visual guidelines (no gradients, specific shadows).
- **Filtering Logic**: Implemented `useFilters` hook for client-side filtering (stops, price, airlines, etc.) and URL persistence.
- **Sorting**: Added "Best Value", Cheapest, Fastest, Earliest Departure/Arrival sorting options.
- **Best Value Heuristic**: Implemented a custom scoring algorithm `(Price * 1) + (Duration * 2)` to identify the best value flights.
- **Deep Linking**: Integrated `react-router-dom` for flight detail pages (`/flight/:id`) and URL-based filter state.
- **Testing**: Added unit tests for filter and sort logic using Vitest and React Testing Library.
