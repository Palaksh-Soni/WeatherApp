import mongoose from "mongoose";


export default async function connectDb() {
    const connection = await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected successfully");
}


  