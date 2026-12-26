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


    return (
    <>
        <Box
            component="form"
            sx={{ '& > :not(style)': { m: 1 } }}
            noValidate
            autoComplete="off"
        >
        <TextField id="outlined-basic" label="Search location" variant="outlined" size="small" value={city} onChange={(event) =>updateInfo(event)}/>
        <Button variant="contained"  sx={{width:"50px",minWidth:"50px",height:"40px" }} onClick={() => {receiveAndProcessCity(city)}}><SearchIcon /></Button>
        </Box>
    </>
  );
}
