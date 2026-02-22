import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

function Home() {
    return (
        <div className="home-page">
            <div className="hero-section text-white text-center py-5" style={{background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"}}>
                <Container>
                    <h1 className="display-3 fw-bold mb-3">Welcome to SkillTwin</h1>
                    <p className="lead mb-4">Your AI-Powered Digital Twin for Academic Success</p>
                    <Button as={Link} to="/dashboard" variant="light" size="lg" className="me-3">
                        Get Started
                    </Button>
                    <Button as={Link} to="/simulate" variant="outline-light" size="lg">
                        Try Simulation
                    </Button>
                </Container>
            </div>

            <Container className="my-5">
                <h2 className="text-center mb-5">Features</h2>
                <Row className="g-4">
                    <Col md={4}>
                        <Card className="h-100 shadow-sm hover-card">
                            <Card.Body className="text-center">
                                <div className="feature-icon mb-3">
                                    <i className="bi bi-graph-up" style={{fontSize: "3rem", color: "#667eea"}}></i>
                                </div>
                                <Card.Title>Performance Simulation</Card.Title>
                                <Card.Text>
                                    Predict your exam scores based on study hours, days remaining, and current mastery level.
                                </Card.Text>
                                <Button as={Link} to="/simulate" variant="primary">Explore</Button>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col md={4}>
                        <Card className="h-100 shadow-sm hover-card">
                            <Card.Body className="text-center">
                                <div className="feature-icon mb-3">
                                    <i className="bi bi-clipboard-data" style={{fontSize: "3rem", color: "#f093fb"}}></i>
                                </div>
                                <Card.Title>Gap Analysis</Card.Title>
                                <Card.Text>
                                    Identify confidence gaps and get insights on overconfidence or underconfidence patterns.
                                </Card.Text>
                                <Button as={Link} to="/gap-analysis" variant="primary">Analyze</Button>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col md={4}>
                        <Card className="h-100 shadow-sm hover-card">
                            <Card.Body className="text-center">
                                <div className="feature-icon mb-3">
                                    <i className="bi bi-calendar-check" style={{fontSize: "3rem", color: "#4facfe"}}></i>
                                </div>
                                <Card.Title>Study Planner</Card.Title>
                                <Card.Text>
                                    Create personalized study schedules and track your daily progress towards your goals.
                                </Card.Text>
                                <Button as={Link} to="/study-planner" variant="primary">Plan</Button>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>

                <Row className="g-4 mt-4">
                    <Col md={4}>
                        <Card className="h-100 shadow-sm hover-card">
                            <Card.Body className="text-center">
                                <div className="feature-icon mb-3">
                                    <i className="bi bi-speedometer2" style={{fontSize: "3rem", color: "#43e97b"}}></i>
                                </div>
                                <Card.Title>Dashboard</Card.Title>
                                <Card.Text>
                                    View all your metrics, recent activities, and performance insights in one place.
                                </Card.Text>
                                <Button as={Link} to="/dashboard" variant="primary">View</Button>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col md={4}>
                        <Card className="h-100 shadow-sm hover-card">
                            <Card.Body className="text-center">
                                <div className="feature-icon mb-3">
                                    <i className="bi bi-bar-chart-line" style={{fontSize: "3rem", color: "#fa709a"}}></i>
                                </div>
                                <Card.Title>Progress Tracking</Card.Title>
                                <Card.Text>
                                    Monitor your learning journey with detailed charts and historical performance data.
                                </Card.Text>
                                <Button as={Link} to="/progress" variant="primary">Track</Button>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col md={4}>
                        <Card className="h-100 shadow-sm hover-card">
                            <Card.Body className="text-center">
                                <div className="feature-icon mb-3">
                                    <i className="bi bi-book" style={{fontSize: "3rem", color: "#667eea"}}></i>
                                </div>
                                <Card.Title>Study Resources</Card.Title>
                                <Card.Text>
                                    Access comprehensive book recommendations for JEE, NEET, UPSC, and other competitive exams.
                                </Card.Text>
                                <Button as={Link} to="/resources" variant="primary">Explore</Button>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </div>
    );
}

export default Home;
