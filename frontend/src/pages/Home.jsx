import WeatherWidget from "../components/WeatherWidget";
import SearchBar from "../components/SearchBar.jsx";
import { useState } from "react";
import {geoCodeCity, getWeatherData} from "../services/weatherApi.js";
import "./Home.css";
import WeatherLanding from "../components/WeatherLandings.jsx";
import AddBtn from "../components/AddBtn.jsx";

export default function Home() {
    let [weatherData, setWeatherData] = useState(null);

    async function receiveAndProcessCity(city) {
        const location = await geoCodeCity(city);
        const data = await getWeatherData(location.lat, location.long)
        setWeatherData({
            ...data,
            city: location.city,
            country: location.country
        });
        console.log(data); 
    }

    return(
        <main className="weather-page">
            <div className="weather-container">
                <header className="weather-header">
                    <p className="weather-eyebrow">WEATHER DASHBOARD</p>
                    <h1>Weather App</h1>
                    <p>Discover the weather, wherever you are.</p>
                </header>
            
                <section className="search-section">
                    <SearchBar receiveAndProcessCity={receiveAndProcessCity} />
                </section>
            
                <section className="weather-section">
                    {weatherData ? 
                    <>
                        <WeatherWidget weatherData={weatherData} />
                        <AddBtn weatherData={weatherData}/>
                    </>

                    : 
                    <WeatherLanding onCitySelect={receiveAndProcessCity} />}
                </section>
            </div>
        </main>
    );
}