import express from "express";
import { PORT } from "./config/env.js";
import connectToDatabase from "./database/mongodb.js";


const app = express()

app.listen(PORT || 6000, async()=>{
    console.log(`Server running on port ${PORT}`)
    await connectToDatabase()
})