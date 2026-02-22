import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navigation from "./components/Navigation";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Onboarding from "./pages/Onboarding";
import Home from "./pages/Home";
import Simulate from "./pages/Simulate";
import GapAnalysis from "./pages/GapAnalysis";
import Dashboard from "./pages/Dashboard";
import StudyPlanner from "./pages/StudyPlanner";
import Progress from "./pages/Progress";
import Resources from "./pages/Resources";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

function App() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isOnboarded, setIsOnboarded] = useState(false);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const authStatus = localStorage.getItem("isAuthenticated");
        const onboardStatus = localStorage.getItem("isOnboarded");
        const userData = localStorage.getItem("user");
        
        if (authStatus === "true") {
            setIsAuthenticated(true);
            if (userData) setUser(JSON.parse(userData));
        }
        if (onboardStatus === "true") {
            setIsOnboarded(true);
        }
        
        setLoading(false);
    }, []);

    const handleLogin = (userData) => {
        setIsAuthenticated(true);
        setUser(userData);
        localStorage.setItem("isAuthenticated", "true");
        
        // Check if user has already completed onboarding
        const onboardStatus = localStorage.getItem("isOnboarded");
        if (onboardStatus === "true") {
            setIsOnboarded(true);
        }
        
        // Don't overwrite user data if it already exists with full profile
        const existingUser = localStorage.getItem("user");
        if (!existingUser || existingUser === "null") {
            localStorage.setItem("user", JSON.stringify(userData));
        }
    };

    const handleSignup = (userData) => {
        setIsAuthenticated(true);
        setUser(userData);
        localStorage.setItem("isAuthenticated", "true");
        localStorage.setItem("user", JSON.stringify(userData));
    };

    const handleOnboardingComplete = (profileData) => {
        setIsOnboarded(true);
        const updatedUser = { ...user, ...profileData };
        setUser(updatedUser);
        localStorage.setItem("isOnboarded", "true");
        localStorage.setItem("user", JSON.stringify(updatedUser));
    };

    const handleLogout = () => {
        // Clear only the React state
        // Keep all localStorage data so user is auto-logged in next time
        setIsAuthenticated(false);
        setIsOnboarded(false);
        setUser(null);
    };

    return (
        <Router>
            <div className="App">
                {loading ? (
                    <div style={{
                        minHeight: "100vh",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                    }}>
                        <div className="text-center">
                            <div className="spinner-border text-light mb-3" style={{width: "3rem", height: "3rem"}}></div>
                            <h4 className="text-white">Loading SkillTwin...</h4>
                        </div>
                    </div>
                ) : (
                    <>
                        <Routes>
                            <Route 
                                path="/login" 
                                element={<Login onLogin={handleLogin} />} 
                            />
                            <Route 
                                path="/signup" 
                                element={<Signup onSignup={handleSignup} />} 
                            />
                            <Route 
                                path="/onboarding" 
                                element={isAuthenticated && !isOnboarded ? <Onboarding onComplete={handleOnboardingComplete} user={user} /> : <Navigate to={isAuthenticated ? "/dashboard" : "/login"} />} 
                            />
                            <Route 
                                path="/" 
                                element={isAuthenticated && isOnboarded ? (
                                    <>
                                        <Navigation onLogout={handleLogout} user={user} />
                                        <Home user={user} />
                                    </>
                                ) : <Navigate to={isAuthenticated ? "/onboarding" : "/login"} />} 
                            />
                            <Route 
                                path="/dashboard" 
                                element={isAuthenticated && isOnboarded ? (
                                    <>
                                        <Navigation onLogout={handleLogout} user={user} />
                                        <Dashboard user={user} />
                                    </>
                                ) : <Navigate to={isAuthenticated ? "/onboarding" : "/login"} />} 
                            />
                            <Route 
                                path="/simulate" 
                                element={isAuthenticated && isOnboarded ? (
                                    <>
                                        <Navigation onLogout={handleLogout} user={user} />
                                        <Simulate user={user} />
                                    </>
                                ) : <Navigate to={isAuthenticated ? "/onboarding" : "/login"} />} 
                            />
                            <Route 
                                path="/gap-analysis" 
                                element={isAuthenticated && isOnboarded ? (
                                    <>
                                        <Navigation onLogout={handleLogout} user={user} />
                                        <GapAnalysis user={user} />
                                    </>
                                ) : <Navigate to={isAuthenticated ? "/onboarding" : "/login"} />} 
                            />
                            <Route 
                                path="/study-planner" 
                                element={isAuthenticated && isOnboarded ? (
                                    <>
                                        <Navigation onLogout={handleLogout} user={user} />
                                        <StudyPlanner user={user} />
                                    </>
                                ) : <Navigate to={isAuthenticated ? "/onboarding" : "/login"} />} 
                            />
                            <Route 
                                path="/progress" 
                                element={isAuthenticated && isOnboarded ? (
                                    <>
                                        <Navigation onLogout={handleLogout} user={user} />
                                        <Progress user={user} />
                                    </>
                                ) : <Navigate to={isAuthenticated ? "/onboarding" : "/login"} />} 
                            />
                            <Route 
                                path="/resources" 
                                element={isAuthenticated && isOnboarded ? (
                                    <>
                                        <Navigation onLogout={handleLogout} user={user} />
                                        <Resources user={user} />
                                    </>
                                ) : <Navigate to={isAuthenticated ? "/onboarding" : "/login"} />} 
                            />
                            <Route path="*" element={<Navigate to="/" />} />
                        </Routes>
                    </>
                )}
            </div>
        </Router>
    );
}

export default App;
