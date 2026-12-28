import { Button } from "@mui/material";

export default function AddBtn({weatherData}) {

    async function addLocation() {
        const response = await fetch("http://localhost:8000/api/locations", {
            method: "post",
            credentials: "include",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(weatherData)
        });
        const jsonResponse = await response.json();
        if(response.status === 201) {
            console.log("location added");
            console.log(jsonResponse);
            alert("location saved");
        }
    }

    return(
        <Button variant="contained" onClick={addLocation} sx={{width:"fit-content", minWidth:"auto", px: 3}}>Add To My Locations</Button>
    );
}                                                       
