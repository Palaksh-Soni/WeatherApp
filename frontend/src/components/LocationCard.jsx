import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import { weatherCondition, getWeatherIcon } from '../services/weatherApi';
import { Button } from '@mui/material';
import { useState } from 'react';

export default function LocationCard({ location, onRemove, removing }) {
    const weather = location.weatherData;
    const [removingId, setRemovingId] = useState(null);
    const [removeError, setRemoveError] = useState("");

    return (
        <Card sx={{ width: "100%", maxWidth: 380, borderRadius: 3 }}>
            <CardContent>
                <Typography variant="h6" fontWeight={700}>
                    {location.city}, {location.country}
                </Typography>

                {weather && (
                    <>
                        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", my: 2 }}>
                            <Box>
                                <Typography variant="h3" fontWeight={700}>
                                    {weather.temperature_2m}°C
                                </Typography>
                                <Typography color="text.secondary">
                                    {weatherCondition(weather.weather_code)}
                                </Typography>
                            </Box>

                            <Typography sx={{ fontSize: "3rem" }}>
                                {getWeatherIcon(weather.weather_code, weather.is_day)}
                            </Typography>
                        </Box>

                        <Typography variant="body2">
                            Feels like: {weather.apparent_temperature}°C
                        </Typography>

                        <Typography variant="body2">
                            Humidity: {weather.relative_humidity_2m}%
                        </Typography>

                        <Typography variant="body2">
                            Wind: {weather.wind_speed_10m} km/h
                        </Typography>

                        <Typography variant="body2">
                            Rain: {weather.rain} mm
                        </Typography>
                    </>
                )}
                <Button
                    variant="contained"
                    color="error"
                    onClick={() => onRemove(location._id)}
                >
                    Remove
                </Button>
            </CardContent>
        </Card>
    );
}
