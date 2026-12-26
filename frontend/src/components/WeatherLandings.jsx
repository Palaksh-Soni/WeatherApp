import { use, useState } from "react";
import { Box, Card, CardContent, Typography, Button } from "@mui/material";

const facts = [
    "Clouds can contain millions of tonnes of water.",
    "Lightning is hotter than the surface of the Sun.",
    "Fog is essentially a cloud near the ground.",
    "Snowflakes can have incredibly complex shapes.",
    "The Sun's light takes about 8 minutes to reach Earth."
];

const tips = [
    "Wear layers when temperatures fluctuate throughout the day.",
    "Check the UV index before spending extended time outdoors.",
    "Stay hydrated during hot and humid weather.",
    "Carry an umbrella when rain is expected."
];

const popularCities = ["London", "Tokyo", "New York", "Paris", "Jaipur", "Manchester"];

export default function WeatherLanding() {
    let [fact] = useState( () => facts[Math.floor(Math.random() * facts.length)]);
    let [tip] = useState( () => tips[Math.floor(Math.random() * tips.length)]);

    return(
        <Box sx={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
            gap: 2,
            mt: 4
        }}>
            <Card sx={{ borderRadius: 3 }}>
                <CardContent>
                    <Typography variant="overline" color="primary">
                        DID YOU KNOW?
                    </Typography>
                    <Typography variant="h6" fontWeight={700}>
                        Weather Fact
                    </Typography>
                    <Typography color="text.secondary" sx={{ mt: 1 }}>
                        {fact}
                    </Typography>
                </CardContent>
            </Card>
            
            <Card sx={{ borderRadius: 3 }}>
                <CardContent>
                    <Typography variant="overline" color="primary">
                        EXPLORE
                    </Typography>
                    <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                        Popular Cities
                    </Typography>
                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                        {popularCities.map((city) => (
                            <Button
                                key={city}
                                variant="outlined"
                                size="small"
                                onClick={() => onCitySelect(city)}
                            >
                                {city}
                            </Button>
                        ))}
                    </Box>
                </CardContent>
            </Card>

            <Card sx={{
                borderRadius: 3,
                gridColumn: { md: "1 / -1" }
            }}>
                <CardContent>
                    <Typography variant="overline" color="primary">
                        WEATHER TIP
                    </Typography>
                    <Typography variant="h6" fontWeight={700}>
                        Tip of the day
                    </Typography>
                    <Typography color="text.secondary" sx={{ mt: 1 }}>
                        {tip}
                    </Typography>
                </CardContent>
            </Card>

        </Box>
    );
}