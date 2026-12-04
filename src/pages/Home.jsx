import { useEffect, useState } from 'react';
import { Cloud, CloudRain, CloudSun, Droplets, Wind, ThermometerSun, MapPin, RefreshCw } from 'lucide-react';

const CITIES = [
  { name: 'Kathmandu', lat: 27.7172, lon: 85.3240 },
  { name: 'London', lat: 51.5072, lon: -0.1276 },
  { name: 'New York', lat: 40.7128, lon: -74.0060 },
  { name: 'Tokyo', lat: 35.6762, lon: 139.6503 },
  { name: 'Sydney', lat: -33.8688, lon: 151.2093 },
  { name: 'Dubai', lat: 25.2048, lon: 55.2708 }
];

function conditionLabel(code) {
  if (code === 0) return 'Clear sky';
  if ([1, 2].includes(code)) return 'Mainly clear';
  if (code === 3) return 'Overcast';
  if ([45, 48].includes(code)) return 'Fog';
  if ([51, 53, 55, 56, 57].includes(code)) return 'Drizzle';
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return 'Rain';
  if ([71, 73, 75, 77, 85, 86].includes(code)) return 'Snow';
  if ([95, 96, 99].includes(code)) return 'Thunderstorm';
  return 'Variable conditions';
}

export default function Home({ defaultCity, unit, setUnit }) {
  const [city, setCity] = useState(defaultCity);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    async function loadWeather() {
      const selected = CITIES.find(item => item.name === city);
      if (!selected) return;
      setLoading(true);
      setError('');
      try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${selected.lat}&longitude=${selected.lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m&timezone=auto`;
        const response = await fetch(url);
        if (!response.ok) throw new Error('Weather service is temporarily unavailable.');
        const data = await response.json();
        if (active) setWeather(data.current);
      } catch (err) {
        if (active) setError(err.message || 'Unable to load weather. Please try again.');
      } finally {
        if (active) setLoading(false);
      }
    }
    loadWeather();
    return () => { active = false; };
  }, [city]);

  const celsius = weather?.temperature_2m;
  const displayedTemp = celsius == null ? '--' : Math.round(unit === 'fahrenheit' ? (celsius * 9 / 5) + 32 : celsius);
  const unitSymbol = unit === 'fahrenheit' ? '°F' : '°C';
  const currentCondition = weather ? conditionLabel(weather.weather_code) : 'Current conditions';

  return (
    <section className="home-view">
      <div className="intro-row">
        <div><p className="eyebrow">LIVE CONDITIONS</p><h1>Weather, at a glance.</h1>
          <p className="muted">A simple forecast dashboard for places around the world.</p></div>
        <div className="unit-switch" aria-label="Temperature unit">
          <button className={unit === 'celsius' ? 'selected' : ''} onClick={() => setUnit('celsius')}>°C</button>
          <button className={unit === 'fahrenheit' ? 'selected' : ''} onClick={() => setUnit('fahrenheit')}>°F</button>
        </div>
      </div>
      <div className="selector-panel">
        <label htmlFor="city-select"><MapPin size={17} /> Choose a city</label>
        <select id="city-select" value={city} onChange={e => setCity(e.target.value)}>
          {CITIES.map(item => <option key={item.name} value={item.name}>{item.name}</option>)}
        </select>
        <span className="live-tag"><span className="live-dot" /> Live data</span>
      </div>
      {error && <div className="error-box" role="alert">{error}</div>}
      {loading ? <div className="loading-card"><RefreshCw className="spin" /> Loading weather for {city}…</div> :
        weather && <div className="weather-layout">
          <article className="hero-weather">
            <div className="hero-top"><span className="location"><MapPin size={16} /> {city}</span><span className="today">CURRENT WEATHER</span></div>
            <div className="hero-main"><div><div className="temperature">{displayedTemp}<span>{unitSymbol}</span></div><p className="condition">{currentCondition}</p></div>
              <div className="weather-symbol">{weather.is_day ? <CloudSun size={92} strokeWidth={1.2} /> : <Cloud size={92} strokeWidth={1.2} />}</div>
            </div>
            <p className="feels-like">Feels like {Math.round(unit === 'fahrenheit' ? weather.apparent_temperature * 9 / 5 + 32 : weather.apparent_temperature)}{unitSymbol}</p>
          </article>
          <div className="metrics-grid">
            <Metric icon={<Droplets />} label="Humidity" value={`${weather.relative_humidity_2m}%`} />
            <Metric icon={<Wind />} label="Wind speed" value={`${weather.wind_speed_10m} km/h`} />
            <Metric icon={<ThermometerSun />} label="Precipitation" value={`${weather.precipitation} mm`} />
            <Metric icon={<CloudRain />} label="Weather code" value={weather.weather_code} />
          </div>
        </div>}
      <p className="data-note">Weather information updates when you choose another city. Data is provided by Open-Meteo.</p>
    </section>
  );
}

function Metric({ icon, label, value }) {
  return <article className="metric-card"><span className="metric-icon">{icon}</span><p>{label}</p><strong>{value}</strong></article>;
}
