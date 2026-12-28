// geocoding
async function geoCodeCity(city) {
    const params = {
        name: city,
        count: 1,
        language: "en",
        format: "json"
    };

    const queryString = new URLSearchParams(params).toString();
    const URL = `https://geocoding-api.open-meteo.com/v1/search?${queryString}`;

    const response = await fetch(URL);
    const jsonResponse = await response.json();

    if (!response.ok) {
        throw new Error("Geocoding service unavailable.");
    }

    if (!jsonResponse.results || jsonResponse.results.length === 0) {
        throw new Error("City not found. Check the spelling.");
    }

    return {
        lat: jsonResponse.results[0].latitude,
        long: jsonResponse.results[0].longitude,
        city: jsonResponse.results[0].name,
        country: jsonResponse.results[0].country
    };
}


// fetch data
async function getWeatherData(lat, long) {
    const params = {
        latitude: lat,
        longitude: long,
        timezone: "auto",
        current: "apparent_temperature,temperature_2m,weather_code,is_day,relative_humidity_2m,wind_speed_10m,wind_direction_10m,rain,snowfall"
    };

    const queryString = new URLSearchParams(params).toString();
    const URL = `https://api.open-meteo.com/v1/forecast?${queryString}`;

    const response = await fetch(URL);
    const jsonResponse = await response.json();

    if (!response.ok) {
        throw new Error("Weather service unavailable.");
    }

    if (!jsonResponse.current) {
        throw new Error("Weather information unavailable.");
    }

    return {
        ...jsonResponse.current,
        timezone: jsonResponse.timezone
    };
}

export const weatherConditions = {
    0: "Clear sky",
    1: "Mainly clear",
    2: "Partly cloudy",
    3: "Overcast",

    45: "Fog",
    48: "Depositing rime fog",

    51: "Light drizzle",
    53: "Moderate drizzle",
    55: "Dense drizzle",
    56: "Light freezing drizzle",
    57: "Dense freezing drizzle",

    61: "Slight rain",
    63: "Moderate rain",
    65: "Heavy rain",
    66: "Light freezing rain",
    67: "Heavy freezing rain",

    71: "Slight snowfall",
    73: "Moderate snowfall",
    75: "Heavy snowfall",
    77: "Snow grains",

    80: "Slight rain showers",
    81: "Moderate rain showers",
    82: "Violent rain showers",

    85: "Slight snow showers",
    86: "Heavy snow showers",

    95: "Thunderstorm",
    96: "Thunderstorm with slight hail",
    97: "Heavy thunderstorm",
    99: "Thunderstorm with heavy hail"
};
// determine weather condition
function weatherCondition(code){
    return weatherConditions[code] ?? "Unknown condition";
}

export const weatherIcons = {
    0: { day: "☀️", night: "🌙" },
    1: { day: "🌤️", night: "🌙" },
    2: { day: "⛅", night: "☁️" },
    3: "☁️",

    45: "🌫️",
    48: "🌫️",

    51: "🌦️",
    53: "🌦️",
    55: "🌧️",
    56: "🌧️",
    57: "🌧️",

    61: "🌧️",
    63: "🌧️",
    65: "🌧️",
    66: "🌧️",
    67: "🌧️",

    71: "🌨️",
    73: "❄️",
    75: "❄️",
    77: "🌨️",

    80: "🌦️",
    81: "🌧️",
    82: "🌧️",

    85: "🌨️",
    86: "❄️",

    95: "⛈️",
    96: "⛈️",
    97: "⛈️",
    99: "⛈️"
};

function getWeatherIcon(code, isDay) {
    const icon = weatherIcons[code];
    if (typeof icon === "object") {
        if(isDay) {
            return icon.day;
        }
        else{
            return icon.night;
        }
    }
    return icon;
}



export {geoCodeCity, getWeatherData, weatherCondition, getWeatherIcon};