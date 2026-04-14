import './App.css'
import SearchBox from './components/SearchBox'
import WeatherCard from './components/WeatherCard'
import { useWeather } from './hooks/useWeather'

function App() {
  const {
    weather,
    forecast,
    loading,
    error,
    getWeather,
    getWeatherByLocation,
  } = useWeather()

  return (
    <div className="app">
      <div className="weather-container">
        <h1>Weather App</h1>
        <p className="subtitle">Check live weather in any city</p>

        <SearchBox
          onSearch={getWeather}
          onUseLocation={getWeatherByLocation}
        />

        {loading && <p className="message">Loading...</p>}
        {error && <p className="error">{error}</p>}

        <WeatherCard weather={weather} />

        {forecast && (
          <div className="forecast-note">
            Forecast data loaded successfully
          </div>
        )}
      </div>
    </div>
  )
}

export default App