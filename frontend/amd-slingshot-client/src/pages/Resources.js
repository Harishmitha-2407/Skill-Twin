import React, { useState } from "react";
import { Container, Row, Col, Card, Form, Badge, Button, Accordion } from "react-bootstrap";

function Resources() {
    const [selectedExam, setSelectedExam] = useState("JEE");
    const [searchQuery, setSearchQuery] = useState("");

    const examResources = {
        "JEE": {
            name: "JEE (Joint Entrance Examination)",
            subjects: {
                "Physics": [
                    { title: "Concepts of Physics Vol 1 & 2", author: "H.C. Verma", level: "Must Have", rating: 5 },
                    { title: "Problems in General Physics", author: "I.E. Irodov", level: "Advanced", rating: 5 },
                    { title: "Understanding Physics Series", author: "D.C. Pandey", level: "Must Have", rating: 5 },
                    { title: "Fundamentals of Physics", author: "Halliday, Resnick & Walker", level: "Reference", rating: 5 },
                    { title: "Problems in Physics", author: "S.S. Krotov", level: "Advanced", rating: 4 },
                    { title: "NCERT Physics (Class 11 & 12)", author: "NCERT", level: "Must Have", rating: 5 },
                    { title: "Objective Physics", author: "D.C. Pandey", level: "Recommended", rating: 4 },
                    { title: "Physics for IIT-JEE", author: "Resnick, Halliday, Walker", level: "Reference", rating: 4 }
                ],
                "Chemistry": [
                    { title: "Physical Chemistry", author: "O.P. Tandon", level: "Must Have", rating: 5 },
                    { title: "Organic Chemistry", author: "Morrison & Boyd", level: "Advanced", rating: 5 },
                    { title: "Concise Inorganic Chemistry", author: "J.D. Lee", level: "Recommended", rating: 4 },
                    { title: "Modern Approach to Chemical Calculations", author: "R.C. Mukherjee", level: "Must Have", rating: 5 }
                ],
                "Mathematics": [
                    { title: "Higher Algebra", author: "Hall & Knight", level: "Must Have", rating: 5 },
                    { title: "Plane Trigonometry", author: "S.L. Loney", level: "Must Have", rating: 5 },
                    { title: "Coordinate Geometry", author: "S.L. Loney", level: "Recommended", rating: 4 },
                    { title: "Differential Calculus", author: "Amit M. Agarwal", level: "Advanced", rating: 4 }
                ]
            }
        },
        "NEET": {
            name: "NEET (National Eligibility cum Entrance Test)",
            subjects: {
                "Physics": [
                    { title: "Concepts of Physics", author: "H.C. Verma", level: "Must Have", rating: 5 },
                    { title: "Objective Physics", author: "D.C. Pandey", level: "Recommended", rating: 4 },
                    { title: "NCERT Physics (Class 11 & 12)", author: "NCERT", level: "Must Have", rating: 5 }
                ],
                "Chemistry": [
                    { title: "NCERT Chemistry (Class 11 & 12)", author: "NCERT", level: "Must Have", rating: 5 },
                    { title: "Physical Chemistry", author: "O.P. Tandon", level: "Recommended", rating: 4 },
                    { title: "Organic Chemistry", author: "M.S. Chauhan", level: "Advanced", rating: 4 }
                ],
                "Biology": [
                    { title: "NCERT Biology (Class 11 & 12)", author: "NCERT", level: "Must Have", rating: 5 },
                    { title: "Biology Vol 1 & 2", author: "Trueman", level: "Recommended", rating: 4 },
                    { title: "Objective Biology", author: "Dinesh", level: "Advanced", rating: 4 },
                    { title: "Pradeep's Biology", author: "Pradeep Publications", level: "Reference", rating: 4 }
                ]
            }
        },
        "UPSC": {
            name: "UPSC (Union Public Service Commission)",
            subjects: {
                "General Studies": [
                    { title: "Indian Polity", author: "M. Laxmikanth", level: "Must Have", rating: 5 },
                    { title: "India's Struggle for Independence", author: "Bipan Chandra", level: "Must Have", rating: 5 },
                    { title: "Indian Economy", author: "Ramesh Singh", level: "Must Have", rating: 5 },
                    { title: "Geography of India", author: "Majid Husain", level: "Recommended", rating: 4 }
                ],
                "Current Affairs": [
                    { title: "The Hindu Newspaper", author: "Daily", level: "Must Have", rating: 5 },
                    { title: "Yojana Magazine", author: "Monthly", level: "Recommended", rating: 4 },
                    { title: "Manorama Yearbook", author: "Annual", level: "Reference", rating: 4 }
                ],
                "Optional Subjects": [
                    { title: "Public Administration", author: "Prasad & Prasad", level: "Recommended", rating: 4 },
                    { title: "Sociology", author: "Haralambos & Holborn", level: "Advanced", rating: 4 }
                ]
            }
        },
        "Group I": {
            name: "Group I (State Civil Services)",
            subjects: {
                "General Studies": [
                    { title: "Indian Polity", author: "M. Laxmikanth", level: "Must Have", rating: 5 },
                    { title: "Indian Economy", author: "Ramesh Singh", level: "Must Have", rating: 5 },
                    { title: "State History & Culture", author: "State-specific", level: "Must Have", rating: 5 }
                ],
                "Current Affairs": [
                    { title: "State Newspaper", author: "Daily", level: "Must Have", rating: 5 },
                    { title: "Pratiyogita Darpan", author: "Monthly", level: "Recommended", rating: 4 }
                ]
            }
        },
        "Group II": {
            name: "Group II (State Administrative Services)",
            subjects: {
                "General Knowledge": [
                    { title: "Lucent's General Knowledge", author: "Lucent Publications", level: "Must Have", rating: 5 },
                    { title: "State Manual", author: "Government Publication", level: "Must Have", rating: 5 }
                ],
                "Aptitude": [
                    { title: "Quantitative Aptitude", author: "R.S. Aggarwal", level: "Must Have", rating: 5 },
                    { title: "Verbal & Non-Verbal Reasoning", author: "R.S. Aggarwal", level: "Recommended", rating: 4 }
                ]
            }
        },
        "Group IV": {
            name: "Group IV (State Clerical Services)",
            subjects: {
                "General Knowledge": [
                    { title: "Lucent's General Knowledge", author: "Lucent Publications", level: "Must Have", rating: 5 },
                    { title: "General English", author: "Wren & Martin", level: "Must Have", rating: 5 }
                ],
                "Aptitude": [
                    { title: "Quantitative Aptitude", author: "R.S. Aggarwal", level: "Must Have", rating: 5 },
                    { title: "Reasoning", author: "M.K. Pandey", level: "Recommended", rating: 4 }
                ]
            }
        },
        "Aptitude": {
            name: "Aptitude Tests (CAT, GMAT, GRE, etc.)",
            subjects: {
                "Quantitative": [
                    { title: "Quantitative Aptitude", author: "R.S. Aggarwal", level: "Must Have", rating: 5 },
                    { title: "How to Prepare for Quantitative Aptitude", author: "Arun Sharma", level: "Must Have", rating: 5 },
                    { title: "Quantum CAT", author: "Sarvesh Verma", level: "Advanced", rating: 4 }
                ],
                "Verbal": [
                    { title: "Word Power Made Easy", author: "Norman Lewis", level: "Must Have", rating: 5 },
                    { title: "High School English Grammar", author: "Wren & Martin", level: "Recommended", rating: 4 }
                ],
                "Logical Reasoning": [
                    { title: "A Modern Approach to Verbal & Non-Verbal Reasoning", author: "R.S. Aggarwal", level: "Must Have", rating: 5 },
                    { title: "Logical Reasoning", author: "Arun Sharma", level: "Advanced", rating: 4 }
                ]
            }
        },
        "Technical": {
            name: "Technical Interviews (IT, Engineering)",
            subjects: {
                "Programming": [
                    { title: "Cracking the Coding Interview", author: "Gayle Laakmann McDowell", level: "Must Have", rating: 5 },
                    { title: "Introduction to Algorithms", author: "CLRS", level: "Advanced", rating: 5 },
                    { title: "Data Structures and Algorithms", author: "Narasimha Karumanchi", level: "Recommended", rating: 4 }
                ],
                "System Design": [
                    { title: "Designing Data-Intensive Applications", author: "Martin Kleppmann", level: "Advanced", rating: 5 },
                    { title: "System Design Interview", author: "Alex Xu", level: "Must Have", rating: 5 }
                ],
                "Core Subjects": [
                    { title: "Operating System Concepts", author: "Silberschatz", level: "Recommended", rating: 4 },
                    { title: "Computer Networks", author: "Tanenbaum", level: "Recommended", rating: 4 },
                    { title: "Database System Concepts", author: "Korth", level: "Advanced", rating: 4 }
                ]
            }
        }
    };

    const getLevelColor = (level) => {
        switch(level) {
            case "Must Have": return "danger";
            case "Recommended": return "warning";
            case "Advanced": return "info";
            case "Reference": return "secondary";
            default: return "primary";
        }
    };

    const filteredResources = () => {
        if (!searchQuery) return examResources[selectedExam];
        
        const filtered = { ...examResources[selectedExam], subjects: {} };
        Object.keys(examResources[selectedExam].subjects).forEach(subject => {
            const books = examResources[selectedExam].subjects[subject].filter(book =>
                book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                book.author.toLowerCase().includes(searchQuery.toLowerCase())
            );
            if (books.length > 0) {
                filtered.subjects[subject] = books;
            }
        });
        return filtered;
    };

    const resources = filteredResources();

    return (
        <Container className="my-5">
            <div className="mb-4">
                <h2 className="mb-1">Study Resources</h2>
                <p className="text-muted mb-0">Recommended books and materials for competitive exams</p>
            </div>

            <Row className="g-4 mb-4">
                <Col md={6}>
                    <Form.Group>
                        <Form.Label className="fw-bold">Select Exam</Form.Label>
                        <Form.Select 
                            size="lg"
                            value={selectedExam} 
                            onChange={(e) => setSelectedExam(e.target.value)}
                        >
                            {Object.keys(examResources).map(exam => (
                                <option key={exam} value={exam}>{examResources[exam].name}</option>
                            ))}
                        </Form.Select>
                    </Form.Group>
                </Col>
                <Col md={6}>
                    <Form.Group>
                        <Form.Label className="fw-bold">Search Books</Form.Label>
                        <Form.Control
                            size="lg"
                            type="text"
                            placeholder="Search by title or author..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </Form.Group>
                </Col>
            </Row>

            <Card className="border-0 shadow-sm mb-4">
                <Card.Body className="p-4">
                    <h4 className="mb-3">{resources.name}</h4>
                    <div className="d-flex gap-2 mb-3">
                        <Badge bg="danger">Must Have</Badge>
                        <Badge bg="warning">Recommended</Badge>
                        <Badge bg="info">Advanced</Badge>
                        <Badge bg="secondary">Reference</Badge>
                    </div>
                </Card.Body>
            </Card>

            <Accordion defaultActiveKey="0">
                {Object.keys(resources.subjects).map((subject, index) => (
                    <Accordion.Item eventKey={index.toString()} key={subject}>
                        <Accordion.Header>
                            <strong>{subject}</strong>
                            <Badge bg="primary" className="ms-2">{resources.subjects[subject].length} books</Badge>
                        </Accordion.Header>
                        <Accordion.Body>
                            <Row className="g-3">
                                {resources.subjects[subject].map((book, bookIndex) => (
                                    <Col md={6} lg={4} key={bookIndex}>
                                        <Card className="h-100 border-0 shadow-sm hover-card">
                                            <Card.Body>
                                                <div className="d-flex justify-content-between align-items-start mb-2">
                                                    <Badge bg={getLevelColor(book.level)} className="mb-2">
                                                        {book.level}
                                                    </Badge>
                                                    <div className="text-warning">
                                                        {[...Array(book.rating)].map((_, i) => (
                                                            <i key={i} className="bi bi-star-fill"></i>
                                                        ))}
                                                    </div>
                                                </div>
                                                <h6 className="mb-2">{book.title}</h6>
                                                <p className="text-muted mb-2 small">
                                                    <i className="bi bi-person"></i> {book.author}
                                                </p>
                                                <div className="mt-3 pt-2 border-top">
                                                    <small className="text-muted d-block mb-2">
                                                        <i className="bi bi-info-circle"></i> Where to find:
                                                    </small>
                                                    <div className="d-flex flex-wrap gap-1">
                                                        <Badge bg="light" text="dark" className="px-2 py-1">
                                                            <i className="bi bi-shop"></i> Bookstores
                                                        </Badge>
                                                        <Badge bg="light" text="dark" className="px-2 py-1">
                                                            <i className="bi bi-cart"></i> Amazon
                                                        </Badge>
                                                        <Badge bg="light" text="dark" className="px-2 py-1">
                                                            <i className="bi bi-book"></i> Library
                                                        </Badge>
                                                    </div>
                                                </div>
                                            </Card.Body>
                                        </Card>
                                    </Col>
                                ))}
                            </Row>
                        </Accordion.Body>
                    </Accordion.Item>
                ))}
            </Accordion>

            <Card className="border-0 shadow-sm mt-4" style={{background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"}}>
                <Card.Body className="text-white text-center py-4">
                    <i className="bi bi-lightbulb-fill" style={{fontSize: "2.5rem", opacity: 0.9}}></i>
                    <h4 className="mt-3 mb-2">Study Tips & Legal Notice</h4>
                    <p className="mb-2 opacity-75">
                        Focus on "Must Have" books first, then move to "Recommended" and "Advanced" materials. 
                        Consistency is more important than quantity!
                    </p>
                    <hr className="my-3 opacity-50" />
                    <p className="mb-0 small opacity-75">
                        <i className="bi bi-exclamation-triangle"></i> Please purchase original books from authorized sellers or borrow from libraries. 
                        Avoid pirated content and support authors and publishers.
                    </p>
                </Card.Body>
            </Card>

            <Row className="mt-4 g-3">
                <Col md={4}>
                    <Card className="border-0 shadow-sm h-100">
                        <Card.Body className="text-center">
                            <i className="bi bi-shop text-primary" style={{fontSize: "2.5rem"}}></i>
                            <h5 className="mt-3 mb-2">Buy Original Books</h5>
                            <p className="text-muted small mb-0">
                                Purchase from authorized bookstores, Amazon, Flipkart, or publisher websites
                            </p>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={4}>
                    <Card className="border-0 shadow-sm h-100">
                        <Card.Body className="text-center">
                            <i className="bi bi-building text-success" style={{fontSize: "2.5rem"}}></i>
                            <h5 className="mt-3 mb-2">Visit Libraries</h5>
                            <p className="text-muted small mb-0">
                                Access books for free at public libraries, college libraries, or digital libraries
                            </p>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={4}>
                    <Card className="border-0 shadow-sm h-100">
                        <Card.Body className="text-center">
                            <i className="bi bi-book text-info" style={{fontSize: "2.5rem"}}></i>
                            <h5 className="mt-3 mb-2">E-Books & PDFs</h5>
                            <p className="text-muted small mb-0">
                                Many publishers offer legal e-book versions. Check official websites for digital copies
                            </p>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}

export default Resources;
