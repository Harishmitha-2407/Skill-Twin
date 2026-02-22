import React, { useState } from "react";
import { Container, Row, Col, Card, Form, Button, Alert, Spinner, ProgressBar } from "react-bootstrap";

function GapAnalysis() {
    const [mastery, setMastery] = useState("");
    const [confidence, setConfidence] = useState("");
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function checkGap(e) {
        e.preventDefault();
        setLoading(true);
        setError("");
        setResult(null);

        try {
            const response = await fetch("http://localhost:5000/api/students/gap", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    masteryScore: Number(mastery),
                    confidenceScore: Number(confidence)
                })
            });

            if (!response.ok) throw new Error("Gap analysis failed");

            const data = await response.json();
            
            let message = "";
            let variant = "info";
            if (data.gap > 10) {
                message = "Overconfidence Detected";
                variant = "warning";
            } else if (data.gap < -10) {
                message = "Underconfidence Detected";
                variant = "info";
            } else {
                message = "Confidence Aligned";
                variant = "success";
            }

            setResult({ gap: data.gap, message, variant });
        } catch (err) {
            setError("Failed to analyze gap. Make sure the backend server is running.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <Container className="my-5">
            <Row className="justify-content-center">
                <Col lg={8}>
                    <Card className="shadow">
                        <Card.Header className="bg-info text-white">
                            <h3 className="mb-0"><i className="bi bi-clipboard-data"></i> Confidence Gap Analysis</h3>
                        </Card.Header>
                        <Card.Body className="p-4">
                            <p className="text-muted mb-4">
                                Analyze the gap between your actual mastery and perceived confidence to identify learning blind spots.
                            </p>

                            <Form onSubmit={checkGap}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Mastery Score (%)</Form.Label>
                                    <Form.Control
                                        type="number"
                                        placeholder="e.g., 70"
                                        value={mastery}
                                        onChange={(e) => setMastery(e.target.value)}
                                        required
                                        min="0"
                                        max="100"
                                    />
                                    <Form.Text className="text-muted">
                                        Your actual test/quiz performance score
                                    </Form.Text>
                                </Form.Group>

                                <Form.Group className="mb-4">
                                    <Form.Label>Confidence Score (%)</Form.Label>
                                    <Form.Control
                                        type="number"
                                        placeholder="e.g., 85"
                                        value={confidence}
                                        onChange={(e) => setConfidence(e.target.value)}
                                        required
                                        min="0"
                                        max="100"
                                    />
                                    <Form.Text className="text-muted">
                                        How confident you feel about the material (self-assessment)
                                    </Form.Text>
                                </Form.Group>

                                <Button variant="info" type="submit" size="lg" className="w-100" disabled={loading}>
                                    {loading ? (
                                        <>
                                            <Spinner animation="border" size="sm" className="me-2" />
                                            Analyzing...
                                        </>
                                    ) : (
                                        <>
                                            <i className="bi bi-search"></i> Analyze Gap
                                        </>
                                    )}
                                </Button>
                            </Form>

                            {error && (
                                <Alert variant="danger" className="mt-4">
                                    <i className="bi bi-exclamation-triangle"></i> {error}
                                </Alert>
                            )}

                            {result && (
                                <div className="mt-4">
                                    <Alert variant={result.variant}>
                                        <h4 className="alert-heading">{result.message}</h4>
                                        <hr />
                                        <Row className="align-items-center">
                                            <Col md={6}>
                                                <p className="mb-2"><strong>Mastery Score:</strong></p>
                                                <ProgressBar now={mastery} label={`${mastery}%`} variant="primary" />
                                            </Col>
                                            <Col md={6}>
                                                <p className="mb-2"><strong>Confidence Score:</strong></p>
                                                <ProgressBar now={confidence} label={`${confidence}%`} variant="success" />
                                            </Col>
                                        </Row>
                                        <p className="mt-3 mb-0">
                                            <strong>Gap:</strong> {result.gap > 0 ? '+' : ''}{result.gap}%
                                        </p>
                                    </Alert>

                                    <Card className="mt-3 bg-light">
                                        <Card.Body>
                                            <h5>Recommendations:</h5>
                                            {result.gap > 10 && (
                                                <ul>
                                                    <li>You may be overestimating your understanding</li>
                                                    <li>Take practice tests to validate your knowledge</li>
                                                    <li>Review challenging topics more thoroughly</li>
                                                    <li>Seek feedback from instructors or peers</li>
                                                </ul>
                                            )}
                                            {result.gap < -10 && (
                                                <ul>
                                                    <li>You're more prepared than you think!</li>
                                                    <li>Build confidence through practice problems</li>
                                                    <li>Review your past successes</li>
                                                    <li>Consider teaching the material to others</li>
                                                </ul>
                                            )}
                                            {Math.abs(result.gap) <= 10 && (
                                                <ul>
                                                    <li>Your self-assessment is accurate</li>
                                                    <li>Continue with your current study approach</li>
                                                    <li>Maintain regular self-evaluation</li>
                                                    <li>Focus on consistent progress</li>
                                                </ul>
                                            )}
                                        </Card.Body>
                                    </Card>
                                </div>
                            )}
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}

export default GapAnalysis;
