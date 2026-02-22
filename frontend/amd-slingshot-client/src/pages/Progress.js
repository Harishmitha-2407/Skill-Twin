import React, { useState, useEffect } from "react";
import { Container, Row, Col, Card, ProgressBar, Table, Button, Modal, Form, Badge } from "react-bootstrap";

function Progress({ user }) {
    const [subjects, setSubjects] = useState([]);
    const [weeklyProgress, setWeeklyProgress] = useState([]);
    const [showSubjectModal, setShowSubjectModal] = useState(false);
    const [showWeeklyModal, setShowWeeklyModal] = useState(false);
    const [newSubject, setNewSubject] = useState({ name: "", progress: 0, color: "primary" });
    const [newWeekly, setNewWeekly] = useState({ week: "", hours: "", score: "" });

    const colors = ["primary", "success", "info", "warning", "danger"];

    useEffect(() => {
        const savedSubjects = localStorage.getItem("userSubjects");
        const savedWeekly = localStorage.getItem("userWeeklyProgress");

        if (savedSubjects) setSubjects(JSON.parse(savedSubjects));
        if (savedWeekly) setWeeklyProgress(JSON.parse(savedWeekly));
    }, []);

    const saveToLocalStorage = (key, data) => {
        localStorage.setItem(key, JSON.stringify(data));
    };

    const handleAddSubject = () => {
        if (newSubject.name && newSubject.progress >= 0) {
            const updatedSubjects = [...subjects, { ...newSubject, id: Date.now() }];
            setSubjects(updatedSubjects);
            saveToLocalStorage("userSubjects", updatedSubjects);
            setNewSubject({ name: "", progress: 0, color: "primary" });
            setShowSubjectModal(false);
        }
    };

    const handleDeleteSubject = (id) => {
        const updatedSubjects = subjects.filter(s => s.id !== id);
        setSubjects(updatedSubjects);
        saveToLocalStorage("userSubjects", updatedSubjects);
    };

    const handleUpdateSubjectProgress = (id, newProgress) => {
        const updatedSubjects = subjects.map(s => 
            s.id === id ? { ...s, progress: parseInt(newProgress) } : s
        );
        setSubjects(updatedSubjects);
        saveToLocalStorage("userSubjects", updatedSubjects);
    };

    const handleAddWeekly = () => {
        if (newWeekly.week && newWeekly.hours && newWeekly.score) {
            const updatedWeekly = [...weeklyProgress, { 
                ...newWeekly, 
                id: Date.now(),
                hours: parseFloat(newWeekly.hours),
                score: parseInt(newWeekly.score)
            }];
            setWeeklyProgress(updatedWeekly);
            saveToLocalStorage("userWeeklyProgress", updatedWeekly);
            setNewWeekly({ week: "", hours: "", score: "" });
            setShowWeeklyModal(false);
        }
    };

    const handleDeleteWeekly = (id) => {
        const updatedWeekly = weeklyProgress.filter(w => w.id !== id);
        setWeeklyProgress(updatedWeekly);
        saveToLocalStorage("userWeeklyProgress", updatedWeekly);
    };

    const calculateDailyStreak = () => {
        // Get completed tasks from localStorage
        const savedTasks = localStorage.getItem("userStudyTasks");
        if (!savedTasks) return 0;

        const allTasks = JSON.parse(savedTasks);
        const completedDates = allTasks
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

    const getCompletedTasksCount = () => {
        const savedTasks = localStorage.getItem("userStudyTasks");
        if (!savedTasks) return 0;
        const allTasks = JSON.parse(savedTasks);
        return allTasks.filter(task => task.completed).length;
    };

    const totalHours = weeklyProgress.reduce((sum, w) => sum + w.hours, 0);
    const avgScore = weeklyProgress.length > 0 
        ? (weeklyProgress.reduce((sum, w) => sum + w.score, 0) / weeklyProgress.length).toFixed(1) 
        : 0;
    const completedSubjects = subjects.filter(s => s.progress >= 100).length;

    return (
        <Container className="my-5">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="mb-1">Progress Tracking</h2>
                    <p className="text-muted mb-0">Monitor your learning journey and unlock achievements</p>
                </div>
                <div className="d-flex gap-2">
                    <Badge bg="danger" className="px-3 py-2 d-flex align-items-center gap-2">
                        <i className="bi bi-fire" style={{fontSize: "1.2rem"}}></i>
                        <div className="text-start">
                            <div style={{fontSize: "1.1rem", fontWeight: "bold"}}>{calculateDailyStreak()}</div>
                            <small style={{fontSize: "0.7rem", opacity: 0.9}}>Day Streak</small>
                        </div>
                    </Badge>
                    <Badge bg="success" className="px-3 py-2 d-flex align-items-center gap-2">
                        <i className="bi bi-check-circle-fill" style={{fontSize: "1.2rem"}}></i>
                        <div className="text-start">
                            <div style={{fontSize: "1.1rem", fontWeight: "bold"}}>{getCompletedTasksCount()}</div>
                            <small style={{fontSize: "0.7rem", opacity: 0.9}}>Tasks Done</small>
                        </div>
                    </Badge>
                    <Badge bg="primary" className="px-3 py-2 d-flex align-items-center gap-2">
                        <i className="bi bi-trophy-fill" style={{fontSize: "1.2rem"}}></i>
                        <div className="text-start">
                            <div style={{fontSize: "1.1rem", fontWeight: "bold"}}>{completedSubjects}</div>
                            <small style={{fontSize: "0.7rem", opacity: 0.9}}>Mastered</small>
                        </div>
                    </Badge>
                </div>
            </div>

            {/* Stats Overview */}
            <Row className="g-3 mb-4">
                <Col md={3}>
                    <Card className="border-0 shadow-sm">
                        <Card.Body className="text-center">
                            <i className="bi bi-clock-history text-primary" style={{fontSize: "2rem"}}></i>
                            <h3 className="mt-2 mb-0">{totalHours.toFixed(0)}h</h3>
                            <small className="text-muted">Total Study Hours</small>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={3}>
                    <Card className="border-0 shadow-sm">
                        <Card.Body className="text-center">
                            <i className="bi bi-graph-up text-success" style={{fontSize: "2rem"}}></i>
                            <h3 className="mt-2 mb-0">{avgScore}%</h3>
                            <small className="text-muted">Average Score</small>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={3}>
                    <Card className="border-0 shadow-sm">
                        <Card.Body className="text-center">
                            <i className="bi bi-book text-info" style={{fontSize: "2rem"}}></i>
                            <h3 className="mt-2 mb-0">{subjects.length}</h3>
                            <small className="text-muted">Subjects Tracked</small>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={3}>
                    <Card className="border-0 shadow-sm">
                        <Card.Body className="text-center">
                            <i className="bi bi-calendar-week text-warning" style={{fontSize: "2rem"}}></i>
                            <h3 className="mt-2 mb-0">{weeklyProgress.length}</h3>
                            <small className="text-muted">Weeks Logged</small>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            <Row className="g-4 mb-4">
                <Col lg={12}>
                    <Card className="border-0 shadow-sm">
                        <Card.Header className="bg-white border-0 py-3">
                            <h5 className="mb-0"><i className="bi bi-award text-warning"></i> Achievements</h5>
                        </Card.Header>
                        <Card.Body className="p-4">
                            {/* Daily Streak */}
                            <div className="mb-4">
                                <div className="achievement-category-title">
                                    <i className="bi bi-fire text-danger"></i> Daily Streak
                                </div>
                                <Row className="g-3">
                                    {[7, 25, 50, 100].map(days => (
                                        <Col xs={6} sm={4} md={3} lg={3} key={days}>
                                            <div className={`achievement-badge ${calculateDailyStreak() >= days ? 'unlocked' : 'locked'} p-3 text-center`}>
                                                <div className="badge-icon-wrapper">
                                                    <i className="bi bi-fire" style={{fontSize: "2rem"}}></i>
                                                </div>
                                                <strong className="d-block mb-1">{days} Days</strong>
                                                <div className="progress-mini mb-2">
                                                    <div 
                                                        className="progress-bar bg-danger" 
                                                        style={{width: `${Math.min((calculateDailyStreak() / days) * 100, 100)}%`}}
                                                    ></div>
                                                </div>
                                                <small className="text-muted">{calculateDailyStreak()}/{days}</small>
                                            </div>
                                        </Col>
                                    ))}
                                </Row>
                            </div>

                            {/* Study Hours */}
                            <div className="mb-4">
                                <div className="achievement-category-title">
                                    <i className="bi bi-clock text-info"></i> Study Hours
                                </div>
                                <Row className="g-3">
                                    {[25, 50, 100].map(hours => (
                                        <Col xs={6} sm={4} md={4} lg={4} key={hours}>
                                            <div className={`achievement-badge ${totalHours >= hours ? 'unlocked' : 'locked'} p-3 text-center`}>
                                                <div className="badge-icon-wrapper">
                                                    <i className="bi bi-clock-fill" style={{fontSize: "2rem"}}></i>
                                                </div>
                                                <strong className="d-block mb-1">{hours}h</strong>
                                                <div className="progress-mini mb-2">
                                                    <div 
                                                        className="progress-bar bg-info" 
                                                        style={{width: `${Math.min((totalHours / hours) * 100, 100)}%`}}
                                                    ></div>
                                                </div>
                                                <small className="text-muted">{totalHours.toFixed(0)}/{hours}</small>
                                            </div>
                                        </Col>
                                    ))}
                                </Row>
                            </div>

                            {/* High Scores */}
                            <div className="mb-4">
                                <div className="achievement-category-title">
                                    <i className="bi bi-star text-warning"></i> High Scores
                                </div>
                                <Row className="g-3">
                                    {[{score: 75, icon: "star"}, {score: 90, icon: "star-fill"}, {score: 95, icon: "trophy-fill"}].map(item => {
                                        const maxScore = weeklyProgress.length > 0 ? Math.max(...weeklyProgress.map(w => w.score)) : 0;
                                        return (
                                            <Col xs={6} sm={4} md={4} lg={4} key={item.score}>
                                                <div className={`achievement-badge ${maxScore >= item.score ? 'unlocked' : 'locked'} p-3 text-center`}>
                                                    <div className="badge-icon-wrapper">
                                                        <i className={`bi bi-${item.icon}`} style={{fontSize: "2rem"}}></i>
                                                    </div>
                                                    <strong className="d-block mb-1">{item.score}%</strong>
                                                    <div className="progress-mini mb-2">
                                                        <div 
                                                            className="progress-bar bg-warning" 
                                                            style={{width: `${Math.min((maxScore / item.score) * 100, 100)}%`}}
                                                        ></div>
                                                    </div>
                                                    <small className="text-muted">{maxScore}/{item.score}</small>
                                                </div>
                                            </Col>
                                        );
                                    })}
                                </Row>
                            </div>

                            {/* Subject Mastery */}
                            <div>
                                <div className="achievement-category-title">
                                    <i className="bi bi-mortarboard text-success"></i> Subject Mastery
                                </div>
                                <Row className="g-3">
                                    {[{count: 1, icon: "book"}, {count: 3, icon: "book-fill"}, {count: 5, icon: "mortarboard-fill"}].map(item => (
                                        <Col xs={6} sm={4} md={4} lg={4} key={item.count}>
                                            <div className={`achievement-badge ${completedSubjects >= item.count ? 'unlocked' : 'locked'} p-3 text-center`}>
                                                <div className="badge-icon-wrapper">
                                                    <i className={`bi bi-${item.icon}`} style={{fontSize: "2rem"}}></i>
                                                </div>
                                                <strong className="d-block mb-1">{item.count} Subject{item.count > 1 ? 's' : ''}</strong>
                                                <div className="progress-mini mb-2">
                                                    <div 
                                                        className="progress-bar bg-success" 
                                                        style={{width: `${Math.min((completedSubjects / item.count) * 100, 100)}%`}}
                                                    ></div>
                                                </div>
                                                <small className="text-muted">{completedSubjects}/{item.count}</small>
                                            </div>
                                        </Col>
                                    ))}
                                </Row>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            <Row className="g-4 mb-4">
                <Col lg={12}>
                    <Card className="border-0 shadow-sm">
                        <Card.Header className="bg-white border-0 d-flex justify-content-between align-items-center py-3">
                            <h5 className="mb-0"><i className="bi bi-bar-chart-line text-primary"></i> Subject Progress</h5>
                            <Button variant="primary" size="sm" onClick={() => setShowSubjectModal(true)}>
                                <i className="bi bi-plus-circle"></i> Add Subject
                            </Button>
                        </Card.Header>
                        <Card.Body className="p-4">
                            {subjects.length === 0 ? (
                                <div className="text-center text-muted py-5">
                                    <i className="bi bi-inbox" style={{fontSize: "3rem", opacity: 0.3}}></i>
                                    <p className="mt-3 mb-0">No subjects added yet</p>
                                    <small>Click "Add Subject" to start tracking your progress!</small>
                                </div>
                            ) : (
                                subjects.map((subject) => (
                                    <div key={subject.id} className="subject-progress-item">
                                        <div className="d-flex justify-content-between align-items-center mb-2">
                                            <div>
                                                <h6 className="mb-0">{subject.name}</h6>
                                                <small className="text-muted">
                                                    {subject.progress < 50 ? "Getting Started" : 
                                                     subject.progress < 75 ? "Making Progress" : 
                                                     subject.progress < 100 ? "Almost There" : "Mastered!"}
                                                </small>
                                            </div>
                                            <div className="d-flex align-items-center gap-2">
                                                <input
                                                    type="number"
                                                    min="0"
                                                    max="100"
                                                    value={subject.progress}
                                                    onChange={(e) => handleUpdateSubjectProgress(subject.id, e.target.value)}
                                                    className="form-control form-control-sm text-center"
                                                    style={{width: "70px"}}
                                                />
                                                <span className="fw-bold" style={{minWidth: "40px"}}>{subject.progress}%</span>
                                                <Button 
                                                    variant="outline-danger" 
                                                    size="sm"
                                                    onClick={() => handleDeleteSubject(subject.id)}
                                                >
                                                    <i className="bi bi-trash"></i>
                                                </Button>
                                            </div>
                                        </div>
                                        <ProgressBar 
                                            now={subject.progress} 
                                            variant={subject.color}
                                            style={{height: "12px", borderRadius: "6px"}}
                                            className="shadow-sm"
                                        />
                                    </div>
                                ))
                            )}
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            <Row className="g-4">
                <Col lg={12}>
                    <Card className="border-0 shadow-sm">
                        <Card.Header className="bg-white border-0 d-flex justify-content-between align-items-center py-3">
                            <h5 className="mb-0"><i className="bi bi-graph-up text-success"></i> Weekly Performance</h5>
                            <Button variant="success" size="sm" onClick={() => setShowWeeklyModal(true)}>
                                <i className="bi bi-plus-circle"></i> Add Week
                            </Button>
                        </Card.Header>
                        <Card.Body className="p-4">
                            {weeklyProgress.length === 0 ? (
                                <div className="text-center text-muted py-5">
                                    <i className="bi bi-calendar-week" style={{fontSize: "3rem", opacity: 0.3}}></i>
                                    <p className="mt-3 mb-0">No weekly data yet</p>
                                    <small>Click "Add Week" to track your weekly progress!</small>
                                </div>
                            ) : (
                                <Table responsive hover className="mb-0">
                                    <thead className="table-light">
                                        <tr>
                                            <th><i className="bi bi-calendar3"></i> Period</th>
                                            <th><i className="bi bi-clock"></i> Study Hours</th>
                                            <th><i className="bi bi-graph-up"></i> Average Score</th>
                                            <th><i className="bi bi-arrow-up-down"></i> Trend</th>
                                            <th className="text-center">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {weeklyProgress.map((week, index) => (
                                            <tr key={week.id} className="weekly-table-row">
                                                <td className="fw-bold">{week.week}</td>
                                                <td>
                                                    <Badge bg="info" className="px-2 py-1">
                                                        {week.hours}h
                                                    </Badge>
                                                </td>
                                                <td>
                                                    <Badge 
                                                        bg={week.score >= 90 ? "success" : week.score >= 75 ? "primary" : "warning"} 
                                                        className="px-2 py-1"
                                                    >
                                                        {week.score}%
                                                    </Badge>
                                                </td>
                                                <td>
                                                    {index > 0 && week.score > weeklyProgress[index - 1].score ? (
                                                        <span className="text-success fw-bold">
                                                            <i className="bi bi-arrow-up-circle-fill"></i> +{week.score - weeklyProgress[index - 1].score}%
                                                        </span>
                                                    ) : index > 0 && week.score < weeklyProgress[index - 1].score ? (
                                                        <span className="text-danger fw-bold">
                                                            <i className="bi bi-arrow-down-circle-fill"></i> {week.score - weeklyProgress[index - 1].score}%
                                                        </span>
                                                    ) : (
                                                        <span className="text-muted">
                                                            <i className="bi bi-dash-circle"></i> First Entry
                                                        </span>
                                                    )}
                                                </td>
                                                <td className="text-center">
                                                    <Button
                                                        variant="outline-danger"
                                                        size="sm"
                                                        onClick={() => handleDeleteWeekly(week.id)}
                                                    >
                                                        <i className="bi bi-trash"></i>
                                                    </Button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </Table>
                            )}
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            {subjects.length > 0 && weeklyProgress.length > 0 && (
                <Row className="mt-4">
                    <Col>
                        <Card className="border-0 shadow-sm" style={{background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"}}>
                            <Card.Body className="text-white text-center py-4">
                                <i className="bi bi-trophy-fill" style={{fontSize: "3rem", opacity: 0.9}}></i>
                                <h3 className="mt-3 mb-2">Keep Up the Great Work!</h3>
                                <p className="mb-0 opacity-75">You've made significant progress. Stay consistent and you'll reach your goals!</p>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            )}

            {/* Modals remain the same */}
            <Modal show={showSubjectModal} onHide={() => setShowSubjectModal(false)} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Add New Subject</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form>
                        <Form.Group className="mb-3">
                            <Form.Label>Subject Name</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="e.g., Mathematics"
                                value={newSubject.name}
                                onChange={(e) => setNewSubject({...newSubject, name: e.target.value})}
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Current Progress (%)</Form.Label>
                            <Form.Control
                                type="number"
                                min="0"
                                max="100"
                                placeholder="0-100"
                                value={newSubject.progress}
                                onChange={(e) => setNewSubject({...newSubject, progress: parseInt(e.target.value) || 0})}
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Color Theme</Form.Label>
                            <Form.Select
                                value={newSubject.color}
                                onChange={(e) => setNewSubject({...newSubject, color: e.target.value})}
                            >
                                {colors.map(color => (
                                    <option key={color} value={color}>{color.charAt(0).toUpperCase() + color.slice(1)}</option>
                                ))}
                            </Form.Select>
                        </Form.Group>
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowSubjectModal(false)}>
                        Cancel
                    </Button>
                    <Button variant="primary" onClick={handleAddSubject}>
                        Add Subject
                    </Button>
                </Modal.Footer>
            </Modal>

            <Modal show={showWeeklyModal} onHide={() => setShowWeeklyModal(false)} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Add Weekly Progress</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form>
                        <Form.Group className="mb-3">
                            <Form.Label>Week/Period</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="e.g., Week 1, Jan 1-7"
                                value={newWeekly.week}
                                onChange={(e) => setNewWeekly({...newWeekly, week: e.target.value})}
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Total Study Hours</Form.Label>
                            <Form.Control
                                type="number"
                                step="0.5"
                                min="0"
                                placeholder="e.g., 25"
                                value={newWeekly.hours}
                                onChange={(e) => setNewWeekly({...newWeekly, hours: e.target.value})}
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Average Score (%)</Form.Label>
                            <Form.Control
                                type="number"
                                min="0"
                                max="100"
                                placeholder="e.g., 85"
                                value={newWeekly.score}
                                onChange={(e) => setNewWeekly({...newWeekly, score: e.target.value})}
                            />
                        </Form.Group>
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowWeeklyModal(false)}>
                        Cancel
                    </Button>
                    <Button variant="success" onClick={handleAddWeekly}>
                        Add Progress
                    </Button>
                </Modal.Footer>
            </Modal>
        </Container>
    );
}

export default Progress;
