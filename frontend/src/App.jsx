import { useEffect, useState } from 'react';
import './App.css';
import Home from "./pages/Home.jsx";
import Location from './pages/Location.jsx';
import {Routes, Route} from "react-router-dom";


function App() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    function updateUser(user){
        setUser(user);
    }

    async function getUser() {
        const response = await fetch("http://localhost:8000/api/auth/me", {credentials: "include", method: "get"});
        const jsonResponse = await response.json();
        if(response.status === 200) {
            setUser(jsonResponse);
            setLoading(false);
        }
        else if (response.status === 401) {
            setUser(null);
            setLoading(false);
        }
    }

    useEffect( () => {
        getUser();
    }, []);

    return(
        <Routes>
            <Route path="/" element={<Home updateUser={updateUser} user={user}/>} />
            <Route path="/locations" element={<Location user={user} authLoading={loading}/>} />
        </Routes>
            
    )
}

export default App;
