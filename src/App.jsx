import React, { useState } from "react";
import "./index.css";

const weatherImages = {
  Clear: "https://i.pinimg.com/736x/8d/b5/7c/8db57ca5f57bf12750dbbe380ef8a242.jpg",
  Clouds: "https://i.pinimg.com/1200x/78/b3/8e/78b38ef16aa785795152373de472a7f1.jpg",
  Rain: "https://i.pinimg.com/736x/4f/f8/d9/4ff8d98069844edc685cc841dbcebed3.jpg",
  Thunderstorm: "https://i.pinimg.com/1200x/96/c5/1c/96c51c93195647b36d0681b80b05d627.jpg",
  Drizzle: "https://i.pinimg.com/1200x/bd/d5/c4/bdd5c459026a312e79f40a33125fa7bf.jpg",
  Snow: "http://i.pinimg.com/736x/48/14/26/481426a0d94b7e5ecbbfca717a706e9c.jpg",
  Mist: "https://i.pinimg.com/1200x/11/05/c6/1105c6786547cfd4860a60321bc0b05b.jpg",
  Haze: "https://i.pinimg.com/1200x/b1/e4/17/b1e417163e9cff4d98caafbfd3f40de0.jpg",
  Smoke: "https://i.pinimg.com/1200x/3e/0d/7f/3e0d7ff25866d7e27c36d67ac844b28f.jpg",
  Dust: "https://i.pinimg.com/736x/f6/59/06/f659068d03bead26d9ddc59ac7103493.jpg",
  Fog: "https://i.pinimg.com/1200x/b9/d4/54/b9d454313c9cd2cbd711289aa8e6cf77.jpg",
};

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    if (!city) return;
    try {
      setError("");
      const apiKey = import.meta.env.VITE_WEATHER_API_KEY;
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
      const response = await fetch(url);
      const data = await response.json();
      if (data.cod !== 200) throw new Error(data.message);
      setWeather(data);
    } catch {
      setWeather(null);
      setError("City not found. Try again!");
    }
  };

  const bgImage =
    weather && weatherImages[weather.weather[0].main]
      ? weatherImages[weather.weather[0].main]
      : "https://images.unsplash.com/photo-1501973801540-537f08ccae7b?q=80&w=1200";

  return (
    <div
      className="app"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div className="card">
        <h1 className="app-title">🌤️ Weatherly</h1>

        <div className="search-box">
          <input
            type="text"
            placeholder="Enter city name..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button onClick={fetchWeather}>🔍</button>
        </div>

        <div className="weather-info">
          <h2 className="city">{weather ? weather.name : "—"}</h2>
          <p className="temp">
            {weather ? `${Math.round(weather.main.temp)}°C` : "-- °C"}
          </p>
          <p className="desc">
            {weather ? weather.weather[0].description : "Description"}
          </p>
          <div className="details">
            <p>💧 Humidity: {weather ? weather.main.humidity : "--"}%</p>
            <p>
              🌪️ Wind:{" "}
              {weather ? (weather.wind.speed * 3.6).toFixed(1) : "--"} km/h
            </p>
          </div>
        </div>

        {error && <p className="error">{error}</p>}
      </div>
    </div>
  );
}
