import React, { useState, useEffect } from 'react';
import AddCityForm from './components/AddCityForm';
import FavoriteList from './components/FavoriteList';
import { getFavorites, addFavorite, removeFavorite } from './api/weatherApi';
import './App.css';

function App() {
  const [favorites, setFavorites] = useState([]);
  const [isLoadingFavorites, setIsLoadingFavorites] = useState(true);
  const [favoritesError, setFavoritesError] = useState(null);

  // Fetch initial favorites on component mount
  useEffect(() => {
    fetchFavorites();
  }, []);

  const fetchFavorites = async () => {
    setIsLoadingFavorites(true);
    setFavoritesError(null);
    try {
      const response = await getFavorites();
      setFavorites(response.data);
    } catch (error) {
      console.error("Failed to fetch favorites:", error);
      setFavoritesError('Could not load favorite cities. Please try again.');
    } finally {
      setIsLoadingFavorites(false);
    }
  };

  const handleAddCity = async (cityName) => {
    try {
      await addFavorite(cityName);
      fetchFavorites(); // Re-fetch the list to include the new city
    } catch (error) {
      console.error("Failed to add city:", error);
      // Re-throw the error so the form can display it
      throw new Error(error.response?.data?.message || 'City already exists or failed to add.');
    }
  };

  const handleRemoveFavorite = async (id) => {
    try {
      await removeFavorite(id);
      fetchFavorites(); // Re-fetch the list after removing
    } catch (error) {
      console.error("Failed to remove city:", error);
      setFavoritesError('Could not remove city. Please try again.'); // Show error briefly
    }
  };

  return (
    <div className="App">
      <h1>Weather Dashboard</h1>
      <AddCityForm onAddCity={handleAddCity} />

      {isLoadingFavorites && <p>Loading favorites...</p>}
      {favoritesError && <p className="error-message">{favoritesError}</p>}

      {!isLoadingFavorites && !favoritesError && (
        <FavoriteList
          favorites={favorites}
          onRemoveFavorite={handleRemoveFavorite}
        />
      )}
    </div>
  );
}

export default App;