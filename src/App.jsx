
import './App.css'

import { useState } from 'react'
import Header from './components/Header'
import Searchbar from './components/Searchbar'
import Home from './pages/Home'
import Weathercard from './components/Weathercard'

function App() {
 const [city, setCity] = useState('')
const [weather, setWeather] = useState(null)
  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY

const getWeather = async () => {

  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
  )

  const data = await response.json()

  console.log(data)

  setWeather(data)
}
  return (
    <>
    <Header/>
   <Home
  city={city}
  setCity={setCity}
  getWeather={getWeather}
  weather={weather}
/>
   
   
    </>
  )
}

export default App
