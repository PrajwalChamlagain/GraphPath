import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

// Test route
app.get("/", (req, res) => {
    res.send("Welcome to GraphPath API!");
});

// Health check
app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "GraphPath backend is running!"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`GraphPath server running on port ${PORT}`);
});