import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import { Button } from '@mui/material';
import { useState } from 'react';

export default function Login({updateUser, closeLogIn}) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    function updateEmail(event) {
        setEmail(event.target.value);
    }
    function updatePassword(event) {
        setPassword(event.target.value);
    }

    async function logIn(event) {
        event.preventDefault(); // prevent reloading of the page
        const url = "http://localhost:8000/api/auth/login";
        const response = await fetch(url, {
            method: "post", 
            credentials: "include", 
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({ email, password })
        });
        // const jsonResponse = await response.json();
        if(response.status === 200) {
            const response1 = await fetch("http://localhost:8000/api/auth/me", {method:"get", credentials: "include"});
            const userData = await response1.json();
            updateUser(userData);
            closeLogIn();
        }
    }

  return (
    <Box component="form" sx={{ p: 2, border: '1px dashed grey' }} onSubmit={logIn} noValidate autoComplete='off'>
         <TextField  label="email" variant="outlined" type='email' value={email} onChange={updateEmail}/>
         <TextField  label="password" variant="outlined" type='password' value={password} onChange={updatePassword}/>
         <Button variant="contained" onClick={logIn}>login</Button>
    </Box>
  );
}
