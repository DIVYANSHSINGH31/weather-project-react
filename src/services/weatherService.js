// const API_KEY = import.meta.env.VITE_API_KEY;
// const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// export async function getWeatherByCity(city) {
//   const res = await fetch(
//     `${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric`
//   );

//   if (!res.ok) {
//     throw new Error('City not found');
//   }

//   return res.json();
// }


// 2nd workinng version


// const API_KEY = import.meta.env.VITE_WEATHER_API_KEY
// const BASE_URL = 'https://api.openweathermap.org/data/2.5'

// export async function fetchCurrentWeather(city) {
//   const res = await fetch(
//     `${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric`
//   )

//   const data = await res.json()

//   if (!res.ok) {
//     throw new Error(data.message || 'Failed to fetch current weather')
//   }

//   return data
// }

// export async function fetchWeatherByCoords(lat, lon) {
//   const res = await fetch(
//     `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
//   )

//   const data = await res.json()

//   if (!res.ok) {
//     throw new Error(data.message || 'Failed to fetch location weather')
//   }

//   return data
// }

// export async function fetchForecast(city) {
//   const res = await fetch(
//     `${BASE_URL}/forecast?q=${city}&appid=${API_KEY}&units=metric`
//   )

//   const data = await res.json()

//   if (!res.ok) {
//     throw new Error(data.message || 'Failed to fetch forecast')
//   }

//   return data
// }

//3rd version 

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY
const BASE_URL = 'https://api.openweathermap.org/data/2.5'

export async function fetchCurrentWeather(city) {
  const res = await fetch(
    `${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric`
  )

  const data = await res.json()

  if (!res.ok) {
    throw new Error(data.message || 'Failed to fetch current weather')
  }

  return data
}

export async function fetchWeatherByCoords(lat, lon) {
  const res = await fetch(
    `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
  )

  const data = await res.json()

  if (!res.ok) {
    throw new Error(data.message || 'Failed to fetch location weather')
  }

  return data
}

export async function fetchForecast(city) {
  const res = await fetch(
    `${BASE_URL}/forecast?q=${city}&appid=${API_KEY}&units=metric`
  )

  const data = await res.json()

  if (!res.ok) {
    throw new Error(data.message || 'Failed to fetch forecast')
  }

  return data
}