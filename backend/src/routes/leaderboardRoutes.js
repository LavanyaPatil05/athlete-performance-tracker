const express = require("express");
const router = express.Router();
const Score = require("../models/Score");

// GET leaderboard
router.get("/", async (req, res) => {
  try {
    const scores = await Score.find().populate("athleteId");

    const leaderboardMap = {};

    scores.forEach((score) => {
      const athleteName = score.athleteId.name;

      if (!leaderboardMap[athleteName]) {
        leaderboardMap[athleteName] = 0;
      }

      leaderboardMap[athleteName] += score.points;
    });

    const leaderboard = Object.keys(leaderboardMap)
      .map((name) => ({
        name,
        totalPoints: leaderboardMap[name]
      }))
      .sort((a, b) => b.totalPoints - a.totalPoints);

    res.json(leaderboard);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
