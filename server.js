// ======================================================
// Lumina AI - Main Server
// Developed by: Maria Tubbsum
// Version: 1.0.0
// ======================================================

// Import Required Packages
const express = require("express");
const cors = require("cors");
require("dotenv").config();
const chatRoutes = require("./routes/chatRoutes");
const imageRoutes = require("./routes/imageRoutes");


// Create Express App
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/chat", chatRoutes);
app.use("/api/image", imageRoutes);

// Default Route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        project: "Lumina AI",
        message: "🚀 Lumina AI Server is Running Successfully!"
    });
});

// Server Port
const PORT = process.env.PORT || 5000;

// Start Server
app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});
