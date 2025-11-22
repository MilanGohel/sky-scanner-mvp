const fs = require('fs');
const path = require('path');

const airlines = [
  { name: 'British Airways', code: 'BA' },
  { name: 'Delta Air Lines', code: 'DL' },
  { name: 'Emirates', code: 'EK' },
  { name: 'Lufthansa', code: 'LH' },
  { name: 'Air France', code: 'AF' },
  { name: 'United Airlines', code: 'UA' },
  { name: 'Qatar Airways', code: 'QR' },
  { name: 'Singapore Airlines', code: 'SQ' },
];

const airports = [
  { city: 'London', iata: 'LHR', airport: 'Heathrow Airport' },
  { city: 'New York', iata: 'JFK', airport: 'John F. Kennedy International Airport' },
  { city: 'Dubai', iata: 'DXB', airport: 'Dubai International Airport' },
  { city: 'Frankfurt', iata: 'FRA', airport: 'Frankfurt Airport' },
  { city: 'Paris', iata: 'CDG', airport: 'Charles de Gaulle Airport' },
  { city: 'Singapore', iata: 'SIN', airport: 'Changi Airport' },
  { city: 'Tokyo', iata: 'HND', airport: 'Haneda Airport' },
  { city: 'Los Angeles', iata: 'LAX', airport: 'Los Angeles International Airport' },
];

const cabins = ['Economy', 'Premium Economy', 'Business', 'First'];

function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getRandomElement(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function addMinutes(date, minutes) {
  return new Date(date.getTime() + minutes * 60000);
}

const flights = [];
const baseDate = new Date();
baseDate.setDate(baseDate.getDate() + 1); // Start tomorrow

for (let i = 0; i < 25; i++) {
  const origin = getRandomElement(airports);
  let destination = getRandomElement(airports);
  while (destination.iata === origin.iata) {
    destination = getRandomElement(airports);
  }

  const airline = getRandomElement(airlines);
  const flightNumber = `${airline.code}${getRandomInt(100, 999)}`;
  
  // Random departure time within next 7 days
  const departureDate = new Date(baseDate);
  departureDate.setDate(baseDate.getDate() + getRandomInt(0, 6));
  departureDate.setHours(getRandomInt(5, 23), getRandomInt(0, 59), 0, 0);

  const stops = getRandomInt(0, 2); // 0, 1, or 2 stops
  const stopAirports = [];
  if (stops > 0) {
    let stop = getRandomElement(airports);
    while (stop.iata === origin.iata || stop.iata === destination.iata) {
      stop = getRandomElement(airports);
    }
    stopAirports.push(stop.iata);
    if (stops > 1) {
       let stop2 = getRandomElement(airports);
       while (stop2.iata === origin.iata || stop2.iata === destination.iata || stop2.iata === stop.iata) {
         stop2 = getRandomElement(airports);
       }
       stopAirports.push(stop2.iata);
    }
  }

  // Duration calculation (approximate based on stops)
  const baseDuration = 120 + getRandomInt(0, 600); // 2 to 12 hours base
  const layoverTime = stops * getRandomInt(60, 180); // 1-3 hours per stop
  const durationMinutes = baseDuration + layoverTime;
  
  const arrivalDate = addMinutes(departureDate, durationMinutes);

  const cabin = getRandomElement(cabins);
  
  // Price calculation
  let basePrice = 100 + (durationMinutes * 0.5);
  if (cabin === 'Premium Economy') basePrice *= 1.5;
  if (cabin === 'Business') basePrice *= 3;
  if (cabin === 'First') basePrice *= 5;
  if (stops === 0) basePrice *= 1.2; // Direct usually more expensive
  
  const taxes = Math.floor(basePrice * 0.15);
  const fees = Math.floor(basePrice * 0.05);
  const total = Math.floor(basePrice + taxes + fees);

  flights.push({
    id: `fl_${i + 1}_${Math.random().toString(36).substr(2, 9)}`,
    airline: airline.name,
    airline_code: airline.code,
    flight_number: flightNumber,
    origin: origin,
    destination: destination,
    departure: departureDate.toISOString(),
    arrival: arrivalDate.toISOString(),
    duration_minutes: durationMinutes,
    stops: stops,
    stop_airports: stopAirports,
    aircraft: getRandomElement(['Boeing 777', 'Airbus A350', 'Boeing 787', 'Airbus A320', 'Boeing 737']),
    cabin: cabin,
    fare: {
      amount: Math.floor(basePrice),
      currency: 'USD',
      baggage_included: Math.random() > 0.3,
      refundable: Math.random() > 0.5,
      taxes: taxes,
      fees: fees,
      total: total
    },
    amenities: {
      wifi: Math.random() > 0.4,
      meals: true,
      power: Math.random() > 0.2
    },
    booking_url: `https://www.example.com/book/${flightNumber}`
  });
}

const outputPath = path.join(__dirname, 'data', 'flights.json');
fs.writeFileSync(outputPath, JSON.stringify(flights, null, 2));
console.log(`Generated ${flights.length} flights to ${outputPath}`);
