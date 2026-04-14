// // 1st working version

// export function WeatherCard({ data }) {
//   const { name, main, weather, sys } = data;
//   const iconUrl = `https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`;

//   return (
//     <div style={{ background: '#1e293b', borderRadius: '16px',
//       padding: '2rem', textAlign: 'center', marginTop: '1.5rem' }}>
//       <h2 style={{ fontSize: '1.6rem' }}>{name}, {sys.country}</h2>
//       <img src={iconUrl} alt={weather[0].description} width="80" />
//       <p style={{ fontSize: '3.5rem', fontWeight: 'bold' }}>
//         {Math.round(main.temp)}°C
//       </p>
//       <p style={{ textTransform: 'capitalize', color: '#94a3b8', marginBottom: '1rem' }}>
//         {weather[0].description}
//       </p>
//       <p style={{ color: '#94a3b8' }}>
//         Humidity: <strong>{main.humidity}%</strong>
//           Feels like: <strong>{Math.round(main.feels_like)}°C</strong>
//       </p>
//     </div>
//   );
// }

// 2nd version
function WeatherCard({ weather }) {
  if (!weather) return null

  const condition = weather.weather[0].main

  const getWeatherIcon = () => {
    switch (condition) {
      case 'Clouds':
        return '☁️'
      case 'Rain':
        return '🌧️'
      case 'Clear':
        return '☀️'
      case 'Thunderstorm':
        return '⛈️'
      case 'Snow':
        return '❄️'
      case 'Mist':
      case 'Haze':
      case 'Fog':
        return '🌫️'
      default:
        return '🌤️'
    }
  }

  return (
    <div className="weather-card">
      <div className="weather-icon">{getWeatherIcon()}</div>
      <h2>
        {weather.name}, {weather.sys.country}
      </h2>
      <h3>{Math.round(weather.main.temp)}°C</h3>
      <p className="condition">{weather.weather[0].description}</p>

      <div className="weather-details">
        <div className="detail-box">
          <span>Feels Like</span>
          <strong>{Math.round(weather.main.feels_like)}°C</strong>
        </div>

        <div className="detail-box">
          <span>Humidity</span>
          <strong>{weather.main.humidity}%</strong>
        </div>

        <div className="detail-box">
          <span>Wind</span>
          <strong>{weather.wind.speed} m/s</strong>
        </div>

        <div className="detail-box">
          <span>Pressure</span>
          <strong>{weather.main.pressure} hPa</strong>
        </div>
      </div>
    </div>
  )
}

export default WeatherCard
// <div style ={{ background: '#1e293b', boarderRadius ; '16px',}}
// div classname style = {{background: '#1e29b', boarderradius }}