import WeatherWidget from "../components/WeatherWidget";
import SearchBar from "../components/SearchBar.jsx";
import { useState } from "react";
import {geoCodeCity, getWeatherData} from "../services/weatherApi.js";

export default function Home() {
    let [weatherData, setWeatherData] = useState(null);

    async function receiveAndProcessCity(city) {
        const {lat, long} = await geoCodeCity(city);
        const data = await getWeatherData(lat, long)
        setWeatherData(data);
        console.log(data); 
    }

    return(
        <>
            <h1>Weather App</h1>
            <SearchBar receiveAndProcessCity={receiveAndProcessCity}/>
            <WeatherWidget weatherData={weatherData}/>
        </>
    )
}