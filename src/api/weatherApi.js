import axios from 'axios';

// The base URL of your Spring Boot backend
// Make sure this matches where your backend is running (localhost:8080)
const API_BASE_URL = 'http://localhost:8081/api/v1';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Fetches all favorite cities
export const getFavorites = () => {
  return apiClient.get('/favorites');
};

// Adds a new favorite city
export const addFavorite = (cityName) => {
  return apiClient.post('/favorites', { cityName });
};

// Removes a favorite city by its ID
export const removeFavorite = (id) => {
  return apiClient.delete(`/favorites/${id}`);
};

// Fetches the current weather for a specific city
export const getWeatherForCity = (cityName) => {
  // Use URLSearchParams to correctly encode the city name
  const params = new URLSearchParams({ city: cityName });
  return apiClient.get(`/weather?${params.toString()}`);
};