# SkyScanner MVP

A React-based flight search application with advanced filtering, sorting, and deep-linking capabilities.

## Features

- **Realistic Data**: Generates 20+ realistic flight entries.
- **Advanced Filtering**: Filter by stops, price, airline, cabin, time, and amenities.
- **Deep Linking**: Shareable URLs with preserved filter state.
- **Best Value Heuristic**: Custom sorting algorithm balancing price and duration.
- **Responsive Design**: Mobile-friendly with a collapsible filter panel.
- **Strict Design System**: No gradients, specific color palette, and minimal shadows.

## Setup & Run

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Generate Data** (Optional, pre-generated in `data/flights.json`):
    ```bash
    node generate_flights.cjs
    ```

3.  **Run Development Server**:
    ```bash
    npm run dev
    ```

4.  **Run Tests**:
    ```bash
    npm run test
    ```

## "Best Value" Heuristic

The "Best Value" sort option uses a weighted score to balance price and duration:

```typescript
Score = (Price * 1.0) + (DurationMinutes * 2.0)
```

- **Price Weight**: 1.0
- **Duration Weight**: 2.0 (implying 1 minute of travel time is worth ~$2 in "pain")

Lower scores are better. This simple heuristic prioritizes cheaper flights but penalizes very long durations (e.g., long layovers).

## Project Structure

- `src/components/`: UI components (FlightCard, FiltersPanel, etc.)
- `src/hooks/`: Custom hooks (`useFlights`, `useFilters`)
- `src/lib/`: Utilities and types (`heuristic.ts`, `types.ts`)
- `src/pages/`: Page components (`HomePage`, `FlightDetailPage`)
- `data/`: Generated flight data JSON
- `tests/`: Unit tests

## Tech Stack

- React 19 + TypeScript
- Vite
- React Router DOM
- Lucide React (Icons)
- Vitest + React Testing Library (Tests)
- Vanilla CSS (CSS Modules/Global Styles)
