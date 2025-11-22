import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useFlights } from '../hooks/useFlights';
import type { Flight } from '../lib/types';
import { ArrowLeft, Briefcase, Wifi, Zap, Utensils, Calendar } from 'lucide-react';
import '../components/FlightCard.css'; // Reuse styles
import './FlightDetailPage.css';

export const FlightDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { flights, loading } = useFlights();
  const [flight, setFlight] = useState<Flight | null>(null);

  useEffect(() => {
    if (flights.length > 0 && id) {
      const found = flights.find(f => f.id === id);
      setFlight(found || null);
    }
  }, [flights, id]);

  if (loading) return <div className="loading">Loading flight details...</div>;
  if (!flight) return <div className="error">Flight not found</div>;

  return (
    <div className="flight-detail-page">
      <div className="detail-container">
        <Link to="/" className="back-link">
          <ArrowLeft size={20} /> Back to results
        </Link>

        <div className="detail-header">
          <h1>Flight Details</h1>
          <div className="flight-id">Ref: {flight.id}</div>
        </div>

        <div className="flight-card" style={{ cursor: 'default', transform: 'none' }}>
          {/* Reuse FlightCard structure or create a more detailed view */}
          <div className="flight-card-main">
            <div className="airline-info">
              <div className="airline-logo-placeholder">{flight.airline_code}</div>
              <div>
                <div className="airline-name">{flight.airline}</div>
                <div className="flight-number">{flight.flight_number}</div>
                <div className="aircraft-type">{flight.aircraft}</div>
              </div>
            </div>
            {/* ... rest of the card content ... */}
            <div className="route-info">
               {/* ... same as card ... */}
               <div className="route-segment">
                <div className="time">{new Date(flight.departure).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
                <div className="airport-code">{flight.origin.iata}</div>
                <div className="city-name">{flight.origin.city}</div>
              </div>
               <div className="duration-segment">
                <div className="duration-text">{Math.floor(flight.duration_minutes / 60)}h {flight.duration_minutes % 60}m</div>
                <div className="route-line">
                  <div className="line"></div>
                  {flight.stops > 0 && <div className="stops-dot"></div>}
                  <div className="line"></div>
                </div>
                <div className="stops-text">{flight.stops} stops</div>
              </div>
              <div className="route-segment">
                <div className="time">{new Date(flight.arrival).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
                <div className="airport-code">{flight.destination.iata}</div>
                <div className="city-name">{flight.destination.city}</div>
              </div>
            </div>
             <div className="price-section">
              <div className="price-amount">{flight.fare.currency} {flight.fare.total}</div>
              <div className="price-type">{flight.cabin}</div>
            </div>
          </div>
        </div>

        <div className="detail-section">
          <h2>Itinerary</h2>
          <div className="itinerary-item">
            <Calendar size={18} />
            <span>{new Date(flight.departure).toLocaleDateString()}</span>
          </div>
          <div className="itinerary-timeline">
             <div className="timeline-point">
               <strong>{flight.origin.airport} ({flight.origin.iata})</strong>
               <p>{flight.origin.city}</p>
             </div>
             <div className="timeline-line">
               <span>{Math.floor(flight.duration_minutes / 60)}h {flight.duration_minutes % 60}m</span>
             </div>
             <div className="timeline-point">
               <strong>{flight.destination.airport} ({flight.destination.iata})</strong>
               <p>{flight.destination.city}</p>
             </div>
          </div>
        </div>

        <div className="detail-section">
          <h2>Amenities & Fare</h2>
          <div className="amenities-grid">
            <div className={`amenity-item ${flight.amenities.wifi ? 'active' : ''}`}>
              <Wifi size={20} /> Wifi {flight.amenities.wifi ? 'Available' : 'Not Available'}
            </div>
            <div className={`amenity-item ${flight.amenities.power ? 'active' : ''}`}>
              <Zap size={20} /> Power {flight.amenities.power ? 'Available' : 'Not Available'}
            </div>
            <div className={`amenity-item ${flight.amenities.meals ? 'active' : ''}`}>
              <Utensils size={20} /> Meals Included
            </div>
            <div className={`amenity-item ${flight.fare.baggage_included ? 'active' : ''}`}>
              <Briefcase size={20} /> Baggage {flight.fare.baggage_included ? 'Included' : 'Extra'}
            </div>
          </div>
        </div>

        <div className="booking-section">
          <a href={flight.booking_url} target="_blank" rel="noopener noreferrer" className="book-button large">
            Book Now for {flight.fare.currency} {flight.fare.total}
          </a>
        </div>
      </div>
    </div>
  );
};
