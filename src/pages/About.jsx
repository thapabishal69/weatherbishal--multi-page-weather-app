
import { Code2, CloudSun, Route, Database } from 'lucide-react';

export default function About() {
  return <section className="content-page">
    <p className="eyebrow">ABOUT THE PROJECT</p><h1>Built to make weather simple.</h1>
    <p className="lead">WeatherBishal is a responsive, client-side React application that displays current weather information for selected cities. It demonstrates routing, API requests, reusable components, and browser-based preference storage.</p>
    <div className="stack-grid">
      <Stack icon={<Code2 />} title="React + Vite" text="React manages the interface with reusable components and hooks. Vite provides the local development server and production build." />
      <Stack icon={<Route />} title="React Router" text="Three client-side routes provide Weather, About, and Contact views without full-page navigation." />
      <Stack icon={<CloudSun />} title="Open-Meteo API" text="The app requests current temperature, humidity, apparent temperature, precipitation, weather code, and wind speed." />
      <Stack icon={<Database />} title="Local Storage" text="Temperature unit and theme preferences are saved in the browser and restored when the app loads again." />
    </div>
    <div className="info-panel"><strong>Privacy note</strong><p>The app does not ask for a user's precise location. It fetches weather for a city selected from the built-in list.</p></div>
  </section>;
}

function Stack({ icon, title, text }) {
  return <article className="stack-card"><span className="stack-icon">{icon}</span><h2>{title}</h2><p>{text}</p></article>;
}
