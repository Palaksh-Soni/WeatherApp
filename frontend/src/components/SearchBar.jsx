import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import SearchIcon from '@mui/icons-material/Search';
import { useState } from 'react';

export default function SearchBar({receiveAndProcessCity}) {
    let [city, setCity] = useState("");

    function updateInfo(event) {
        setCity(event.target.value);
    }

    function handleSubmit(event) {
        event.preventDefault();
        if (!city.trim()) return;
        receiveAndProcessCity(city.trim());
    }

    return (
    <>
         <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                width: "100%",
                maxWidth: 500
            }}
        >
            <TextField
                label="Search location"
                variant="outlined"
                size="small"
                value={city}
                onChange={updateInfo}
                fullWidth
                sx={{
                    backgroundColor: "#fff",
                    borderRadius: 2,
                    "& .MuiOutlinedInput-root": {
                        borderRadius: 2,
                        height: 48
                    }
                }}
            />

            <Button
                type="submit"
                variant="contained"
                disabled={!city.trim()}
                sx={{
                    minWidth: 52,
                    width: 52,
                    height: 48,
                    borderRadius: 2,
                    boxShadow: "none"
                }}
            >
                <SearchIcon />
            </Button>
        </Box>
    </>
  );
}
