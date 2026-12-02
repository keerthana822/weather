
import React, { useState } from 'react'
import { WiDaySunny } from "react-icons/wi";
import { WiDayCloudy } from "react-icons/wi";
import { WiCloudy } from "react-icons/wi";
import { WiRain } from "react-icons/wi";
import { WiThunderstorm } from "react-icons/wi";
import { WiSnow } from "react-icons/wi";
import { WiFog } from "react-icons/wi";
import { WiStrongWind } from "react-icons/wi";
function WeatherGuide() {

    const [selectedWeather, setSelectedWeather] = useState(null)

    const weatherTypes = [
        {
            title: 'Clear Sky',
            icon: <WiDaySunny />,
            description: 'Bright sunshine and clear skies.',
            details: 'Clear sky conditions occur when there are very few or no clouds in the atmosphere.',
            temperature: 'Can occur in both warm and cold temperatures.',
            effects: 'Good visibility and plenty of sunlight.',
            precautions: 'Wear sunglasses, use sunscreen and stay hydrated.'
        },
        {
            title: 'Few Clouds',
            icon: <WiDayCloudy />,
            description: 'A few clouds with some sunshine.',
            details: 'Some clouds are visible, but most of the sky remains clear.',
            temperature: 'Temperature depends on the season and location.',
            effects: 'Sunlight and cloud cover alternate.',
            precautions: 'Carry sunglasses and stay prepared for changing weather.'
        },
        {
            title: 'Cloudy',
            icon: <WiCloudy />,
            description: 'The sky is covered with clouds.',
            details: 'Clouds block some or most direct sunlight.',
            temperature: 'Often cooler than under direct sunshine.',
            effects: 'Reduced sunlight and sometimes a chance of rain.',
            precautions: 'Check the forecast before outdoor activities.'
        },
        {
            title: 'Rain',
            icon: <WiRain />,
            description: 'Water droplets fall from clouds.',
            details: 'Rain occurs when water droplets in clouds become heavy enough to fall.',
            temperature: 'Can occur in warm or cool conditions.',
            effects: 'Wet roads and reduced visibility.',
            precautions: 'Carry an umbrella and drive carefully.'
        },
        {
            title: 'Thunderstorm',
            icon: <WiThunderstorm />,
            description: 'Thunder, lightning and heavy rain.',
            details: 'Thunderstorms develop from unstable atmospheric conditions.',
            temperature: 'Can occur in warm and humid conditions.',
            effects: 'Lightning, strong winds and heavy rainfall.',
            precautions: 'Stay indoors and avoid open areas.'
        },
        {
            title: 'Snow',
            icon: <WiSnow />,
            description: 'Ice crystals fall from clouds.',
            details: 'Snow forms when water vapour freezes into ice crystals.',
            temperature: 'Usually occurs when the atmosphere is cold enough.',
            effects: 'Snow-covered roads and slippery surfaces.',
            precautions: 'Wear warm clothes and travel carefully.'
        },
        {
            title: 'Mist / Fog',
            icon: <WiFog />,
            description: 'Tiny water droplets reduce visibility.',
            details: 'Fog forms when water vapour condenses near the ground.',
            temperature: 'Common during cool and humid conditions.',
            effects: 'Reduced visibility on roads.',
            precautions: 'Drive slowly and use appropriate fog lights.'
        },
        {
            title: 'Windy',
            icon: <WiStrongWind />,
            description: 'Noticeable or strong moving air.',
            details: 'Wind is caused by differences in atmospheric pressure.',
            temperature: 'Can occur at any temperature.',
            effects: 'May affect outdoor activities.',
            precautions: 'Secure loose objects during strong winds.'
        }
    ]

    return (
        <div>


            <div className="container weather-guide">

                <div className="text-center mb-4">
                    <h2>Weather Guide</h2>
                    <p>Explore different weather conditions and learn how they affect daily life.</p>
                </div>

                <div className="row g-4">

                    {weatherTypes.map((item, index) => (

                        <div className="col-6 col-md-3" key={index}>

                            <div
                                className="guide-card"
                                onClick={() => setSelectedWeather(item)}
                            >
                                <div className="weather-icon">
                                    {item.icon}
                                </div>

                                <h5>{item.title}</h5>

                                <p>{item.description}</p>

                                <span>Learn More →</span>

                            </div>

                        </div>

                    ))}

                </div>

            </div>


            {selectedWeather && (

                <div className="weather-modal-overlay">

                    <div className="weather-modal">

                        <button
                            className="modal-close"
                            onClick={() => setSelectedWeather(null)}
                        >
                            ×
                        </button>

                        <div className="text-center">

                            <div className="weather-icon">
                                {selectedWeather.icon}
                            </div>

                            <h3>{selectedWeather.title}</h3>

                            <p>{selectedWeather.description}</p>

                        </div>

                        <hr />

                        <h5>About This Weather</h5>
                        <p>{selectedWeather.details}</p>

                        <h5>Temperature Characteristics</h5>
                        <p>{selectedWeather.temperature}</p>

                        <h5>Effects on Daily Life</h5>
                        <p>{selectedWeather.effects}</p>

                        <h5>Recommended Precautions</h5>
                        <p>{selectedWeather.precautions}</p>

                        <button
                            className="modal-done"
                            onClick={() => setSelectedWeather(null)}
                        >
                            Got It
                        </button>

                    </div>

                </div>

            )}

        </div>
    )
}

export default WeatherGuide
