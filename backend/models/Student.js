const mongoose = require("mongoose");

const StudentSchema = new mongoose.Schema({
    name: String,
    masteryScore: Number,
    confidenceScore: Number,
    studyHours: Number
});

module.exports = mongoose.model("Student", StudentSchema);
