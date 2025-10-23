import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("Cairo");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const API_KEY = "590e1f3a471cb0fed39a32ee12fbb11b"; // مفتاح الـ API بتاعك

  const fetchWeather = async () => {
    if (!city.trim()) {
      setError("Please enter a city name");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const API_URL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
      const res = await fetch(API_URL);
      if (!res.ok) {
        throw new Error("City not found. Try another name!");
      }

      const result = await res.json();
      setData(result);
    } catch (err) {
      setError(err.message);
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather();
    // eslint-disable-next-line
  }, []);

  return (
    <div className="container">
      <h1>🌤 Weather App</h1>

      <div className="input-box">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name"
        />
        <button onClick={fetchWeather}>Get Weather</button>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}

      {data && !error && (
        <div className="card">
          <h2>{data.name}</h2>
          <p>{Math.round(data.main.temp)}°C</p>
          <p>{data.weather[0].description}</p>
        </div>
      )}
    </div>
  );
}

export default App;
