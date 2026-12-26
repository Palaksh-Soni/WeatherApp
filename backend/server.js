import express from 'express';
import connectDb from './config/database.js';
import authRouter from './routes/authRoutes.js';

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



app.get("/", (req, res) => {
    res.send("Home page");
});

app.use(express.json());
app.use('/api/auth', authRouter);

startServer();