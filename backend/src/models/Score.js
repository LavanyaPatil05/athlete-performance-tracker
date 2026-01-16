const mongoose = require("mongoose");

const ScoreSchema = new mongoose.Schema({
  athleteId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Athlete",
    required: true
  },
  testName: {
    type: String,
    required: true
  },
  value: {
    type: Number,
    required: true
  },
  points: {
    type: Number,
    required: true
  }
});

module.exports = mongoose.model("Score", ScoreSchema);
