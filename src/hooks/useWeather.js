// // 1st working version 
// import { useState } from 'react';
// import { getWeatherByCity } from '../services/weatherService';

import { version } from "react"

// export function useWeather() {
//   const [weather, setWeather] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   async function fetchWeather(city) {
//     setLoading(true);
//     setError(null);
//     setWeather(null);
//     try {
//       const data = await getWeatherByCity(city);
//       setWeather(data);
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   }

//   return { weather, loading, error, fetchWeather };
// }

// 2nd  version woking 

// import { useState } from 'react'
// import {
//   fetchCurrentWeather,
//   fetchWeatherByCoords,
//   fetchForecast,
// } from '../services/weatherService'

// export function useWeather() {
//   const [city, setCity] = useState('')
//   const [weather, setWeather] = useState(null)
//   const [forecast, setForecast] = useState(null)
//   const [loading, setLoading] = useState(false)
//   const [error, setError] = useState('')

//   const getWeather = async (searchCity) => {
//     if (!searchCity.trim()) {
//       setError('Please enter a city name')
//       return
//     }

//     try {
//       setLoading(true)
//       setError('')

//       const currentData = await fetchCurrentWeather(searchCity)
//       const forecastData = await fetchForecast(searchCity)

//       setWeather(currentData)
//       setForecast(forecastData)
//       setCity(searchCity)
//     } catch (err) {
//       setError(err.message)
//       setWeather(null)
//       setForecast(null)
//     } finally {
//       setLoading(false)
//     }
//   }

//   const getWeatherByLocation = () => {
//     if (!navigator.geolocation) {
//       setError('Geolocation is not supported by your browser')
//       return
//     }

//     setLoading(true)
//     setError('')

//     navigator.geolocation.getCurrentPosition(
//       async (position) => {
//         try {
//           const { latitude, longitude } = position.coords
//           const currentData = await fetchWeatherByCoords(latitude, longitude)
//           const forecastData = await fetchForecast(currentData.name)

//           setWeather(currentData)
//           setForecast(forecastData)
//           setCity(currentData.name)
//         } catch (err) {
//           setError(err.message)
//           setWeather(null)
//           setForecast(null)
//         } finally {
//           setLoading(false)
//         }
//       },
//       () => {
//         setError('Unable to retrieve your location')
//         setLoading(false)
//       }
//     )
//   }

//   return {
//     city,
//     setCity,
//     weather,
//     forecast,
//     loading,
//     error,
//     getWeather,
//     getWeatherByLocation,
//   }
// }

// 3rd working version

// import { useState } from 'react'
// import {
//   fetchCurrentWeather,
//   fetchWeatherByCoords,
//   fetchForecast,
// } from '../services/weatherService'

// export function useWeather() {
//   const [city, setCity] = useState('')
//   const [weather, setWeather] = useState(null)
//   const [forecast, setForecast] = useState(null)
//   const [loading, setLoading] = useState(false)
//   const [error, setError] = useState('')

//   const getWeather = async (searchCity) => {
//     if (!searchCity.trim()) {
//       setError('Please enter a city name')
//       setWeather(null)
//       setForecast(null)
//       return
//     }

//     try {
//       setLoading(true)
//       setError('')

//       const currentData = await fetchCurrentWeather(searchCity)
//       const forecastData = await fetchForecast(searchCity)

//       setWeather(currentData)
//       setForecast(forecastData)
//       setCity(searchCity)
//     } catch (err) {
//       setError(err.message || 'Failed to fetch weather')
//       setWeather(null)
//       setForecast(null)
//     } finally {
//       setLoading(false)
//     }
//   }

//   const getWeatherByLocation = () => {
//     if (!navigator.geolocation) {
//       setError('Geolocation is not supported by your browser')
//       return
//     }

//     setLoading(true)
//     setError('')

//     navigator.geolocation.getCurrentPosition(
//       async (position) => {
//         try {
//           const { latitude, longitude } = position.coords
//           console.log('Latitude:', latitude, 'Longitude:', longitude)

//           const currentData = await fetchWeatherByCoords(latitude, longitude)
//           const forecastData = await fetchForecast(currentData.name)

//           setWeather(currentData)
//           setForecast(forecastData)
//           setCity(currentData.name)
//         } catch (err) {
//           console.error('Location weather error:', err)
//           setError(err.message || 'Failed to fetch weather for your location')
//           setWeather(null)
//           setForecast(null)
//         } finally {
//           setLoading(false)
//         }
//       },
//       (geoError) => {
//         console.error('Geolocation error:', geoError)

//         switch (geoError.code) {
//           case 1:
//             setError('Location permission denied')
//             break
//           case 2:
//             setError('Location unavailable')
//             break
//           case 3:
//             setError('Location request timed out')
//             break
//           default:
//             setError('Unable to retrieve your location')
//         }

//         setLoading(false)
//       },
//       {
//         enableHighAccuracy: true,
//         timeout: 10000,
//         maximumAge: 0,
//       }
//     )
//   }

//   return {
//     city,
//     setCity,
//     weather,
//     forecast,
//     loading,
//     error,
//     getWeather,
//     getWeatherByLocation,
//   }
// }

// 4th version

import { useState } from 'react'
import {
  fetchCurrentWeather,
  fetchWeatherByCoords,
  fetchForecast,
} from '../services/weatherService'

export function useWeather() {
  const [city, setCity] = useState('')
  const [weather, setWeather] = useState(null)
  const [forecast, setForecast] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const getWeather = async (searchCity) => {
    if (!searchCity.trim()) {
      setError('Please enter a city name')
      setWeather(null)
      setForecast(null)
      return
    }

    try {
      setLoading(true)
      setError('')

      const currentData = await fetchCurrentWeather(searchCity)
      const forecastData = await fetchForecast(searchCity)

      setWeather(currentData)
      setForecast(forecastData)
      setCity(searchCity)
    } catch (err) {
      setError(err.message || 'Failed to fetch weather')
      setWeather(null)
      setForecast(null)
    } finally {
      setLoading(false)
    }
  }

  const getWeatherByLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser')
      return
    }

    setLoading(true)
    setError('')

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords
          console.log('Latitude:', latitude, 'Longitude:', longitude)

          const currentData = await fetchWeatherByCoords(latitude, longitude)
          const forecastData = await fetchForecast(currentData.name)

          setWeather(currentData)
          setForecast(forecastData)
          setCity(currentData.name)
        } catch (err) {
          console.error('Location weather error:', err)
          setError(err.message || 'Failed to fetch weather for your location')
          setWeather(null)
          setForecast(null)
        } finally {
          setLoading(false)
        }
      },
      (geoError) => {
        console.error('Geolocation error:', geoError)

        switch (geoError.code) {
          case 1:
            setError('Location permission denied')
            break
          case 2:
            setError('Location unavailable')
            break
          case 3:
            setError('Location request timed out')
            break
          default:
            setError('Unable to retrieve your location')
        }

        setLoading(false)
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    )
  }

  return {
    city,
    setCity,
    weather,
    forecast,
    loading,
    error,
    getWeather,
    getWeatherByLocation,
  }
}