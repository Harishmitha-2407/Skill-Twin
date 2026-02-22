import React, { useState } from "react";
import { Container, Row, Col, Card, Button, Alert, Form } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";

function Login({ onLogin }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        const storedUser = localStorage.getItem("registeredUser");
        if (storedUser) {
            const user = JSON.parse(storedUser);
            
            if (user.email === email && user.password === password) {
                const fullUserData = localStorage.getItem("user");
                const userData = fullUserData ? JSON.parse(fullUserData) : { email: user.email, name: user.name };
                
                // Set authentication in localStorage FIRST
                localStorage.setItem("isAuthenticated", "true");
                if (!fullUserData || fullUserData === "null") {
                    localStorage.setItem("user", JSON.stringify(userData));
                }
                
                createBackup(user);
                
                if (rememberMe) {
                    localStorage.setItem("rememberMe", "true");
                }
                
                // Call onLogin to update React state
                onLogin(userData);
                
                // Navigate based on onboarding status
                const onboardStatus = localStorage.getItem("isOnboarded");
                if (onboardStatus === "true") {
                    window.location.href = "/dashboard";
                } else {
                    window.location.href = "/onboarding";
                }
            } else {
                setError("Invalid email or password");
                setLoading(false);
            }
        } else {
            setError("No account found. Please sign up first.");
            setLoading(false);
        }
    };

    const createBackup = (user) => {
        const backupData = {
            user: user,
            profile: localStorage.getItem("user"),
            subjects: localStorage.getItem("userSubjects"),
            tasks: localStorage.getItem("userStudyTasks"),
            weeklyProgress: localStorage.getItem("userWeeklyProgress"),
            achievements: localStorage.getItem("userAchievements"),
            timestamp: new Date().toISOString()
        };
        
        const backupKey = `backup_${Date.now()}`;
        localStorage.setItem(backupKey, JSON.stringify(backupData));
        localStorage.setItem("latestBackup", backupKey);
        
        cleanOldBackups();
    };

    const cleanOldBackups = () => {
        const allKeys = Object.keys(localStorage);
        const backupKeys = allKeys.filter(key => key.startsWith("backup_")).sort().reverse();
        
        if (backupKeys.length > 5) {
            backupKeys.slice(5).forEach(key => localStorage.removeItem(key));
        }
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
                            <p style={{color: "rgba(255,255,255,0.9)", fontSize: "15px"}}>Welcome back! Please login to your account</p>
                        </div>

                        {/* Login Card */}
                        <Card className="border-0 shadow-lg" style={{borderRadius: "16px", overflow: "hidden"}}>
                            <Card.Body className="p-4 p-md-5">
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
                                    <Form.Group className="mb-4">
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
                                                padding: "14px 16px",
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
                                            placeholder="Enter your password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required
                                            style={{
                                                padding: "14px 16px",
                                                borderRadius: "10px",
                                                border: "2px solid #e8e8e8",
                                                fontSize: "15px",
                                                transition: "all 0.3s"
                                            }}
                                            onFocus={(e) => e.target.style.borderColor = "#667eea"}
                                            onBlur={(e) => e.target.style.borderColor = "#e8e8e8"}
                                        />
                                    </Form.Group>

                                    <div className="d-flex justify-content-between align-items-center mb-4">
                                        <Form.Check
                                            type="checkbox"
                                            id="rememberMe"
                                            label="Remember me"
                                            checked={rememberMe}
                                            onChange={(e) => setRememberMe(e.target.checked)}
                                            style={{fontSize: "14px", color: "#666"}}
                                        />
                                        <Link 
                                            to="/signup" 
                                            style={{
                                                fontSize: "14px",
                                                textDecoration: "none",
                                                color: "#667eea",
                                                fontWeight: "600"
                                            }}
                                        >
                                            Forgot password?
                                        </Link>
                                    </div>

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
                                                Signing in...
                                     
                                            </>
                                        ) : (
                                            <>
                                                <i className="bi bi-box-arrow-in-right me-2"></i>
                                                Sign In
                                            </>
                                        )}
                                    </Button>
                                </Form>

                                <div className="text-center pt-3 mt-3" style={{borderTop: "1px solid #eee"}}>
                                    <p className="mb-0" style={{fontSize: "14px", color: "#666"}}>
                                        Don't have an account?{" "}
                                        <Link 
                                            to="/signup" 
                                            style={{
                                                textDecoration: "none",
                                                color: "#667eea",
                                                fontWeight: "700"
                                            }}
                                        >
                                            Create Account
                                        </Link>
                                    </p>
                                </div>
                            </Card.Body>
                        </Card>

                        {/* Footer */}
                        <div className="text-center mt-4">
                            <div className="d-flex justify-content-center align-items-center gap-3 flex-wrap mb-2">
                                <small style={{color: "rgba(255,255,255,0.9)", fontSize: "13px"}}>
                                    <i className="bi bi-shield-check me-1"></i>
                                    Secure Login
                                </small>
                                <small style={{color: "rgba(255,255,255,0.7)"}}>•</small>
                                <small style={{color: "rgba(255,255,255,0.9)", fontSize: "13px"}}>
                                    <i className="bi bi-cloud-check me-1"></i>
                                    Auto Backup
                                </small>
                                <small style={{color: "rgba(255,255,255,0.7)"}}>•</small>
                                <small style={{color: "rgba(255,255,255,0.9)", fontSize: "13px"}}>
                                    <i className="bi bi-lock me-1"></i>
                                    Privacy Protected
                                </small>
                            </div>
                            <small style={{color: "rgba(255,255,255,0.8)", fontSize: "12px"}}>
                                © 2026 SkillTwin. All rights reserved.
                            </small>
                        </div>
                    </Col>
                </Row>
            </Container>
        </div>
    );
}

export default Login;
