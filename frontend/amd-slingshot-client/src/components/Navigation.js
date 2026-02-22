import React from "react";
import { Navbar, Nav, Container, NavDropdown } from "react-bootstrap";
import { Link } from "react-router-dom";

function Navigation({ onLogout, user }) {
    return (
        <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
            <Container>
                <Navbar.Brand as={Link} to="/">
                    <i className="bi bi-cpu"></i> SkillTwin
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="ms-auto">
                        <Nav.Link as={Link} to="/">Home</Nav.Link>
                        <Nav.Link as={Link} to="/dashboard">Dashboard</Nav.Link>
                        <Nav.Link as={Link} to="/simulate">Simulate</Nav.Link>
                        <Nav.Link as={Link} to="/gap-analysis">Gap Analysis</Nav.Link>
                        <Nav.Link as={Link} to="/study-planner">Study Planner</Nav.Link>
                        <Nav.Link as={Link} to="/progress">Progress</Nav.Link>
                        <Nav.Link as={Link} to="/resources">Resources</Nav.Link>
                        <NavDropdown title={<><i className="bi bi-person-circle"></i> {user?.name}</>} id="user-dropdown">
                            <NavDropdown.Item onClick={onLogout}>
                                <i className="bi bi-box-arrow-right"></i> Logout
                            </NavDropdown.Item>
                        </NavDropdown>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default Navigation;
