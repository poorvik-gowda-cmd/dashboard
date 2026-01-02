import { useEffect, useState } from "react";

export default function Weather() {
  const [city, setCity] = useState("London");
  const [weather, setWeather] = useState(null);

  const fetchWeather = () => {
    fetch(`http://localhost:5000/weather?city=${city}`)
      .then((res) => res.json())
      .then((data) => setWeather(data))
      .catch(() => setWeather(null));
  };

  useEffect(() => {
    fetchWeather();
  }, []);

  return (
    <>
      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={fetchWeather}>Search</button>

      {weather && weather.main && (
        <p>
          {weather.name}: {weather.main.temp}°C,{" "}
          {weather.weather[0].description}
        </p>
      )}
    </>
  );
}



