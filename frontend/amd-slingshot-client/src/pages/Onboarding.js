import React, { useState } from "react";
import { Container, Row, Col, Card, Form, Button, ProgressBar, Alert } from "react-bootstrap";

function Onboarding({ onComplete, user }) {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        age: "",
        education: "",
        currentGrade: "",
        studyGoal: "",
        targetExam: "",
        examDate: "",
        subjects: [],
        studyHoursPerDay: "",
        currentMasteryLevel: "",
        confidenceLevel: "",
        learningStyle: "",
        challenges: []
    });

    const subjects = ["Mathematics", "Physics", "Chemistry", "Biology", "English", "History", "Computer Science"];
    const challenges = ["Time Management", "Concentration", "Understanding Concepts", "Memory Retention", "Test Anxiety", "Motivation"];
    const learningStyles = ["Visual", "Auditory", "Reading/Writing", "Kinesthetic"];

    const handleChange = (field, value) => {
        setFormData({ ...formData, [field]: value });
    };

    const handleMultiSelect = (field, value) => {
        const current = formData[field];
        if (current.includes(value)) {
            setFormData({ ...formData, [field]: current.filter(item => item !== value) });
        } else {
            setFormData({ ...formData, [field]: [...current, value] });
        }
    };

    const nextStep = () => {
        if (step < 4) setStep(step + 1);
    };

    const prevStep = () => {
        if (step > 1) setStep(step - 1);
    };

    const handleSubmit = () => {
        onComplete(formData);
    };

    const getAnalysis = () => {
        const mastery = parseInt(formData.currentMasteryLevel);
        const confidence = parseInt(formData.confidenceLevel);
        const hoursPerDay = parseInt(formData.studyHoursPerDay);

        let stage = "";
        let recommendations = [];

        if (mastery < 40) {
            stage = "Beginner - Foundation Building Required";
            recommendations = [
                "Focus on understanding basic concepts",
                "Start with easier topics and gradually increase difficulty",
                "Dedicate at least 3-4 hours daily for consistent progress"
            ];
        } else if (mastery < 70) {
            stage = "Intermediate - Steady Progress";
            recommendations = [
                "Practice more problems to strengthen understanding",
                "Identify weak areas and focus on them",
                "Maintain 4-5 hours of focused study daily"
            ];
        } else {
            stage = "Advanced - Exam Ready";
            recommendations = [
                "Focus on advanced problem-solving",
                "Take regular mock tests",
                "Fine-tune your exam strategy"
            ];
        }

        const gap = confidence - mastery;
        if (gap > 10) {
            recommendations.push("⚠️ You may be overconfident - validate with practice tests");
        } else if (gap < -10) {
            recommendations.push("💪 You're more prepared than you think - build confidence!");
        }

        if (hoursPerDay < 3) {
            recommendations.push("⏰ Consider increasing study hours for better results");
        }

        return { stage, recommendations };
    };

    const progress = (step / 4) * 100;

    return (
        <div className="onboarding-page py-5" style={{background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", minHeight: "100vh"}}>
            <Container>
                <Row className="justify-content-center">
                    <Col lg={8}>
                        <div className="text-center text-white mb-4">
                            <h2 className="mb-2">Welcome, {user?.name}!</h2>
                            <p>Let's set up your learning profile</p>
                            <ProgressBar now={progress} className="mb-3" style={{height: "8px"}} />
                            <small>Step {step} of 4</small>
                        </div>

                        <Card className="shadow-lg border-0">
                            <Card.Body className="p-5">
                                {step === 1 && (
                                    <div>
                                        <h4 className="mb-4">Basic Information</h4>
                                        <Form>
                                            <Form.Group className="mb-3">
                                                <Form.Label>Age</Form.Label>
                                                <Form.Control
                                                    type="number"
                                                    placeholder="Enter your age"
                                                    value={formData.age}
                                                    onChange={(e) => handleChange("age", e.target.value)}
                                                    required
                                                />
                                            </Form.Group>

                                            <Form.Group className="mb-3">
                                                <Form.Label>Education Level</Form.Label>
                                                <Form.Select
                                                    value={formData.education}
                                                    onChange={(e) => handleChange("education", e.target.value)}
                                                    required
                                                >
                                                    <option value="">Select...</option>
                                                    <option value="High School">High School</option>
                                                    <option value="Undergraduate">Undergraduate</option>
                                                    <option value="Graduate">Graduate</option>
                                                    <option value="Professional">Professional</option>
                                                </Form.Select>
                                            </Form.Group>

                                            <Form.Group className="mb-3">
                                                <Form.Label>Current Grade/Year</Form.Label>
                                                <Form.Control
                                                    type="text"
                                                    placeholder="e.g., 12th Grade, 2nd Year"
                                                    value={formData.currentGrade}
                                                    onChange={(e) => handleChange("currentGrade", e.target.value)}
                                                    required
                                                />
                                            </Form.Group>

                                            <Form.Group className="mb-3">
                                                <Form.Label>Study Goal</Form.Label>
                                                <Form.Control
                                                    as="textarea"
                                                    rows={3}
                                                    placeholder="What do you want to achieve?"
                                                    value={formData.studyGoal}
                                                    onChange={(e) => handleChange("studyGoal", e.target.value)}
                                                    required
                                                />
                                            </Form.Group>
                                        </Form>
                                    </div>
                                )}

                                {step === 2 && (
                                    <div>
                                        <h4 className="mb-4">Exam Details</h4>
                                        <Form>
                                            <Form.Group className="mb-3">
                                                <Form.Label>Target Exam</Form.Label>
                                                <Form.Control
                                                    type="text"
                                                    placeholder="e.g., SAT, JEE, NEET, Finals"
                                                    value={formData.targetExam}
                                                    onChange={(e) => handleChange("targetExam", e.target.value)}
                                                    required
                                                />
                                            </Form.Group>

                                            <Form.Group className="mb-3">
                                                <Form.Label>Exam Date</Form.Label>
                                                <Form.Control
                                                    type="date"
                                                    value={formData.examDate}
                                                    onChange={(e) => handleChange("examDate", e.target.value)}
                                                    required
                                                />
                                            </Form.Group>

                                            <Form.Group className="mb-3">
                                                <Form.Label>Subjects to Focus On</Form.Label>
                                                <div className="d-flex flex-wrap gap-2 mt-2">
                                                    {subjects.map(subject => (
                                                        <Button
                                                            key={subject}
                                                            variant={formData.subjects.includes(subject) ? "primary" : "outline-primary"}
                                                            size="sm"
                                                            onClick={() => handleMultiSelect("subjects", subject)}
                                                        >
                                                            {subject}
                                                        </Button>
                                                    ))}
                                                </div>
                                            </Form.Group>
                                        </Form>
                                    </div>
                                )}

                                {step === 3 && (
                                    <div>
                                        <h4 className="mb-4">Current Status Assessment</h4>
                                        <Form>
                                            <Form.Group className="mb-3">
                                                <Form.Label>Study Hours Per Day</Form.Label>
                                                <Form.Control
                                                    type="number"
                                                    placeholder="Average hours you study daily"
                                                    value={formData.studyHoursPerDay}
                                                    onChange={(e) => handleChange("studyHoursPerDay", e.target.value)}
                                                    required
                                                    min="0"
                                                    max="24"
                                                />
                                            </Form.Group>

                                            <Form.Group className="mb-3">
                                                <Form.Label>Current Mastery Level (%)</Form.Label>
                                                <Form.Control
                                                    type="range"
                                                    min="0"
                                                    max="100"
                                                    value={formData.currentMasteryLevel}
                                                    onChange={(e) => handleChange("currentMasteryLevel", e.target.value)}
                                                />
                                                <div className="text-center mt-2">
                                                    <strong>{formData.currentMasteryLevel || 0}%</strong>
                                                    <p className="text-muted small">How much of the material do you understand?</p>
                                                </div>
                                            </Form.Group>

                                            <Form.Group className="mb-3">
                                                <Form.Label>Confidence Level (%)</Form.Label>
                                                <Form.Control
                                                    type="range"
                                                    min="0"
                                                    max="100"
                                                    value={formData.confidenceLevel}
                                                    onChange={(e) => handleChange("confidenceLevel", e.target.value)}
                                                />
                                                <div className="text-center mt-2">
                                                    <strong>{formData.confidenceLevel || 0}%</strong>
                                                    <p className="text-muted small">How confident do you feel about the exam?</p>
                                                </div>
                                            </Form.Group>

                                            <Form.Group className="mb-3">
                                                <Form.Label>Preferred Learning Style</Form.Label>
                                                <Form.Select
                                                    value={formData.learningStyle}
                                                    onChange={(e) => handleChange("learningStyle", e.target.value)}
                                                    required
                                                >
                                                    <option value="">Select...</option>
                                                    {learningStyles.map(style => (
                                                        <option key={style} value={style}>{style}</option>
                                                    ))}
                                                </Form.Select>
                                            </Form.Group>
                                        </Form>
                                    </div>
                                )}

                                {step === 4 && (
                                    <div>
                                        <h4 className="mb-4">Your Learning Analysis</h4>
                                        
                                        <Alert variant="info" className="mb-4">
                                            <h5 className="alert-heading">
                                                <i className="bi bi-graph-up"></i> Current Stage
                                            </h5>
                                            <h6>{getAnalysis().stage}</h6>
                                        </Alert>

                                        <Card className="mb-4 bg-light">
                                            <Card.Body>
                                                <h6 className="mb-3">Your Profile Summary:</h6>
                                                <Row>
                                                    <Col md={6}>
                                                        <p><strong>Target Exam:</strong> {formData.targetExam}</p>
                                                        <p><strong>Exam Date:</strong> {formData.examDate}</p>
                                                        <p><strong>Study Hours/Day:</strong> {formData.studyHoursPerDay}h</p>
                                                    </Col>
                                                    <Col md={6}>
                                                        <p><strong>Mastery Level:</strong> {formData.currentMasteryLevel}%</p>
                                                        <p><strong>Confidence:</strong> {formData.confidenceLevel}%</p>
                                                        <p><strong>Learning Style:</strong> {formData.learningStyle}</p>
                                                    </Col>
                                                </Row>
                                                <p><strong>Subjects:</strong> {formData.subjects.join(", ")}</p>
                                            </Card.Body>
                                        </Card>

                                        <Alert variant="success">
                                            <h6 className="alert-heading">
                                                <i className="bi bi-lightbulb"></i> Personalized Recommendations
                                            </h6>
                                            <ul className="mb-0">
                                                {getAnalysis().recommendations.map((rec, index) => (
                                                    <li key={index}>{rec}</li>
                                                ))}
                                            </ul>
                                        </Alert>

                                        <Form.Group className="mb-3">
                                            <Form.Label>Main Challenges (Select all that apply)</Form.Label>
                                            <div className="d-flex flex-wrap gap-2 mt-2">
                                                {challenges.map(challenge => (
                                                    <Button
                                                        key={challenge}
                                                        variant={formData.challenges.includes(challenge) ? "warning" : "outline-warning"}
                                                        size="sm"
                                                        onClick={() => handleMultiSelect("challenges", challenge)}
                                                    >
                                                        {challenge}
                                                    </Button>
                                                ))}
                                            </div>
                                        </Form.Group>
                                    </div>
                                )}

                                <div className="d-flex justify-content-between mt-4">
                                    <Button 
                                        variant="outline-secondary" 
                                        onClick={prevStep}
                                        disabled={step === 1}
                                    >
                                        <i className="bi bi-arrow-left"></i> Previous
                                    </Button>
                                    
                                    {step < 4 ? (
                                        <Button variant="primary" onClick={nextStep}>
                                            Next <i className="bi bi-arrow-right"></i>
                                        </Button>
                                    ) : (
                                        <Button variant="success" onClick={handleSubmit}>
                                            Complete Setup <i className="bi bi-check-circle"></i>
                                        </Button>
                                    )}
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </div>
    );
}

export default Onboarding;
