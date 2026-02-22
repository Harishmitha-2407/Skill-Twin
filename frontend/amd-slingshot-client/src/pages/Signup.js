import React, { useState } from "react";
import { Container, Row, Col, Card, Form, Button, Alert } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";

function Signup({ onSignup }) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        if (password !== confirmPassword) {
            setError("Passwords do not match");
            setLoading(false);
            return;
        }

        if (password.length < 6) {
            setError("Password must be at least 6 characters");
            setLoading(false);
            return;
        }

        setTimeout(() => {
            const userData = { name, email, password };
            localStorage.setItem("registeredUser", JSON.stringify(userData));
            setLoading(false);
            alert("Account created successfully! Please login with your credentials.");
            // Navigate to login page after successful signup
            navigate("/login");
        }, 800);
    };

    return (
        <div style={{
            minHeight: "100vh",
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "40px 20px"
        }}>
            <Container>
                <Row className="justify-content-center">
                    <Col xs={12} sm={10} md={8} lg={5} xl={4}>
                        {/* Logo and Title */}
                        <div className="text-center mb-4">
                            <div style={{
                                display: "inline-flex",
                                alignItems: "center",
                                justifyContent: "center",
                                width: "80px",
                                height: "80px",
                                background: "white",
                                borderRadius: "20px",
                                boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
                                marginBottom: "20px"
                            }}>
                                <i className="bi bi-cpu" style={{fontSize: "2.5rem", color: "#667eea"}}></i>
                            </div>
                            <h1 className="fw-bold mb-2" style={{color: "white", fontSize: "2rem"}}>SkillTwin</h1>
                            <p style={{color: "rgba(255,255,255,0.9)", fontSize: "15px"}}>Start your learning journey today</p>
                        </div>

                        {/* Signup Card */}
                        <Card className="border-0 shadow-lg" style={{borderRadius: "16px", overflow: "hidden"}}>
                            <Card.Body className="p-4 p-md-5">
                                <h3 className="text-center mb-4" style={{color: "#2c3e50", fontWeight: "700"}}>
                                    Create Your Account
                                </h3>

                                {error && (
                                    <Alert variant="danger" className="mb-4" style={{
                                        borderRadius: "10px",
                                        border: "none",
                                        background: "#fee",
                                        color: "#c33"
                                    }}>
                                        <i className="bi bi-exclamation-circle me-2"></i>
                                        {error}
                                    </Alert>
                                )}

                                <Form onSubmit={handleSubmit}>
                                    <Form.Group className="mb-3">
                                        <Form.Label style={{
                                            fontWeight: "600",
                                            color: "#2c3e50",
                                            marginBottom: "8px",
                                            fontSize: "14px"
                                        }}>
                                            Full Name
                                        </Form.Label>
                                        <Form.Control
                                            type="text"
                                            placeholder="Enter your full name"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            required
                                            style={{
                                                padding: "12px 16px",
                                                borderRadius: "10px",
                                                border: "2px solid #e8e8e8",
                                                fontSize: "15px",
                                                transition: "all 0.3s"
                                            }}
                                            onFocus={(e) => e.target.style.borderColor = "#667eea"}
                                            onBlur={(e) => e.target.style.borderColor = "#e8e8e8"}
                                        />
                                    </Form.Group>

                                    <Form.Group className="mb-3">
                                        <Form.Label style={{
                                            fontWeight: "600",
                                            color: "#2c3e50",
                                            marginBottom: "8px",
                                            fontSize: "14px"
                                        }}>
                                            Email Address
                                        </Form.Label>
                                        <Form.Control
                                            type="email"
                                            placeholder="you@example.com"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            required
                                            style={{
                                                padding: "12px 16px",
                                                borderRadius: "10px",
                                                border: "2px solid #e8e8e8",
                                                fontSize: "15px",
                                                transition: "all 0.3s"
                                            }}
                                            onFocus={(e) => e.target.style.borderColor = "#667eea"}
                                            onBlur={(e) => e.target.style.borderColor = "#e8e8e8"}
                                        />
                                    </Form.Group>

                                    <Form.Group className="mb-3">
                                        <Form.Label style={{
                                            fontWeight: "600",
                                            color: "#2c3e50",
                                            marginBottom: "8px",
                                            fontSize: "14px"
                                        }}>
                                            Password
                                        </Form.Label>
                                        <Form.Control
                                            type="password"
                                            placeholder="Create a strong password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required
                                            style={{
                                                padding: "12px 16px",
                                                borderRadius: "10px",
                                                border: "2px solid #e8e8e8",
                                                fontSize: "15px",
                                                transition: "all 0.3s"
                                            }}
                                            onFocus={(e) => e.target.style.borderColor = "#667eea"}
                                            onBlur={(e) => e.target.style.borderColor = "#e8e8e8"}
                                        />
                                    </Form.Group>

                                    <Form.Group className="mb-4">
                                        <Form.Label style={{
                                            fontWeight: "600",
                                            color: "#2c3e50",
                                            marginBottom: "8px",
                                            fontSize: "14px"
                                        }}>
                                            Confirm Password
                                        </Form.Label>
                                        <Form.Control
                                            type="password"
                                            placeholder="Re-enter your password"
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            required
                                            style={{
                                                padding: "12px 16px",
                                                borderRadius: "10px",
                                                border: "2px solid #e8e8e8",
                                                fontSize: "15px",
                                                transition: "all 0.3s"
                                            }}
                                            onFocus={(e) => e.target.style.borderColor = "#667eea"}
                                            onBlur={(e) => e.target.style.borderColor = "#e8e8e8"}
                                        />
                                    </Form.Group>

                                    <Button
                                        type="submit"
                                        disabled={loading}
                                        className="w-100 mb-3"
                                        style={{
                                            padding: "14px",
                                            fontSize: "16px",
                                            fontWeight: "600",
                                            borderRadius: "10px",
                                            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                                            border: "none",
                                            boxShadow: "0 4px 15px rgba(102, 126, 234, 0.4)",
                                            transition: "all 0.3s"
                                        }}
                                        onMouseOver={(e) => e.target.style.transform = "translateY(-2px)"}
                                        onMouseOut={(e) => e.target.style.transform = "translateY(0)"}
                                    >
                                        {loading ? (
                                            <>
                                                <span className="spinner-border spinner-border-sm me-2"></span>
                                                Creating Account...
                                            </>
                                        ) : (
                                            <>
                                                <i className="bi bi-rocket-takeoff me-2"></i>
                                                Create Account
                                            </>
                                        )}
                                    </Button>
                                </Form>

                                <div className="text-center pt-3 mt-3" style={{borderTop: "1px solid #eee"}}>
                                    <p className="mb-0" style={{fontSize: "14px", color: "#666"}}>
                                        Already have an account?{" "}
                                        <Link 
                                            to="/login" 
                                            style={{
                                                textDecoration: "none",
                                                color: "#667eea",
                                                fontWeight: "700"
                                            }}
                                        >
                                            Sign In
                                        </Link>
                                    </p>
                                </div>
                            </Card.Body>
                        </Card>

                        {/* Footer */}
                        <div className="text-center mt-4">
                            <small style={{color: "rgba(255,255,255,0.8)", fontSize: "12px"}}>
                                By signing up, you agree to our Terms of Service and Privacy Policy
                            </small>
                        </div>
                    </Col>
                </Row>
            </Container>
        </div>
    );
}

export default Signup;
