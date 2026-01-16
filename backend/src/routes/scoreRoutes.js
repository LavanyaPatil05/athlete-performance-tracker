const express = require("express");
const router = express.Router();
const Score = require("../models/Score");

// ADD score
router.post("/", async (req, res) => {
  try {
    const score = await Score.create(req.body);
    res.status(201).json(score);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET scores by athlete
router.get("/:athleteId", async (req, res) => {
  try {
    const scores = await Score.find({ athleteId: req.params.athleteId });
    res.json(scores);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
