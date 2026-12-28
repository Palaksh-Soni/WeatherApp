import 'dotenv/config';
import express from 'express';
import connectDb from './config/database.js';
import authRouter from './routes/authRoutes.js';
import locationRouter from './routes/locationRoutes.js';
import MongoStore from "connect-mongo";
import session from 'express-session';
import cors from 'cors';

const app = express();

async function startServer() {
    try {
        await connectDb();

        app.listen(8000, () => {
            console.log("Server running on port 8000");
        });

    } catch (err) {
        console.error("Server startup failed:", err.message);
        process.exit(1);
    }
}


// Adds headers: Access-Control-Allow-Origin: *
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use(express.json());

// configure sessions
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        maxAge: 7 * 24 * 60 * 60 * 1000,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production"
    },
    store: MongoStore.create({
        mongoUrl: process.env.MONGODB_URI,
    })
}));


app.get("/", (req, res) => {
    res.json({message: "Home page"});
});


app.use('/api/auth', authRouter);
app.use('/api/locations', locationRouter);

startServer();