import React, { useState } from "react";
import { Container, Row, Col, Card, Form, Button, Alert, Spinner } from "react-bootstrap";

function Simulate() {
    const [hours, setHours] = useState("");
    const [days, setDays] = useState("");
    const [mastery, setMastery] = useState("");
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function simulate(e) {
        e.preventDefault();
        setLoading(true);
        setError("");
        setResult(null);

        try {
            const response = await fetch("http://localhost:5000/api/students/simulate", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    studyHours: Number(hours),
                    daysRemaining: Number(days),
                    masteryScore: Number(mastery)
                })
            });

            if (!response.ok) throw new Error("Simulation failed");

            const data = await response.json();
            setResult(data.predictedScore);
        } catch (err) {
            setError("Failed to simulate. Make sure the backend server is running.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <Container className="my-5">
            <Row className="justify-content-center">
                <Col lg={8}>
                    <Card className="shadow">
                        <Card.Header className="bg-primary text-white">
                            <h3 className="mb-0"><i className="bi bi-graph-up"></i> Performance Simulation</h3>
                        </Card.Header>
                        <Card.Body className="p-4">
                            <p className="text-muted mb-4">
                                Enter your study parameters to predict your exam performance using AI-powered digital twin technology.
                            </p>

                            <Form onSubmit={simulate}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Study Hours per Day</Form.Label>
                                    <Form.Control
                                        type="number"
                                        placeholder="e.g., 5"
                                        value={hours}
                                        onChange={(e) => setHours(e.target.value)}
                                        required
                                        min="0"
                                        max="24"
                                    />
                                    <Form.Text className="text-muted">
                                        How many hours do you plan to study each day?
                                    </Form.Text>
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Days Remaining</Form.Label>
                                    <Form.Control
                                        type="number"
                                        placeholder="e.g., 30"
                                        value={days}
                                        onChange={(e) => setDays(e.target.value)}
                                        required
                                        min="1"
                                    />
                                    <Form.Text className="text-muted">
                                        How many days until your exam?
                                    </Form.Text>
                                </Form.Group>

                                <Form.Group className="mb-4">
                                    <Form.Label>Current Mastery Score (%)</Form.Label>
                                    <Form.Control
                                        type="number"
                                        placeholder="e.g., 65"
                                        value={mastery}
                                        onChange={(e) => setMastery(e.target.value)}
                                        required
                                        min="0"
                                        max="100"
                                    />
                                    <Form.Text className="text-muted">
                                        Your current understanding level (0-100%)
                                    </Form.Text>
                                </Form.Group>

                                <Button variant="primary" type="submit" size="lg" className="w-100" disabled={loading}>
                                    {loading ? (
                                        <>
                                            <Spinner animation="border" size="sm" className="me-2" />
                                            Simulating...
                                        </>
                                    ) : (
                                        <>
                                            <i className="bi bi-play-circle"></i> Run Simulation
                                        </>
                                    )}
                                </Button>
                            </Form>

                            {error && (
                                <Alert variant="danger" className="mt-4">
                                    <i className="bi bi-exclamation-triangle"></i> {error}
                                </Alert>
                            )}

                            {result !== null && (
                                <Alert variant="success" className="mt-4">
                                    <h4 className="alert-heading">Prediction Result</h4>
                                    <hr />
                                    <h2 className="mb-0">
                                        <i className="bi bi-trophy"></i> Predicted Score: {result}%
                                    </h2>
                                    <p className="mt-3 mb-0">
                                        {result >= 90 ? "Excellent! Keep up the great work!" :
                                         result >= 75 ? "Good progress! A bit more effort will get you to excellence." :
                                         result >= 60 ? "You're on track. Consider increasing study hours." :
                                         "More preparation needed. Focus on consistent study habits."}
                                    </p>
                                </Alert>
                            )}
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}

export default Simulate;
