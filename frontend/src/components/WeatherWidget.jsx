import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import { weatherCondition } from '../services/weatherApi';


export default function WeatherWidget({weatherData}) {
  return (
    weatherData?
    <Card sx={{ maxWidth: 345 }} className='WeatherWidget'>
        <CardContent>
            <Box sx={{display: "flex", alignItems: "center", gap: 2}} className="main-info">
                <Typography gutterBottom variant="h5" component="span">
                    {weatherData.temperature_2m}°C
                </Typography>
                <Typography gutterBottom variant="h5" component="span">
                    {weatherCondition(weatherData.weather_code)}
                </Typography>
            </Box>  

            <Box className="weather-details">
                <Grid container spacing={2}>
                    <Grid size={6}>
                        <Typography>Feels Like</Typography>
                          <Typography>{weatherData.apparent_temperature}°C</Typography>
                    </Grid>

                    <Grid size={6}>
                        <Typography>Humidity</Typography>
                        <Typography>{weatherData.relative_humidity_2m}%</Typography>
                    </Grid>

                    <Grid size={6}>
                        <Typography>Wind Speed</Typography>
                        <Typography>{weatherData.wind_speed_10m} km/h</Typography>
                    </Grid>

                    <Grid size={6}>
                        <Typography>Wind Direction</Typography>
                        <Typography>{weatherData.wind_direction_10m}°</Typography>
                    </Grid>

                    <Grid size={6}>
                        <Typography>Rain</Typography>
                        <Typography>{weatherData.rain} mm</Typography>
                    </Grid>

                    <Grid size={6}>
                        <Typography>Snowfall</Typography>
                        <Typography>{weatherData.snowfall} cm</Typography>
                    </Grid>

                    <Grid size={6}>
                        <Typography>Day/Night</Typography>
                        <Typography>{weatherData.is_day === 1 ? "Day" : "Night"}</Typography>
                    </Grid>
                </Grid>
            </Box>
        </CardContent>
    </Card>
    :
    null
  );
}
