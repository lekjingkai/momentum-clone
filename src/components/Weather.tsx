import { useEffect, useState } from "react";
import "../styles/Weather.css";
import { fetchCurrentWeather, type CurrentWeather } from "../api/weather";

// OpenWeather icon codes (e.g. "01d") mapped to the bundled icon images
const ICONS = Object.fromEntries(
  Object.entries(import.meta.glob<string>("../assets/[0-9][0-9][dn].png", { eager: true, import: "default" })).map(([path, url]) => [
    path.slice(-7, -4),
    url,
  ]),
);

function geolocationErrorMessage(error: GeolocationPositionError): string {
  switch (error.code) {
    case error.PERMISSION_DENIED:
      return "Enable location for Weather App";
    case error.POSITION_UNAVAILABLE:
      return "Location is unavailable.";
    case error.TIMEOUT:
      return "Location timed out";
    default:
      return "An unknown error occurred.";
  }
}

const Weather = () => {
  const [weather, setWeather] = useState<CurrentWeather | null>(null);
  const [errorMsg, setErrorMsg] = useState(() => ("geolocation" in navigator ? "" : "Geolocation is not supported by this browser."));

  useEffect(() => {
    if (!("geolocation" in navigator)) return;
    const controller = new AbortController();

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        fetchCurrentWeather(coords.latitude, coords.longitude, controller.signal)
          .then(setWeather)
          .catch(() => {
            if (!controller.signal.aborted) setErrorMsg("Weather is unavailable right now.");
          });
      },
      (error) => setErrorMsg(geolocationErrorMessage(error)),
    );

    return () => controller.abort();
  }, []);

  const icon = weather?.weather[0] && ICONS[weather.weather[0].icon];

  return (
    <div className="weatherContainer">
      {weather && (
        <div className="weather-main">
          <div className="weather-header">
            {icon && <img src={icon} alt={weather.weather[0]?.description ?? "weather status icon"} className="weather-icon" />}
            <h2 className="temp">{Math.round(weather.main.temp)}&deg; C</h2>
          </div>
          <p className="weatherText">{weather.name}</p>
        </div>
      )}
      <p className="weather-error-msg">{errorMsg}</p>
    </div>
  );
};

export default Weather;
