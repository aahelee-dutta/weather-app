import { useState } from 'react'
import './App.css'

function App() {
  const [city, setCity] = useState('')
  const [weather, setWeather] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const search = async () => {
    if (!city.trim()) return
    setLoading(true)
    setError('')
    setWeather(null)
    try {
      const res = await fetch(`http://localhost:8000/weather/${encodeURIComponent(city.trim())}`)
      const data = await res.json()
      if (!res.ok) {
        setError(data.detail || 'Something went wrong')
        return
      }
      setWeather(data)
    } catch {
      setError('Could not connect to the server. Make sure the backend is running.')
    } finally {
      setLoading(false)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') search()
  }

  return (
    <div className="app">
      <h1>Weather App</h1>
      <div className="search">
        <input
          type="text"
          placeholder="Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button onClick={search} disabled={loading}>
          {loading ? 'Searching...' : 'Search'}
        </button>
      </div>

      {error && <p className="error">{error}</p>}

      {weather && (
        <div className="card">
          <h2>{weather.city}, {weather.country}</h2>
          <img
            src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
            alt={weather.condition}
          />
          <p className="condition">{weather.condition}</p>
          <div className="stats">
            <div className="stat">
              <span className="label">Temperature</span>
              <span className="value">{weather.temperature}°C</span>
            </div>
            <div className="stat">
              <span className="label">Feels Like</span>
              <span className="value">{weather.feels_like}°C</span>
            </div>
            <div className="stat">
              <span className="label">Humidity</span>
              <span className="value">{weather.humidity}%</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
