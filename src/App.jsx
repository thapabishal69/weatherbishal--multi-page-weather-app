import { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';

const DEFAULT_CITY = 'Kathmandu';

export default function App() {
  const [unit, setUnit] = useState(() => localStorage.getItem('wb-unit') || 'celsius');
  const [theme, setTheme] = useState(() => localStorage.getItem('wb-theme') || 'dark');

  useEffect(() => { localStorage.setItem('wb-unit', unit); }, [unit]);
  useEffect(() => { localStorage.setItem('wb-theme', theme); }, [theme]);

  return (
    <div className={`app ${theme}`}>
      <Navbar theme={theme} setTheme={setTheme} />
      <main className="page-shell">
        <Routes>
          <Route path="/" element={<Home defaultCity={DEFAULT_CITY} unit={unit} setUnit={setUnit} />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home defaultCity={DEFAULT_CITY} unit={unit} setUnit={setUnit} />} />
        </Routes>
      </main>
      <footer className="footer">WeatherBishal <span>•</span> Weather data by Open-Meteo</footer>
    </div>
  );
}
