import { NavLink } from 'react-router-dom';
import { CloudSun, Sun, Moon } from 'lucide-react';

export default function Navbar({ theme, setTheme }) {
  return (
    <header className="navbar">
      <NavLink to="/" className="brand"><span className="brand-icon"><CloudSun size={22} /></span>WeatherBishal</NavLink>
      <nav aria-label="Main navigation">
        <NavLink to="/" end>Weather</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>
      <button className="theme-button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
        {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
        <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
      </button>
    </header>
  );
}
