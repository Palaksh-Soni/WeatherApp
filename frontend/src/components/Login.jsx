import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import { Button } from '@mui/material';
import { useState } from 'react';
import Alert from '@mui/material/Alert';
import CircularProgress from '@mui/material/CircularProgress';

export default function Login({updateUser, closeLogIn}) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    function updateEmail(event) {
        setEmail(event.target.value);
    }
    function updatePassword(event) {
        setPassword(event.target.value);
    }

    async function logIn(event) {
        event.preventDefault(); // prevent reloading of the page
        setError("");
        setLoading(true);
        const url = "http://localhost:8000/api/auth/login";
        try{
        const response = await fetch(url, {
            method: "post", 
            credentials: "include", 
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (!response.ok) {
            setError(data.message || "Login failed");
            return;
        }

        const response1 = await fetch("http://localhost:8000/api/auth/me", {method:"get", credentials: "include"});

        if (!response1.ok) {
            setError("Could not retrieve user information");
            return;
        }

        const userData = await response1.json();
        updateUser(userData);
        closeLogIn();
        } catch (err) {
        setError("Unable to connect to the server");
    } finally {
        setLoading("false");
        }
    }
  return (
    <Box
        component="form"
        className="auth-form"
        onSubmit={logIn}
        noValidate
        autoComplete="off"
    >
         <TextField  label="email" variant="outlined" type='email' value={email} onChange={updateEmail} required="true"/>
         <TextField  label="password" variant="outlined" type='password' value={password} onChange={updatePassword} required="true"/>
         {error && <Alert severity="error">{error}</Alert>}
         <Button variant="contained" type="submit" disabled={loading}>
            {loading ? (
                <>
                    <CircularProgress size={20} color="inherit" sx={{ mr: 1 }} />
                    Logging in...
                </>
            ) : "Login"}
        </Button>
    </Box>
  );
}
