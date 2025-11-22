import React from 'react';
import type { Flight } from '../lib/types';
import { Briefcase, Wifi, Zap, Utensils, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './FlightCard.css';

interface FlightCardProps {
  flight: Flight;
}

export const FlightCard: React.FC<FlightCardProps> = ({ flight }) => {
  const formatTime = (isoString: string) => {
    return new Date(isoString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (isoString: string) => {
    return new Date(isoString).toLocaleDateString([], { month: 'short', day: 'numeric' });
  };

  const formatDuration = (minutes: number) => {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return `${h}h ${m}m`;
  };

  return (
    <div className="flight-card">
      <div className="flight-card-main">
        <Link to={`/flight/${flight.id}`} className="flight-card-link">
          <div className="airline-info">
            <div className="airline-logo-placeholder">{flight.airline_code}</div>
            <div>
              <div className="airline-name">{flight.airline}</div>
              <div className="flight-number">{flight.flight_number}</div>
            </div>
          </div>

          <div className="route-info">
            <div className="route-segment">
              <div className="time">{formatTime(flight.departure)}</div>
              <div className="airport-code">{flight.origin.iata}</div>
            </div>

            <div className="duration-segment">
              <div className="duration-text">{formatDuration(flight.duration_minutes)}</div>
              <div className="route-line">
                <div className="line"></div>
                {flight.stops > 0 && <div className="stops-dot"></div>}
                <div className="line"></div>
              </div>
              <div className="stops-text">
                {flight.stops === 0 ? 'Direct' : `${flight.stops} stop${flight.stops > 1 ? 's' : ''}`}
              </div>
            </div>

            <div className="route-segment">
              <div className="time">{formatTime(flight.arrival)}</div>
              <div className="airport-code">{flight.destination.iata}</div>
            </div>
          </div>
        </Link>

        <div className="price-section">
          <div className="price-amount">
            {flight.fare.currency} {flight.fare.total}
          </div>
          <div className="price-type">{flight.cabin}</div>
          <a href={flight.booking_url} target="_blank" rel="noopener noreferrer" className="book-button">
            Select <ArrowRight size={16} />
          </a>
        </div>
      </div>

      <div className="flight-card-footer">
        <div className="amenities">
          {flight.amenities.wifi && <div className="amenity-icon" title="Wifi"><Wifi size={14} /></div>}
          {flight.amenities.power && <div className="amenity-icon" title="Power"><Zap size={14} /></div>}
          {flight.amenities.meals && <div className="amenity-icon" title="Meals"><Utensils size={14} /></div>}
          {flight.fare.baggage_included && (
            <div className="amenity-tag">
              <Briefcase size={12} /> <span>Baggage</span>
            </div>
          )}
          {flight.fare.refundable && (
            <div className="amenity-tag success">
              <span>Refundable</span>
            </div>
          )}
        </div>
        <div className="arrival-date">
          Arrives {formatDate(flight.arrival)}
        </div>
      </div>
    </div>
  );
};
