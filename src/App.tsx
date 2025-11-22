import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { FlightDetailPage } from './pages/FlightDetailPage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <header className="app-header">
          <div className="header-content">
            <h1>SkyScanner MVP</h1>
          </div>
        </header>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/flight/:id" element={<FlightDetailPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
