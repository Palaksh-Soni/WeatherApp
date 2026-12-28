import { useEffect, useState } from "react";
import { Box, Typography, CircularProgress, Alert } from "@mui/material";
import LocationCard from "../components/LocationCard.jsx";
import { getWeatherData } from "../services/weatherApi.js";

export default function Locations({ user, authLoading }) {
    const [locations, setLocations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [removingId, setRemovingId] = useState(null);
    const [removeError, setRemoveError] = useState("");

    useEffect(() => {
        if (authLoading) return;

        if (!user) {
            setLoading(false);
            return;
        }

        let cancelled = false;

        async function getLocations() {
            try {
                setLoading(true);
                setError("");

                const response = await fetch(
                    "http://localhost:8000/api/locations",
                    {
                        method: "GET",
                        credentials: "include"
                    }
                );

                if (!response.ok) {
                    throw new Error("Could not fetch saved locations");
                }

                const jsonResponse = await response.json();
                const savedLocations = jsonResponse.location || [];

                const locationData = await Promise.all(
                    savedLocations.map(async (location) => {
                        try {
                            const weather = await getWeatherData(
                                location.latitude,
                                location.longitude
                            );

                            return {
                                ...location,
                                weatherData: {
                                    ...weather,
                                    city: location.city,
                                    country: location.country
                                }
                            };
                        } catch (err) {
                            return {
                                ...location,
                                weatherData: null
                            };
                        }
                    })
                );

                if (!cancelled) {
                    setLocations(locationData);
                }

            } catch (err) {
                if (!cancelled) {
                    setError(err.message);
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        getLocations();

        return () => {
            cancelled = true;
        };

    }, [user, authLoading]);

   async function removeLocation(id) {
    setRemovingId(id);
    setRemoveError("");

    try {
        const response = await fetch(
            `http://localhost:8000/api/locations/${id}`,
            {
                method: "DELETE",
                credentials: "include"
            }
        );

        if (!response.ok) {
            const data = await response.json();
            setRemoveError(data.message || "Failed to remove location");
            return;
        }

        setLocations((prevLocations) =>
            prevLocations.filter((loc) => loc._id !== id)
        );

    } catch (err) {
        setRemoveError("Unable to connect to the server");
    } finally {
        setRemovingId(null);
    }
}

    return (
        <Box sx={{ maxWidth: "1100px", mx: "auto", p: 3 }}>
        {removeError && (
            <Alert severity="error" sx={{ mb: 2 }}>
                {removeError}
            </Alert>
        )}
            <Typography variant="h4" sx={{ mb: 3, fontWeight: 700 }}>
                My Locations
            </Typography>

            {loading ? (
                <Box sx={{ display: "flex", justifyContent: "center", p: 5 }}>
                    <CircularProgress />
                </Box>
            ) : error ? (
                <Alert severity="error">{error}</Alert>
            ) : !user ? (
                <Alert severity="info">Please log in to view your locations.</Alert>
            ) : locations.length === 0 ? (
                <Typography variant="h6">
                    No saved locations yet. Add a location from the home page!
                </Typography>
            ) : (
                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fill, minmax(320px, 360px))",
                        gap: 2,
                        justifyContent: "start",
                        alignItems: "start"
                    }}
                >
                    {locations.map((location) => (
                        <Box key={location._id}>
                            {location.weatherData ? (
                                <LocationCard key={location._id} location={location} onRemove={removeLocation}/>
                            ) : (
                                <Alert severity="warning">
                                    Could not load weather for {location.city}.
                                </Alert>
                            )}
                        </Box>
                    ))}
                </Box>
            )}

        </Box>
    );
}
