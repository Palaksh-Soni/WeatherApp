import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import { Button } from '@mui/material';
import { useState } from 'react';

export default function SignUp({closeSignUp, updateUser}) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");

    function updateUsername(event) {
        setName(event.target.value);
    }

    function updateEmail(event) {
        setEmail(event.target.value);
    }
    function updatePassword(event) {
        setPassword(event.target.value);
    }

    async function signUp(event) {
        event.preventDefault();
        const response = await fetch("http://localhost:8000/api/auth/register", {
            method: "post",
            credentials: "include",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({
                    name,
                    email,
                    password
            })
        });
        const jsonResponse = await response.json();
        console.log(jsonResponse);

        if(response.status === 201) {
            console.log("sign up complete");
            const response1 = await fetch("http://localhost:8000/api/auth/me", {method:"get", credentials: "include"});
            const userData = await response1.json();
            updateUser(userData);
            closeSignUp();
        }
    }

    return (
    <Box component="form" sx={{ p: 2, border: '1px dashed grey' }} onSubmit={signUp} noValidate autoComplete='off'>
         <TextField  label="name" variant="outlined" type='text' value={name} onChange={updateUsername}/>
         <TextField  label="email" variant="outlined" type='email' value={email} onChange={updateEmail}/>
         <TextField  label="password" variant="outlined" type='password' value={password} onChange={updatePassword}/>
         <Button variant="contained" type='submit'>Sign Up</Button>
    </Box>
    )
}