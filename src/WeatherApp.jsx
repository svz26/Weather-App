import React, { useState } from 'react';

function WeatherApp() {
  const [city, setCity] = useState('');
  const [temperature, setTemperature] = useState(null);
  const [error, setError] = useState('');
  const [condition, setCondition] = useState('');

  const getWeather = async () => {
    if (!city) return;

    try {
      const response = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=ef06b8dcc71f4c679d5142220252107&q=${city}&aqi=no`
      );
      const data = await response.json();

      if (data.error) {
        setTemperature(null);
        setCondition('');
        setError(data.error.message);
      } else {
        setTemperature(data.current.temp_c);
        setCondition(data.current.condition.text);
        setError('');
      }
    } catch (err) {
      setError('Failed to fetch weather');
      setTemperature(null);
      setCondition('');
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-sky-400 to-blue-600 text-white">
      <div className="bg-white/20 backdrop-blur-md p-10 rounded-xl shadow-xl text-center w-[90%] max-w-md">
        <h1 className="text-4xl font-bold mb-4">🌤️ Weather App</h1>
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="w-full p-2 rounded-md mb-4 text-black"
        />
        <button
          onClick={getWeather}
          className="bg-white/30 hover:bg-white/50 text-white font-semibold py-2 px-4 rounded-md"
        >
          Get Weather
        </button>
        {temperature !== null && (
          <div className="mt-4">
            <p className="text-xl">🌡️ Temperature in {city}: {temperature}°C</p>
            <p className="text-lg">🌥️ Condition: {condition}</p>
          </div>
        )}
        {error && <p className="mt-4 text-red-200">{error}</p>}
      </div>
    </div>
  );
}

export default WeatherApp;
