import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import { Button } from '@mui/material';
import { useState } from 'react';
import CircularProgress from '@mui/material/CircularProgress';
import Alert from '@mui/material/Alert';

export default function SignUp({closeSignUp, updateUser}) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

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
        setError("");
        setLoading(true);
        try{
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

        if (!response.ok) {
            setError(data.message || "Registration failed");
            return;
        }

        console.log("sign up complete");
        const response1 = await fetch("http://localhost:8000/api/auth/me", {method:"get", credentials: "include"});
        if (!response1.ok) {
            setError("Account created, but automatic login failed. Please log in.");
            return;
        }
        const userData = await response1.json();
        updateUser(userData);
        closeSignUp();
    } catch(err) {
        setError("Unable to connect to the server. Please try again.");
    } finally{
        setLoading(false);
    }
}

    return (
        <Box
            component="form"
            className="auth-form"
            onSubmit={signUp}
            noValidate
            autoComplete="off"
        >
         <TextField  label="name" variant="outlined" type='text' value={name} onChange={updateUsername}/>
         <TextField  label="email" variant="outlined" type='email' value={email} onChange={updateEmail}/>
         <TextField  label="password" variant="outlined" type='password' value={password} onChange={updatePassword}/>
         {error && <Alert severity="error">{error}</Alert>}
         <Button variant="contained" type="submit" disabled={loading}>
            {loading ? (
                <CircularProgress size={20} color="inherit" />
            ) : "Sign Up"}
        </Button>
    </Box>
    )
}