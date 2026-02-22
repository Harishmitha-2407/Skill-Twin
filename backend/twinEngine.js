function predictScore(studyHours, daysRemaining, masteryScore) {
    let improvement = studyHours * daysRemaining * 0.02;
    let predicted = masteryScore + improvement;
    return predicted > 100 ? 100 : predicted;
}

function confidenceGap(mastery, confidence) {
    return confidence - mastery;
}

module.exports = { predictScore, confidenceGap };
