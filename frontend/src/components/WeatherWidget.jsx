import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import { weatherCondition, getWeatherIcon } from '../services/weatherApi';

function WeatherDetail({ label, value }) {
    return (
        <Box sx={{
            p: 2,
            borderRadius: 2.5,
            backgroundColor: "#f1f6fc",
            minHeight: 85
        }}>
            <Typography variant="body2" color="text.secondary">
                {label}
            </Typography>

            <Typography variant="h6" fontWeight={700} color="#193b60">
                {value}
            </Typography>
        </Box>
        );
};

export default function WeatherWidget({ weatherData }) {
    return (
        weatherData &&
        <Card sx={{
            width: "100%",
            maxWidth: 680,
            borderRadius: 4,
            boxShadow: "0 12px 35px rgba(30, 64, 100, 0.12)"
        }}>
            <CardContent sx={{ p: { xs: 2, sm: 3 }, "&:last-child": { pb: 3 } }}>
                <Box sx={{ mb: 3 }}>
                    <Typography variant="h5" fontWeight={700}>
                        {weatherData.city}, {weatherData.country}
                    </Typography>

                    <Typography variant="body2" color="text.secondary">
                        Local time: {weatherData.time.replace("T", " ")}
                    </Typography>
                </Box>
                <Box
                    className="main-info"
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        flexWrap: "wrap",
                        gap: 2,
                        p: 3,
                        mb: 3,
                        borderRadius: 3,
                        color: "white",
                        background: "linear-gradient(135deg, #174ea6, #38a3d1)"
                    }}
                >
                    <Box>
                        <Typography variant="overline">
                            CURRENT WEATHER
                        </Typography>
                        <Typography variant="h2" fontWeight={700}>
                            {weatherData.temperature_2m}°C
                        </Typography>
                        <Typography component="span" sx={{ fontSize: "3rem" }}>
                            {getWeatherIcon(weatherData.weather_code, weatherData.is_day)}  
                        </Typography>
                    </Box>

                    <Typography variant="h5" fontWeight={600}>
                        {weatherCondition(weatherData.weather_code)}
                    </Typography>
                </Box>

                <Grid container spacing={2}>

                    <Grid size={{ xs: 6, sm: 6 }}>
                        <WeatherDetail label="Feels Like" value={`${weatherData.apparent_temperature}°C`} />
                    </Grid>

                    <Grid size={{ xs: 6, sm: 6 }}>
                        <WeatherDetail label="Humidity" value={`${weatherData.relative_humidity_2m}%`} />
                    </Grid>

                    <Grid size={{ xs: 6, sm: 6 }}>
                        <WeatherDetail label="Wind Speed" value={`${weatherData.wind_speed_10m} km/h`} />
                    </Grid>

                    <Grid size={{ xs: 6, sm: 6 }}>
                        <WeatherDetail label="Wind Direction" value={`${weatherData.wind_direction_10m}°`} />
                    </Grid>

                    <Grid size={{ xs: 6, sm: 6 }}>
                        <WeatherDetail label="Rain" value={`${weatherData.rain} mm`} />
                    </Grid>

                    <Grid size={{ xs: 6, sm: 6 }}>
                        <WeatherDetail label="Snowfall" value={`${weatherData.snowfall} cm`} />
                    </Grid>

                    <Grid size={{ xs: 6, sm: 6 }}>
                        <WeatherDetail label="Day / Night" value={weatherData.is_day === 1 ? "Day" : "Night"} />
                    </Grid>
                </Grid>
            </CardContent>
        </Card>
    );
}