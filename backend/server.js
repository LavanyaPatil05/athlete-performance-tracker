const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB connected successfully"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Routes
const athleteRoutes = require("./src/routes/athleteRoutes");
const scoreRoutes = require("./src/routes/scoreRoutes");
const leaderboardRoutes = require("./src/routes/leaderboardRoutes");
app.use("/api/athletes", athleteRoutes);
app.use("/api/scores", scoreRoutes);
app.use("/api/leaderboard", leaderboardRoutes);


// Test route
app.get("/", (req, res) => {
  res.send("Backend + MongoDB connected!");
});

// Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
