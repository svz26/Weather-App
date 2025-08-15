import React, { useState } from 'react';

function App() {
  const [city, setCity] = useState('');
  const [temperature, setTemperature] = useState(null);
  const [condition, setCondition] = useState('');
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    setCity(e.target.value);
  };

  const getWeather = async () => {
    if (!city) {
      setError('Please enter a city name');
      return;
    }

    try {
      const response = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=ef06b8dcc71f4c679d5142220252107&q=${city}&aqi=no`
      );
      const data = await response.json();

      if (data.error) {
        setError(data.error.message);
        setTemperature(null);
        setCondition('');
      } else {
        setTemperature(data.current.temp_c);
        setCondition(data.current.condition.text);
        setError('');
      }
    } catch (err) {
      setError('Failed to fetch weather');
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600 text-white">
      <div className="bg-white/10 backdrop-blur-md p-8 rounded-lg text-center w-[90%] max-w-md">
        <h1 className="text-3xl font-bold mb-4">🌤️ Weather App</h1>
        <input
          type="text"
          value={city}
          onChange={handleInputChange}
          placeholder="Enter city name"
          className="w-full p-2 rounded text-black mb-4"
        />
        <button
          onClick={getWeather}
          className="bg-white/30 hover:bg-white/50 text-white font-semibold py-2 px-4 rounded"
        >
          Get Weather
        </button>

        {temperature !== null && (
          <div className="mt-4">
            <p className="text-xl">🌡️ {temperature}°C in {city}</p>
            <p className="text-lg">☁️ {condition}</p>
          </div>
        )}
        {error && <p className="mt-4 text-red-200">{error}</p>}
      </div>
    </div>
  );
}

export default App;
