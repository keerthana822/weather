
import React, { useState } from 'react'
import { WiHumidity, WiSunrise, WiSunset } from "react-icons/wi";
import { GiWindSlap } from "react-icons/gi";
import { MdOutlineVisibility, MdCloud } from "react-icons/md";
import { FaGaugeHigh, FaTemperatureHigh, FaTemperatureLow } from "react-icons/fa6";


function Weathercard({ weather }) {

    const formatTime = (timestamp) => {
        return new Date(timestamp * 1000).toLocaleTimeString('en-IN', {
            hour: '2-digit',
            minute: '2-digit'
        })
    }

    const [isCelsius, setIsCelsius] = useState(true)

    const convertTemp = (temp) => {
        return isCelsius
            ? Math.round(temp)
            : Math.round((temp * 9 / 5) + 32)
    }

    const details = [
        {
            icon: <WiHumidity />,
            title: 'Humidity',
            value: `${weather.main.humidity}%`
        },
        {
            icon: <GiWindSlap />,
            title: 'Wind Speed',
            value: `${weather.wind.speed} m/s`
        },
        {
            icon: <MdOutlineVisibility />,
            title: 'Visibility',
            value: `${weather.visibility / 1000} km`
        },
        {
            icon: <FaGaugeHigh />,
            title: 'Pressure',
            value: `${weather.main.pressure} hPa`
        },
        {
            icon: <FaTemperatureHigh />,
            title: 'Max Temperature',
            value: `${convertTemp(weather.main.temp_max)}°${isCelsius ? 'C' : 'F'}`
        },
        {
            icon: <FaTemperatureLow />,
            title: 'Min Temperature',
            value: `${convertTemp(weather.main.temp_min)}°${isCelsius ? 'C' : 'F'}`
        },
        {
            icon: <MdCloud />,
            title: 'Cloudiness',
            value: `${weather.clouds.all}%`
        },
        {
            icon: <GiWindSlap />,
            title: 'Wind Direction',
            value: `${weather.wind.deg}°`
        },
        {
            icon: <WiSunrise />,
            title: 'Sunrise',
            value: formatTime(weather.sys.sunrise)
        },
        {
            icon: <WiSunset />,
            title: 'Sunset',
            value: formatTime(weather.sys.sunset)
        }
    ]

    return (
        <div className="container weather-container">

            <div className="weather-card">

                <div className="weather-main">

                  

                    <h2>{weather.name}</h2>

                    <h1>{convertTemp(weather.main.temp)}°{isCelsius ? 'C' : 'F'}</h1>
                    <button
                        className="temp-toggle"
                        onClick={() => setIsCelsius(!isCelsius)}
                    >
                        Switch to {isCelsius ? '°F' : '°C'}
                    </button>

                    <h3>
                        {weather.weather[0].description}
                    </h3>

                    <p>Feels like {convertTemp(weather.main.feels_like)}°{isCelsius ? 'C' : 'F'}</p>

                </div>

                <div className="row g-3 justify-content-center">

                    {details.map((item, index) => (
                        <div className="col-6 col-md-3" key={index}>

                            <div className="weather-info">

                                <h5>
                                    {item.icon} {item.title}
                                </h5>

                                <p>{item.value}</p>

                            </div>

                        </div>
                    ))}

                </div>

            </div>

        </div>
    )
}

export default Weathercard
