import React, { useState } from 'react';

function AddCityForm({ onAddCity }) {
  const [cityName, setCityName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!cityName.trim()) {
      setError('City name cannot be empty.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      await onAddCity(cityName);
      setCityName(''); // Clear input after successful add
    } catch (err) {
      setError(err.message || 'Failed to add city.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="add-city-form">
      <input
        type="text"
        value={cityName}
        onChange={(e) => setCityName(e.target.value)}
        placeholder="Enter city name"
        disabled={loading}
      />
      <button type="submit" disabled={loading}>
        {loading ? 'Adding...' : 'Add Favorite'}
      </button>
      {error && <p className="error-message">{error}</p>}
    </form>
  );
}

export default AddCityForm;