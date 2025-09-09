import mongoose from "mongoose";
import { MONGO_URI } from "../config/env.js";

if (!MONGO_URI) {
    throw new Error ('Please define the mongodb URI in .env')
}

export const connectToDatabase = async () =>{

    try {
        await mongoose.connect(MONGO_URI)
        console.log("Connected to database successfully")
        
    } catch (error) {
        console.error("Error connecting to database",error)
        
    }
}

export default connectToDatabase