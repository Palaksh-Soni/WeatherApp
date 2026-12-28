import { useState } from "react";
import { Button, Alert, CircularProgress } from "@mui/material";

export default function AddBtn({ weatherData }) {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    async function addLocation() {
        setLoading(true);
        setError("");
        setSuccess("");

        try {
            const response = await fetch("http://localhost:8000/api/locations", {
                method: "POST",
                credentials: "include",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(weatherData)
            });

            const data = await response.json();

            if (!response.ok) {
                setError(data.message || "Could not save location");
                return;
            }

            setSuccess("Location saved successfully!");

        } catch (err) {
            setError("Unable to connect to the server. Please try again.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <>
            <Button
                variant="contained"
                onClick={addLocation}
                disabled={loading || !weatherData}
                sx={{ width: "fit-content", minWidth: "auto", px: 3 }}
            >
                {loading ? (
                    <>
                        <CircularProgress size={20} color="inherit" sx={{ mr: 1 }} />
                        Saving...
                    </>
                ) : "Add To My Locations"}
            </Button>

            {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}

            {success && <Alert severity="success" sx={{ mt: 2 }}>{success}</Alert>}
        </>
    );
}
