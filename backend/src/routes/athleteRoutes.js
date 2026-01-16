const express = require("express");
const router = express.Router();
const Athlete = require("../models/Athlete");

// CREATE athlete
router.post("/", async (req, res) => {
  try {
    const athlete = await Athlete.create(req.body);
    res.status(201).json(athlete);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// READ all athletes
router.get("/", async (req, res) => {
  try {
    const athletes = await Athlete.find();
    res.json(athletes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE athlete
router.put("/:id", async (req, res) => {
  try {
    const athlete = await Athlete.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(athlete);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE athlete
router.delete("/:id", async (req, res) => {
  try {
    await Athlete.findByIdAndDelete(req.params.id);
    res.json({ message: "Athlete deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
