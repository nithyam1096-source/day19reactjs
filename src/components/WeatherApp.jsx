import { useState } from "react";
import api from "../api/axios";

const WeatherApp = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    try {
      const res = await api.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=YOUR_API_KEY&units=metric`
      );
      setWeather(res.data);
      setError("");
    } catch {
      setError("City not found");
    }
  };

  return (
    <div>
      <input onChange={e => setCity(e.target.value)} placeholder="Enter city" />
      <button onClick={fetchWeather}>Get Weather</button>

      {error && <p>{error}</p>}
      {weather && (
        <p>
          {weather.name} - {weather.main.temp}°C
        </p>
      )}
    </div>
  );
};

export default WeatherApp;