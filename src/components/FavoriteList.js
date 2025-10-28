import React, { useState, useEffect } from 'react';
import WeatherCard from './WeatherCard';
import { getWeatherForCity } from '../api/weatherApi';

function FavoriteList({ favorites, onRemoveFavorite }) {
  const [weatherDataMap, setWeatherDataMap] = useState({});
  const [loadingMap, setLoadingMap] = useState({});
  const [errorMap, setErrorMap] = useState({});

  useEffect(() => {
    // Clear old data when favorites change
    setWeatherDataMap({});
    setLoadingMap({});
    setErrorMap({});

    // Fetch weather for all current favorites
    favorites.forEach(fav => {
      fetchWeather(fav.cityName);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [favorites]); // Re-run when the favorites list changes

  const fetchWeather = async (cityName) => {
    setLoadingMap(prev => ({ ...prev, [cityName]: true }));
    setErrorMap(prev => ({ ...prev, [cityName]: null })); // Clear previous error
    try {
      const response = await getWeatherForCity(cityName);
      setWeatherDataMap(prev => ({ ...prev, [cityName]: response.data }));
    } catch (err) {
      console.error(`Failed to fetch weather for ${cityName}:`, err);
      let errorMessage = 'Could not load weather.';
      if (err.response && err.response.data && err.response.data.message) {
          errorMessage = err.response.data.message; // Use backend error message if available
      } else if (err.message) {
          errorMessage = err.message;
      }
      setErrorMap(prev => ({ ...prev, [cityName]: errorMessage }));
      setWeatherDataMap(prev => ({ ...prev, [cityName]: null })); // Clear old data on error
    } finally {
      setLoadingMap(prev => ({ ...prev, [cityName]: false }));
    }
  };

  return (
    <div className="favorite-list">
      <h2>Favorite Cities</h2>
      {favorites.length === 0 && <p>Add some cities to see their weather!</p>}
      <div className="weather-cards-container">
        {favorites.map(fav => (
          <WeatherCard
            key={fav.id}
            weatherData={weatherDataMap[fav.cityName]}
            loading={loadingMap[fav.cityName]}
            error={errorMap[fav.cityName]}
            onRemove={() => onRemoveFavorite(fav.id)} // Pass the remove handler
          />
        ))}
      </div>
    </div>
  );
}

export default FavoriteList;