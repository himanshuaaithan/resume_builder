import mongoose from "mongoose";

export async function connectToDb() {
    try {
        console.log(process.env.MONGO_URI!)
        await mongoose.connect(process.env.MONGO_URI!)

    } catch (error) {
        console.log("MongoDB connection failed:", error);
        throw error;
    }
}