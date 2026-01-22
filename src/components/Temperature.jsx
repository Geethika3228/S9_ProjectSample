import { Link } from "react-router-dom";
import axios from "axios";
import { useState } from "react";
import "./styles.css";

function Temperature() {
  const [city, setCity] = useState("");
  const [temp, setTemp] = useState(null);
  const [error, setError] = useState("");

  const fetchTemperature = async () => {
    try {
      setError("");
      setTemp(null);

      const geo = await axios.get(
        "https://geocoding-api.open-meteo.com/v1/search",
        { params: { name: city, count: 1 } }
      );

      if (!geo.data.results) {
        setError("City not found");
        return;
      }

      const { latitude, longitude } = geo.data.results[0];

      const weather = await axios.get(
        "https://api.open-meteo.com/v1/forecast",
        {
          params: { latitude, longitude, current_weather: true }
        }
      );

      setTemp(weather.data.current_weather.temperature);
    } catch {
      setError("Unable to fetch weather data");
    }
  };

  return (
    <>
      

      <div className="card">
        <h2>Live City Temperature</h2>
        <p>Enter a city name to receive its current atmospheric temperature.</p>

        <input
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <button onClick={fetchTemperature}>Get Temperature</button>

        {temp !== null && (
          <div className="result">
            The current temperature in <b>{city}</b> is <b>{temp}°C</b>.
          </div>
        )}

        {error && <div className="error">{error}</div>}
      </div>
    </>
  );
}

export default Temperature;
