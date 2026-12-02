
import React from 'react'
import Searchbar from '../components/Searchbar'
import Weathercard from '../components/Weathercard'
import WeatherGuide from '../components/WeatherGuide'

function Home({ city, setCity, getWeather,weather  }) {
  return (
    <div className="home-section">

      <div className="home-content text-center">

        <h1>Track Weather Anywhere</h1>

        <p>
          Get real-time weather updates and forecasts
          for any location around the world.
        </p>

        <Searchbar
          city={city}
          setCity={setCity}
          getWeather={getWeather}
        />

 {weather && <Weathercard weather={weather} />}

 <WeatherGuide/>
      </div>

    </div>
  )
}

export default Home
