import React from 'react'
import { FaSearch } from "react-icons/fa";

function Searchbar({ city, setCity, getWeather }) {
  return (
    <div className='search-container'>
      <input
        type="text"
        placeholder='Search for a city...'
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className='search-input'
      />

      <button type="button" className='search-btn' onClick={getWeather}>
        <FaSearch /> Search
      </button>
    </div>
  )
}

export default Searchbar