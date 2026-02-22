import React, { useState, useEffect } from "react";
import { Container, Row, Col, Card, Badge, ListGroup, ProgressBar, Button, Modal, Form } from "react-bootstrap";
import { Link } from "react-router-dom";

function Dashboard({ user }) {
    const [userProfile, setUserProfile] = useState({});
    const [studyTasks, setStudyTasks] = useState([]);
    const [subjects, setSubjects] = useState([]);
    const [weeklyProgress, setWeeklyProgress] = useState([]);
    const [showEditModal, setShowEditModal] = useState(false);
    const [editForm, setEditForm] = useState({});

    useEffect(() => {
        loadDashboardData();
    }, []);

    // Add event listener to reload data when returning to dashboard
    useEffect(() => {
        const handleFocus = () => {
            loadDashboardData();
        };
        
        window.addEventListener('focus', handleFocus);
        return () => window.removeEventListener('focus', handleFocus);
    }, []);

    const loadDashboardData = () => {
        // Load user profile
        const savedUser = localStorage.getItem("user");
        if (savedUser) {
            const profile = JSON.parse(savedUser);
            setUserProfile(profile);
            setEditForm(profile);
        }

        // Load study tasks
        const savedTasks = localStorage.getItem("userStudyTasks");
        if (savedTasks) {
            setStudyTasks(JSON.parse(savedTasks));
        }

        // Load subjects
        const savedSubjects = localStorage.getItem("userSubjects");
        if (savedSubjects) {
            setSubjects(JSON.parse(savedSubjects));
        }

        // Load weekly progress
        const savedWeekly = localStorage.getItem("userWeeklyProgress");
        if (savedWeekly) {
            setWeeklyProgress(JSON.parse(savedWeekly));
        }
    };

    const handleEditProfile = () => {
        setEditForm(userProfile);
        setShowEditModal(true);
    };

    const handleSaveProfile = () => {
        setUserProfile(editForm);
        localStorage.setItem("user", JSON.stringify(editForm));
        setShowEditModal(false);
    };

    const handleFormChange = (field, value) => {
        setEditForm({ ...editForm, [field]: value });
    };

    const daysUntilExam = userProfile.examDate ? 
        Math.ceil((new Date(userProfile.examDate) - new Date()) / (1000 * 60 * 60 * 24)) : 0;

    const totalStudyHours = weeklyProgress.reduce((sum, w) => sum + (w.hours || 0), 0);
    const averageScore = weeklyProgress.length > 0 
        ? (weeklyProgress.reduce((sum, w) => sum + (w.score || 0), 0) / weeklyProgress.length).toFixed(1)
        : 0;
    const completedTasks = studyTasks.filter(t => t.completed).length;
    const pendingTasks = studyTasks.filter(t => !t.completed).length;

    const stats = [
        { 
            title: "Days Until Exam", 
            value: daysUntilExam > 0 ? daysUntilExam : userProfile.examDate ? "Exam Passed" : "Not Set", 
            icon: "calendar-event", 
            color: daysUntilExam <= 7 && daysUntilExam > 0 ? "danger" : "primary" 
        },
        { 
            title: "Total Study Hours", 
            value: totalStudyHours > 0 ? totalStudyHours.toFixed(1) : "0", 
            icon: "clock", 
            color: "success" 
        },
        { 
            title: "Average Score", 
            value: averageScore > 0 ? `${averageScore}%` : "N/A", 
            icon: "graph-up", 
            color: "info" 
        },
        { 
            title: "Tasks Completed", 
            value: `${completedTasks}/${studyTasks.length}`, 
            icon: "check-circle", 
            color: "warning" 
        }
    ];

    const getRecentActivities = () => {
        const activities = [];
        
        // Add recent completed tasks
        const recentCompletedTasks = studyTasks
            .filter(t => t.completed)
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .slice(0, 2);
        
        recentCompletedTasks.forEach(task => {
            activities.push({
                action: `Completed: ${task.subject}`,
                time: getTimeAgo(task.createdAt),
                icon: "check-circle"
            });
        });

        // Add recent weekly progress
        if (weeklyProgress.length > 0) {
            const latestWeek = weeklyProgress[weeklyProgress.length - 1];
            activities.push({
                action: `Added progress for ${latestWeek.week}`,
                time: "Recently",
                icon: "graph-up"
            });
        }

        // Add recent subjects
        if (subjects.length > 0) {
            activities.push({
                action: `Tracking ${subjects.length} subject${subjects.length > 1 ? 's' : ''}`,
                time: "Active",
                icon: "book"
            });
        }

        if (activities.length === 0) {
            activities.push({
                action: "No activities yet",
                time: "Start by adding tasks or tracking progress",
                icon: "info-circle"
            });
        }

        return activities.slice(0, 4);
    };

    const getTimeAgo = (dateString) => {
        if (!dateString) return "Recently";
        const date = new Date(dateString);
        const now = new Date();
        const diffMs = now - date;
        const diffMins = Math.floor(diffMs / 60000);
        const diffHours = Math.floor(diffMs / 3600000);
        const diffDays = Math.floor(diffMs / 86400000);

        if (diffMins < 60) return `${diffMins} min${diffMins !== 1 ? 's' : ''} ago`;
        if (diffHours < 24) return `${diffHours} hour${diffHours !== 1 ? 's' : ''} ago`;
        return `${diffDays} day${diffDays !== 1 ? 's' : ''} ago`;
    };

    const getUpcomingTasks = () => {
        const today = new Date().toISOString().split('T')[0];
        return studyTasks
            .filter(task => !task.completed && task.date >= today)
            .sort((a, b) => new Date(a.date) - new Date(b.date))
            .slice(0, 3);
    };

    const getPriorityBadge = (priority) => {
        const variants = { high: "danger", medium: "warning", low: "info" };
        const labels = { high: "Urgent", medium: "Normal", low: "Low" };
        return <Badge bg={variants[priority]}>{labels[priority]}</Badge>;
    };

    const calculateDailyStreak = () => {
        if (studyTasks.length === 0) return 0;

        // Get all dates where tasks were completed
        const completedDates = studyTasks
            .filter(task => task.completed)
            .map(task => new Date(task.date).toISOString().split('T')[0])
            .sort((a, b) => new Date(b) - new Date(a));

        if (completedDates.length === 0) return 0;

        // Remove duplicates
        const uniqueDates = [...new Set(completedDates)];

        // Check if today or yesterday has activity
        const today = new Date().toISOString().split('T')[0];
        const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
        
        if (uniqueDates[0] !== today && uniqueDates[0] !== yesterday) {
            return 0; // Streak broken
        }

        // Count consecutive days
        let streak = 1;
        let currentDate = new Date(uniqueDates[0]);

        for (let i = 1; i < uniqueDates.length; i++) {
            const prevDate = new Date(currentDate);
            prevDate.setDate(prevDate.getDate() - 1);
            const prevDateStr = prevDate.toISOString().split('T')[0];

            if (uniqueDates[i] === prevDateStr) {
                streak++;
                currentDate = new Date(uniqueDates[i]);
            } else {
                break;
            }
        }

        return streak;
    };

    const dailyStreak = calculateDailyStreak();

    return (
        <Container className="my-5">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="mb-1">Dashboard</h2>
                    <p className="text-muted mb-0">
                        Welcome back, {userProfile.name || user?.name}! 
                        {userProfile.targetExam && ` • Target: ${userProfile.targetExam}`}
                    </p>
                </div>
            </div>
            
            <Row className="g-4 mb-4">
                {stats.map((stat, index) => (
                    <Col md={6} lg={3} key={index}>
                        <Card className={`text-white bg-${stat.color} shadow`}>
                            <Card.Body>
                                <div className="d-flex justify-content-between align-items-center">
                                    <div>
                                        <h6 className="text-uppercase mb-1" style={{fontSize: "0.75rem"}}>{stat.title}</h6>
                                        <h2 className="mb-0">{stat.value}</h2>
                                    </div>
                                    <i className={`bi bi-${stat.icon}`} style={{fontSize: "2.5rem", opacity: 0.5}}></i>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>

            <Row className="g-4 mb-4">
                <Col lg={6}>
                    <Card className="shadow h-100">
                        <Card.Header className="bg-light">
                            <h5 className="mb-0"><i className="bi bi-activity"></i> Recent Activities</h5>
                        </Card.Header>
                        <ListGroup variant="flush">
                            {getRecentActivities().map((activity, index) => (
                                <ListGroup.Item key={index} className="d-flex align-items-center">
                                    <i className={`bi bi-${activity.icon} me-3`} style={{fontSize: "1.5rem", color: "#667eea"}}></i>
                                    <div className="flex-grow-1">
                                        <div>{activity.action}</div>
                                        <small className="text-muted">{activity.time}</small>
                                    </div>
                                </ListGroup.Item>
                            ))}
                        </ListGroup>
                    </Card>
                </Col>

                <Col lg={6}>
                    <Card className="shadow h-100">
                        <Card.Header className="bg-light d-flex justify-content-between align-items-center">
                            <h5 className="mb-0"><i className="bi bi-calendar-check"></i> Upcoming Tasks</h5>
                            <Link to="/study-planner" className="btn btn-sm btn-primary">View All</Link>
                        </Card.Header>
                        {getUpcomingTasks().length === 0 ? (
                            <Card.Body className="text-center text-muted py-5">
                                <i className="bi bi-inbox" style={{fontSize: "2rem"}}></i>
                                <p className="mt-2 mb-0">No upcoming tasks</p>
                                <Link to="/study-planner" className="btn btn-sm btn-outline-primary mt-2">
                                    Add Tasks
                                </Link>
                            </Card.Body>
                        ) : (
                            <ListGroup variant="flush">
                                {getUpcomingTasks().map((task) => (
                                    <ListGroup.Item key={task.id} className="d-flex justify-content-between align-items-center">
                                        <div>
                                            <h6 className="mb-1">{task.subject}</h6>
                                            <small className="text-muted">
                                                <i className="bi bi-calendar"></i> {new Date(task.date).toLocaleDateString()} • {task.hours}h
                                            </small>
                                        </div>
                                        {getPriorityBadge(task.priority)}
                                    </ListGroup.Item>
                                ))}
                            </ListGroup>
                        )}
                    </Card>
                </Col>
            </Row>

            <Row className="g-4 mb-4">
                <Col lg={6}>
                    <Card className="shadow h-100">
                        <Card.Header className="bg-light d-flex justify-content-between align-items-center">
                            <h5 className="mb-0"><i className="bi bi-book"></i> Subject Progress</h5>
                            <Link to="/progress" className="btn btn-sm btn-success">View All</Link>
                        </Card.Header>
                        <Card.Body>
                            {subjects.length === 0 ? (
                                <div className="text-center text-muted py-4">
                                    <i className="bi bi-inbox" style={{fontSize: "2rem"}}></i>
                                    <p className="mt-2 mb-0">No subjects tracked yet</p>
                                    <Link to="/progress" className="btn btn-sm btn-outline-success mt-2">
                                        Add Subjects
                                    </Link>
                                </div>
                            ) : (
                                subjects.slice(0, 4).map((subject) => (
                                    <div key={subject.id} className="mb-3">
                                        <div className="d-flex justify-content-between mb-1">
                                            <small className="fw-bold">{subject.name}</small>
                                            <small className="text-muted">{subject.progress}%</small>
                                        </div>
                                        <ProgressBar 
                                            now={subject.progress} 
                                            variant={subject.color}
                                            style={{height: "10px"}}
                                        />
                                    </div>
                                ))
                            )}
                        </Card.Body>
                    </Card>
                </Col>

                <Col lg={6}>
                    <Card className="shadow h-100">
                        <Card.Header className="bg-light d-flex justify-content-between align-items-center">
                            <h5 className="mb-0"><i className="bi bi-person-badge"></i> Your Profile</h5>
                            <Button variant="outline-primary" size="sm" onClick={handleEditProfile}>
                                <i className="bi bi-pencil"></i> Edit
                            </Button>
                        </Card.Header>
                        <Card.Body>
                            <Row>
                                <Col xs={6} className="mb-3">
                                    <small className="text-muted d-block">Education</small>
                                    <strong>{userProfile.education || "Not set"}</strong>
                                </Col>
                                <Col xs={6} className="mb-3">
                                    <small className="text-muted d-block">Grade/Year</small>
                                    <strong>{userProfile.currentGrade || "Not set"}</strong>
                                </Col>
                                <Col xs={6} className="mb-3">
                                    <small className="text-muted d-block">Target Exam</small>
                                    <strong>{userProfile.targetExam || "Not set"}</strong>
                                </Col>
                                <Col xs={6} className="mb-3">
                                    <small className="text-muted d-block">Exam Date</small>
                                    <strong>
                                        {userProfile.examDate 
                                            ? new Date(userProfile.examDate).toLocaleDateString() 
                                            : "Not set"}
                                    </strong>
                                </Col>
                                <Col xs={6} className="mb-3">
                                    <small className="text-muted d-block">Mastery Level</small>
                                    <strong>{userProfile.currentMasteryLevel || "0"}%</strong>
                                </Col>
                                <Col xs={6} className="mb-3">
                                    <small className="text-muted d-block">Confidence</small>
                                    <strong>{userProfile.confidenceLevel || "0"}%</strong>
                                </Col>
                                <Col xs={6} className="mb-3">
                                    <small className="text-muted d-block">Study Hours/Day</small>
                                    <strong>{userProfile.studyHoursPerDay || "0"}h</strong>
                                </Col>
                                <Col xs={6} className="mb-3">
                                    <small className="text-muted d-block">Learning Style</small>
                                    <strong>{userProfile.learningStyle || "Not set"}</strong>
                                </Col>
                            </Row>
                            {userProfile.subjects && userProfile.subjects.length > 0 && (
                                <div className="mt-2">
                                    <small className="text-muted d-block mb-2">Focus Subjects</small>
                                    <div className="d-flex flex-wrap gap-1">
                                        {userProfile.subjects.map((subject, index) => (
                                            <Badge key={index} bg="secondary" className="px-2 py-1">
                                                {subject}
                                            </Badge>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            <Row className="g-4">
                <Col>
                    <Card className="shadow">
                        <Card.Header className="bg-light">
                            <h5 className="mb-0"><i className="bi bi-lightbulb"></i> Quick Insights</h5>
                        </Card.Header>
                        <Card.Body>
                            <Row>
                                <Col md={4} lg={2}>
                                    <div className="text-center p-3">
                                        <i className={`bi bi-fire ${dailyStreak > 0 ? 'text-danger' : 'text-muted'}`} style={{fontSize: "2rem"}}></i>
                                        <h6 className="mt-2">Daily Streak</h6>
                                        <p className="text-muted mb-0">
                                            {dailyStreak} day{dailyStreak !== 1 ? 's' : ''}
                                        </p>
                                    </div>
                                </Col>
                                <Col md={4} lg={2}>
                                    <div className="text-center p-3">
                                        <i className={`bi bi-${weeklyProgress.length > 1 && weeklyProgress[weeklyProgress.length - 1]?.score > weeklyProgress[weeklyProgress.length - 2]?.score ? 'arrow-up-circle text-success' : 'arrow-right-circle text-info'}`} style={{fontSize: "2rem"}}></i>
                                        <h6 className="mt-2">Performance</h6>
                                        <p className="text-muted mb-0">
                                            {weeklyProgress.length > 1 
                                                ? `${weeklyProgress[weeklyProgress.length - 1]?.score > weeklyProgress[weeklyProgress.length - 2]?.score ? '+' : ''}${(weeklyProgress[weeklyProgress.length - 1]?.score - weeklyProgress[weeklyProgress.length - 2]?.score).toFixed(0)}%`
                                                : "Track weekly"}
                                        </p>
                                    </div>
                                </Col>
                                <Col md={4} lg={2}>
                                    <div className="text-center p-3">
                                        <i className="bi bi-check-circle text-primary" style={{fontSize: "2rem"}}></i>
                                        <h6 className="mt-2">Completion</h6>
                                        <p className="text-muted mb-0">
                                            {studyTasks.length > 0 
                                                ? `${((completedTasks / studyTasks.length) * 100).toFixed(0)}%`
                                                : "No tasks"}
                                        </p>
                                    </div>
                                </Col>
                                <Col md={4} lg={2}>
                                    <div className="text-center p-3">
                                        <i className="bi bi-star text-warning" style={{fontSize: "2rem"}}></i>
                                        <h6 className="mt-2">Top Subject</h6>
                                        <p className="text-muted mb-0">
                                            {subjects.length > 0 
                                                ? subjects.reduce((max, s) => s.progress > max.progress ? s : max, subjects[0]).name
                                                : "Not tracked"}
                                        </p>
                                    </div>
                                </Col>
                                <Col md={4} lg={2}>
                                    <div className="text-center p-3">
                                        <i className="bi bi-calendar-week text-danger" style={{fontSize: "2rem"}}></i>
                                        <h6 className="mt-2">Pending</h6>
                                        <p className="text-muted mb-0">{pendingTasks} task{pendingTasks !== 1 ? 's' : ''}</p>
                                    </div>
                                </Col>
                                <Col md={4} lg={2}>
                                    <div className="text-center p-3">
                                        <i className="bi bi-trophy text-success" style={{fontSize: "2rem"}}></i>
                                        <h6 className="mt-2">Total Hours</h6>
                                        <p className="text-muted mb-0">{totalStudyHours.toFixed(0)}h</p>
                                    </div>
                                </Col>
                            </Row>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            {/* Edit Profile Modal */}
            <Modal show={showEditModal} onHide={() => setShowEditModal(false)} centered size="lg">
                <Modal.Header closeButton>
                    <Modal.Title><i className="bi bi-person-badge"></i> Edit Profile</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form>
                        <Row>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Education Level</Form.Label>
                                    <Form.Select
                                        value={editForm.education || ""}
                                        onChange={(e) => handleFormChange("education", e.target.value)}
                                    >
                                        <option value="">Select...</option>
                                        <option value="High School">High School</option>
                                        <option value="Undergraduate">Undergraduate</option>
                                        <option value="Graduate">Graduate</option>
                                        <option value="Professional">Professional</option>
                                    </Form.Select>
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Grade/Year</Form.Label>
                                    <Form.Control
                                        type="text"
                                        placeholder="e.g., 12th Grade, 2nd Year"
                                        value={editForm.currentGrade || ""}
                                        onChange={(e) => handleFormChange("currentGrade", e.target.value)}
                                    />
                                </Form.Group>
                            </Col>
                        </Row>

                        <Row>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Target Exam</Form.Label>
                                    <Form.Control
                                        type="text"
                                        placeholder="e.g., SAT, JEE, NEET"
                                        value={editForm.targetExam || ""}
                                        onChange={(e) => handleFormChange("targetExam", e.target.value)}
                                    />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Exam Date</Form.Label>
                                    <Form.Control
                                        type="date"
                                        value={editForm.examDate || ""}
                                        onChange={(e) => handleFormChange("examDate", e.target.value)}
                                    />
                                </Form.Group>
                            </Col>
                        </Row>

                        <Row>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Current Mastery Level (%)</Form.Label>
                                    <Form.Control
                                        type="number"
                                        min="0"
                                        max="100"
                                        value={editForm.currentMasteryLevel || ""}
                                        onChange={(e) => handleFormChange("currentMasteryLevel", e.target.value)}
                                    />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Confidence Level (%)</Form.Label>
                                    <Form.Control
                                        type="number"
                                        min="0"
                                        max="100"
                                        value={editForm.confidenceLevel || ""}
                                        onChange={(e) => handleFormChange("confidenceLevel", e.target.value)}
                                    />
                                </Form.Group>
                            </Col>
                        </Row>

                        <Row>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Study Hours Per Day</Form.Label>
                                    <Form.Control
                                        type="number"
                                        min="0"
                                        max="24"
                                        step="0.5"
                                        value={editForm.studyHoursPerDay || ""}
                                        onChange={(e) => handleFormChange("studyHoursPerDay", e.target.value)}
                                    />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Learning Style</Form.Label>
                                    <Form.Select
                                        value={editForm.learningStyle || ""}
                                        onChange={(e) => handleFormChange("learningStyle", e.target.value)}
                                    >
                                        <option value="">Select...</option>
                                        <option value="Visual">Visual</option>
                                        <option value="Auditory">Auditory</option>
                                        <option value="Reading/Writing">Reading/Writing</option>
                                        <option value="Kinesthetic">Kinesthetic</option>
                                    </Form.Select>
                                </Form.Group>
                            </Col>
                        </Row>

                        <Form.Group className="mb-3">
                            <Form.Label>Study Goal</Form.Label>
                            <Form.Control
                                as="textarea"
                                rows={2}
                                placeholder="What do you want to achieve?"
                                value={editForm.studyGoal || ""}
                                onChange={(e) => handleFormChange("studyGoal", e.target.value)}
                            />
                        </Form.Group>
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowEditModal(false)}>
                        Cancel
                    </Button>
                    <Button variant="primary" onClick={handleSaveProfile}>
                        <i className="bi bi-check-circle"></i> Save Changes
                    </Button>
                </Modal.Footer>
            </Modal>
        </Container>
    );
}

export default Dashboard;
