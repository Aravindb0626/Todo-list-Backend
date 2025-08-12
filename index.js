import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config(); // Load .env file variables

const app = express();

//Middleware
app.use(cors()); // Allow frontend requests
app.use(express.json()); // Parse json body

//Routes
// app.use("/api/tools", todoRoutes);

//MongoDB connection
const PORT = process.env.PORT || 5000;
const CONNECTION_URL = process.env.MONGODB_URI;

