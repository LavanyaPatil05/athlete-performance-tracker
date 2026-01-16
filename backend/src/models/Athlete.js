const mongoose = require("mongoose");

const AthleteSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  age: {
    type: Number,
    required: true
  },
  sport: {
    type: String,
    required: true
  }
});

module.exports = mongoose.model("Athlete", AthleteSchema);
