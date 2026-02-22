const express = require("express");
const router = express.Router();
const Student = require("../models/Student");
const twinEngine = require("../twinEngine");

// Create Student
router.post("/create", async (req, res) => {
    const student = new Student(req.body);
    await student.save();
    res.json(student);
});

// Predict Simulation
router.post("/simulate", async (req, res) => {
    const { studyHours, daysRemaining, masteryScore } = req.body;

    const predictedScore = twinEngine.predictScore(
        studyHours,
        daysRemaining,
        masteryScore
    );

    res.json({ predictedScore });
});

// Confidence Gap
router.post("/gap", (req, res) => {
    const { masteryScore, confidenceScore } = req.body;
    const gap = twinEngine.confidenceGap(masteryScore, confidenceScore);

    res.json({ gap });
});

module.exports = router;
