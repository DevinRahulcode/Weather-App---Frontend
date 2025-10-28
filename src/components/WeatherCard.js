// src/components/WeatherCard.js
import React from 'react';

function WeatherCard({ weatherData, onRemove, loading, error, cityId }) { // Added cityId prop
  // ... (loading and error states remain the same) ...

  if (!weatherData && !error) { // Handle case where data hasn't loaded yet but no error
      return <div className="weather-card loading">Initializing...</div>; // Or some placeholder
  }

  // Determine city name based on availability
  const cityName = weatherData ? weatherData.cityName : (error ? "Unknown City" : "Loading...");

  return (
    <div className={`weather-card ${error ? 'error' : ''}`}>
      {/* Display city name even if weather fetch fails */}
      <h3>{cityName}</h3>

      {/* Conditionally render weather details or error */}
      {error ? (
        <p>Error: {error}</p>
      ) : weatherData ? (
        <>
          <p>Temp: {weatherData.temperature}°C</p>
          <p>Wind: {weatherData.windSpeed} km/h</p>
          <p>Conditions: {weatherData.conditionDescription}</p>
          <p>Last Updated: {new Date(weatherData.lastUpdated).toLocaleTimeString()}</p>
        </>
      ) : null}

      {/* The remove button calls the onRemove prop passed from FavoriteList */}
      {/* It already receives the correct function with the ID bound */}
      {onRemove && (
        <button
          onClick={onRemove} // This function already knows the ID
          className={error ? "remove-button-error" : "remove-button"}
          aria-label={`Remove ${cityName}`} // Accessibility improvement
        >
          &times; {/* Use HTML entity for 'X' */}
        </button>
      )}
    </div>
  );
}

export default WeatherCard;