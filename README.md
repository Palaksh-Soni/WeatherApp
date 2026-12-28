# WeatherApp 🌤️

A full-stack weather application built with **React, Node.js, Express, and MongoDB**. Users can search for cities, view current weather conditions, create accounts, and save their favourite locations for quick access.

## Features

### Weather Search
- Search for cities worldwide.
- Get geographical coordinates using the Open-Meteo Geocoding API.
- Fetch current weather information using the Open-Meteo Forecast API.
- View temperature, feels-like temperature, humidity, wind speed, wind direction, rain, and snowfall.
- Display weather conditions with corresponding icons.

### User Authentication
- User registration and login.
- Password hashing using Argon2.
- Session-based authentication using cookies.
- Persistent login across page refreshes.
- Logout functionality.
- Duplicate email validation.

### Saved Locations
- Save locations to your personal account.
- View all saved locations.
- Fetch current weather for saved locations.
- Delete saved locations.
- Prevent users from deleting locations belonging to other accounts.

### User Experience
- Responsive interface.
- Material UI components.
- Loading indicators and error messages.
- Separate Login and Sign Up modals.
- Empty-state handling for users without saved locations.

## Tech Stack

**Frontend**
- React
- JavaScript
- Material UI
- React Router DOM
- CSS
- Fetch API

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- Argon2
- Express Session

**External API**
- [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api)
- [Open-Meteo Weather Forecast API](https://open-meteo.com/en/docs)

## Project Structure

```text
WeatherApp/
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── README.md
└── .gitignore
```

*Folder structure is illustrative; adjust it to match the actual repository.*

## Getting Started

### Prerequisites

- Node.js and npm
- MongoDB instance (local or MongoDB Atlas)
- Git

### 1. Clone the repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd WeatherApp
```

### 2. Set up the backend

```bash
cd backend
npm install
```

Create a `.env` file containing the MongoDB connection string, session secret, and any other environment variables required by your backend configuration.

Start the backend using the script defined in `backend/package.json`.

The backend runs on:

```text
http://localhost:8000
```

### 3. Set up the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

The Vite development server will provide the frontend URL, normally:

```text
http://localhost:5173
```

### 4. Start using the application

1. Open the frontend in your browser.
2. Search for a city.
3. View its current weather.
4. Create an account or log in.
5. Save locations to your account.
6. Open Your Locations to view saved locations.
7. Remove locations you no longer need.

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate an existing user |
| GET | `/api/auth/me` | Retrieve the current user |
| POST | `/api/auth/logout` | End the current session |

### Saved Locations

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/locations` | Save a location |
| GET | `/api/locations` | Retrieve the user's saved locations |
| DELETE | `/api/locations/:id` | Delete a saved location |

Saved-location endpoints require an authenticated session.

## Security

- Passwords are hashed using Argon2 rather than stored as plain text.
- Authentication is maintained through server-side sessions.
- Session cookies are included in frontend requests.
- Saved locations are associated with their respective users.
- Location deletion checks ownership before removing records.

## Future Improvements

- Weather forecasts for upcoming days.
- Weather alerts and notifications.
- Additional weather visualizations.

## Acknowledgements

Weather information and geographical data are provided by [Open-Meteo](https://open-meteo.com/).

---

**Built as a full-stack development project to explore frontend development, REST API design, database integration, authentication, and third-party API integration.**