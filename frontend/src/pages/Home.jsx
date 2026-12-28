import WeatherWidget from "../components/WeatherWidget";
import SearchBar from "../components/SearchBar.jsx";
import { useState } from "react";
import {geoCodeCity, getWeatherData} from "../services/weatherApi.js";
import WeatherLanding from "../components/WeatherLandings.jsx";
import AddBtn from "../components/AddBtn.jsx";
import { Button, Modal } from "@mui/material";
import Login from "../components/Login.jsx";
import SignUp from "../components/SignUp.jsx";
import { useNavigate } from "react-router-dom";
import "./Home.css";
import Alert from '@mui/material/Alert';
import CircularProgress from '@mui/material/CircularProgress';


export default function Home({updateUser, user}) {
    const navigate = useNavigate();
    const [weatherData, setWeatherData] = useState(null);
    const [login, setLogin] = useState(false);
    const [signUp, setSignUp] = useState(false);
    const [weatherLoading, setWeatherLoading] = useState(false);
    const [weatherError, setWeatherError] = useState("");

async function receiveAndProcessCity(city) {
    setWeatherLoading(true);
    setWeatherError("");

    try {
        const location = await geoCodeCity(city);

        if (!location) {
            throw new Error("City not found. Check the spelling.");
        }

        const data = await getWeatherData(location.lat, location.long);

        if (!data) {
            throw new Error("Weather information unavailable.");
        }

        setWeatherData({
            ...data,
            city: location.city,
            country: location.country,
            latitude: location.lat,
            longitude: location.long
        });

    } catch (err) {
        setWeatherError(err.message || "Something went wrong while fetching weather.");
    } finally {
        setWeatherLoading(false);
    }
}

    function updateLogin() {
        setLogin(true);
        setSignUp(false);
    }

    function updateSignUp() {
        setSignUp(true);
        setLogin(false);
    }
    
    async function logout() {
        const response = await fetch("http://localhost:8000/api/auth/logout", {method: "post", credentials: "include"});
        if(response.status === 200) {
            updateUser(null);
        }
    }

    function closeLogIn() {
        setLogin(false);
    }

    function closeSignUp() {
        setSignUp(false);
    }

    return(
        <main className="weather-page">
            {!user?
                <div className="buttons">
                    <Button variant="contained" onClick={updateLogin}>Login</Button>
                    <Button variant="contained" onClick={updateSignUp}>Sign Up</Button>
                </div>
                :
                <div className="buttons">
                    <Button variant="contained" onClick={logout}>Logout</Button>
                    <Button variant="contained" onClick={ () => {navigate("/locations")} }>Your locations</Button>
                </div>
                
            }
            
            {login? (
                <Modal open={login} onClose = {() => {setLogin(false)}}>
                    <div className="auth-modal">
                        <Login updateUser={updateUser} closeLogIn={closeLogIn}  />
                    </div>
                </Modal>
                ) :
            signUp? (
                <Modal open={signUp} onClose={() => setSignUp(false)}>
                    <div className="auth-modal">
                        <SignUp closeSignUp={closeSignUp} updateUser={updateUser}></SignUp>
                    </div>
                </Modal>    
                ) :
                null
            }

            <div className="weather-container">
                <header className="weather-header">
                    <p className="weather-eyebrow">WEATHER DASHBOARD</p>
                    <h1>Weather App</h1>
                    <p>Discover the weather, wherever you are.</p>
                </header>
            
                <section className="search-section">
                    <SearchBar receiveAndProcessCity={receiveAndProcessCity} />
                </section>
                {weatherError && (
                <Alert severity="error" sx={{ mt: 2 }}>
                    {weatherError}
                </Alert>
                )}

                {weatherLoading && <CircularProgress />}
            
                <section className="weather-section">
                    {weatherData ? 
                    <>
                        <WeatherWidget weatherData={weatherData} />
                        <AddBtn weatherData={weatherData}/>
                    </>

                    : 
                    <WeatherLanding onCitySelect={receiveAndProcessCity} />}
                </section>
            </div>
        </main>
    );
}
