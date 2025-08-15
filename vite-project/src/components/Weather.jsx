import React, { useEffect, useState } from 'react';
import './Weather.css';
import search_icon from '../assets/search.png';
import clear_icon from '../assets/clear.png';
import drizzle_icon from '../assets/drizzle.png';
import humidity_icon from '../assets/humidity.png';
import rain_icon from '../assets/rain.png';
import cloud_icon from '../assets/cloud.png';
import snow_icon from '../assets/snow.png';
import wind_icon from '../assets/wind.png';

const Weather = () => {
  const [city, setCity] = useState('');
  const [weatherCondition, setWeatherCondition] = useState('clear');
  const [temperature, setTemperature] = useState('');
  const [humidity, setHumidity] = useState('');
  const [windSpeed, setWindSpeed] = useState('');

  const iconMap = {
    clear: clear_icon,
    rain: rain_icon,
    drizzle: drizzle_icon,
    cloud: cloud_icon,
    snow: snow_icon,
  };

  const weatherIcon = iconMap[weatherCondition] || clear_icon;

  const search = async (searchCity) => {
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${searchCity}&appid=${import.meta.env.VITE_APP_ID}&units=metric`;
      const response = await fetch(url);
      const data = await response.json();
      console.log(data);

      if (data.cod === 200) {
        setTemperature(Math.round(data.main.temp) + '°c');
        setHumidity(data.main.humidity + '%');
        setWindSpeed(data.wind.speed + ' Km/h');
        setCity(data.name);

        if (data.weather[0].main.toLowerCase().includes('cloud')) {
          setWeatherCondition('cloud');
        } else if (data.weather[0].main.toLowerCase().includes('rain')) {
          setWeatherCondition('rain');
        } else if (data.weather[0].main.toLowerCase().includes('drizzle')) {
          setWeatherCondition('drizzle');
        } else if (data.weather[0].main.toLowerCase().includes('snow')) {
          setWeatherCondition('snow');
        } else {
          setWeatherCondition('clear');
        }
      } else {
        console.error('City not found or API error:', data.message);
      }
    } catch (error) {
      console.error('Error fetching weather data:', error);
    }
  };

  useEffect(() => {
    search("London");
  }, []);

  return (
    <div className='weather'>
      <div className="search-bar">
        <input
          type="text"
          placeholder='Enter city name'
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <img src={search_icon} alt="" onClick={() => search(city)} style={{ cursor: 'pointer' }} />
      </div>

      <img src={weatherIcon} alt="" className='weather-icon' />
      <p className='temperature'>{temperature}</p>
      <p className='location'>{city}</p>

      <div className="weather-data">
        <div className="col">
          <img src={humidity_icon} alt="" />
          <div>
            <p>{humidity}</p>
            <span>Humidity</span>
          </div>
        </div>
        <div className="col">
          <img src={wind_icon} alt="" />
          <div>
            <p>{windSpeed}</p>
            <span>Wind Speed</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Weather;
