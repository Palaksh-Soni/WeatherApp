import mongoose from "mongoose";


export default async function connectDb() {
    const connection = await mongoose.connect('mongodb://127.0.0.1:27017/weather');
    console.log("MongoDB connected successfully");
}


  