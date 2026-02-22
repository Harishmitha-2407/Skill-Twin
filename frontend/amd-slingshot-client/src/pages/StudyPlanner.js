import React, { useState, useEffect } from "react";
import { Container, Row, Col, Card, Form, Button, Table, Badge, Modal } from "react-bootstrap";

function StudyPlanner({ user }) {
    const [subject, setSubject] = useState("");
    const [hours, setHours] = useState("");
    const [priority, setPriority] = useState("medium");
    const [date, setDate] = useState("");
    const [notes, setNotes] = useState("");
    const [tasks, setTasks] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [editingTask, setEditingTask] = useState(null);

    useEffect(() => {
        const savedTasks = localStorage.getItem("userStudyTasks");
        if (savedTasks) {
            setTasks(JSON.parse(savedTasks));
        }
    }, []);

    const saveToLocalStorage = (updatedTasks) => {
        localStorage.setItem("userStudyTasks", JSON.stringify(updatedTasks));
    };

    const addTask = (e) => {
        e.preventDefault();
        const newTask = {
            id: Date.now(),
            subject,
            hours: Number(hours),
            priority,
            date: date || new Date().toISOString().split('T')[0],
            notes,
            completed: false,
            createdAt: new Date().toISOString()
        };
        const updatedTasks = [...tasks, newTask];
        setTasks(updatedTasks);
        saveToLocalStorage(updatedTasks);
        resetForm();
    };

    const resetForm = () => {
        setSubject("");
        setHours("");
        setPriority("medium");
        setDate("");
        setNotes("");
        setShowModal(false);
        setEditingTask(null);
    };

    const toggleComplete = (id) => {
        const updatedTasks = tasks.map(task => 
            task.id === id ? { ...task, completed: !task.completed } : task
        );
        setTasks(updatedTasks);
        saveToLocalStorage(updatedTasks);
    };

    const deleteTask = (id) => {
        const updatedTasks = tasks.filter(task => task.id !== id);
        setTasks(updatedTasks);
        saveToLocalStorage(updatedTasks);
    };

    const editTask = (task) => {
        setEditingTask(task);
        setSubject(task.subject);
        setHours(task.hours.toString());
        setPriority(task.priority);
        setDate(task.date);
        setNotes(task.notes || "");
        setShowModal(true);
    };

    const updateTask = (e) => {
        e.preventDefault();
        const updatedTasks = tasks.map(task =>
            task.id === editingTask.id
                ? { ...task, subject, hours: Number(hours), priority, date, notes }
                : task
        );
        setTasks(updatedTasks);
        saveToLocalStorage(updatedTasks);
        resetForm();
    };

    const getPriorityBadge = (priority) => {
        const variants = { high: "danger", medium: "warning", low: "info" };
        return <Badge bg={variants[priority]}>{priority.toUpperCase()}</Badge>;
    };

    const getTodayTasks = () => {
        const today = new Date().toISOString().split('T')[0];
        return tasks.filter(task => task.date === today && !task.completed);
    };

    const getUpcomingTasks = () => {
        const today = new Date().toISOString().split('T')[0];
        return tasks.filter(task => task.date > today && !task.completed);
    };

    return (
        <Container className="my-5">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>Study Planner</h2>
                <Button variant="primary" onClick={() => setShowModal(true)}>
                    <i className="bi bi-plus-circle"></i> Add Study Task
                </Button>
            </div>
            
            <Row className="g-4 mb-4">
                <Col md={4}>
                    <Card className="shadow border-primary">
                        <Card.Body className="text-center">
                            <h1 className="display-4 text-primary">{getTodayTasks().length}</h1>
                            <p className="text-muted mb-0">Tasks Today</p>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={4}>
                    <Card className="shadow border-success">
                        <Card.Body className="text-center">
                            <h1 className="display-4 text-success">{tasks.filter(t => t.completed).length}</h1>
                            <p className="text-muted mb-0">Completed</p>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={4}>
                    <Card className="shadow border-warning">
                        <Card.Body className="text-center">
                            <h1 className="display-4 text-warning">{tasks.reduce((sum, t) => sum + t.hours, 0).toFixed(1)}</h1>
                            <p className="text-muted mb-0">Total Hours Planned</p>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            <Row className="g-4">
                <Col lg={12}>
                    <Card className="shadow">
                        <Card.Header className="bg-light">
                            <h5 className="mb-0"><i className="bi bi-list-check"></i> All Study Tasks</h5>
                        </Card.Header>
                        <Card.Body>
                            {tasks.length === 0 ? (
                                <div className="text-center text-muted py-5">
                                    <i className="bi bi-inbox" style={{fontSize: "3rem"}}></i>
                                    <p className="mt-3">No tasks yet. Click "Add Study Task" to create your first task!</p>
                                </div>
                            ) : (
                                <Table responsive hover>
                                    <thead>
                                        <tr>
                                            <th>Status</th>
                                            <th>Subject</th>
                                            <th>Date</th>
                                            <th>Hours</th>
                                            <th>Priority</th>
                                            <th>Notes</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {tasks.map(task => (
                                            <tr key={task.id} className={task.completed ? "table-secondary" : ""}>
                                                <td>
                                                    <Form.Check
                                                        type="checkbox"
                                                        checked={task.completed}
                                                        onChange={() => toggleComplete(task.id)}
                                                    />
                                                </td>
                                                <td className={task.completed ? "text-decoration-line-through" : ""}>
                                                    {task.subject}
                                                </td>
                                                <td>{new Date(task.date).toLocaleDateString()}</td>
                                                <td>{task.hours}h</td>
                                                <td>{getPriorityBadge(task.priority)}</td>
                                                <td>
                                                    <small className="text-muted">
                                                        {task.notes ? task.notes.substring(0, 30) + (task.notes.length > 30 ? "..." : "") : "-"}
                                                    </small>
                                                </td>
                                                <td>
                                                    <Button
                                                        variant="outline-primary"
                                                        size="sm"
                                                        className="me-2"
                                                        onClick={() => editTask(task)}
                                                    >
                                                        <i className="bi bi-pencil"></i>
                                                    </Button>
                                                    <Button
                                                        variant="outline-danger"
                                                        size="sm"
                                                        onClick={() => deleteTask(task.id)}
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

            {/* Add/Edit Task Modal */}
            <Modal show={showModal} onHide={resetForm} centered size="lg">
                <Modal.Header closeButton>
                    <Modal.Title>{editingTask ? "Edit Study Task" : "Add New Study Task"}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form onSubmit={editingTask ? updateTask : addTask}>
                        <Row>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Subject</Form.Label>
                                    <Form.Control
                                        type="text"
                                        placeholder="e.g., Mathematics"
                                        value={subject}
                                        onChange={(e) => setSubject(e.target.value)}
                                        required
                                    />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Study Hours</Form.Label>
                                    <Form.Control
                                        type="number"
                                        step="0.5"
                                        placeholder="e.g., 2.5"
                                        value={hours}
                                        onChange={(e) => setHours(e.target.value)}
                                        required
                                        min="0.5"
                                    />
                                </Form.Group>
                            </Col>
                        </Row>

                        <Row>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Priority</Form.Label>
                                    <Form.Select value={priority} onChange={(e) => setPriority(e.target.value)}>
                                        <option value="low">Low</option>
                                        <option value="medium">Medium</option>
                                        <option value="high">High</option>
                                    </Form.Select>
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Date</Form.Label>
                                    <Form.Control
                                        type="date"
                                        value={date}
                                        onChange={(e) => setDate(e.target.value)}
                                        required
                                    />
                                </Form.Group>
                            </Col>
                        </Row>

                        <Form.Group className="mb-3">
                            <Form.Label>Notes (Optional)</Form.Label>
                            <Form.Control
                                as="textarea"
                                rows={3}
                                placeholder="Add any additional notes or topics to cover..."
                                value={notes}
                                onChange={(e) => setNotes(e.target.value)}
                            />
                        </Form.Group>

                        <div className="d-flex justify-content-end gap-2">
                            <Button variant="secondary" onClick={resetForm}>
                                Cancel
                            </Button>
                            <Button variant="primary" type="submit">
                                {editingTask ? "Update Task" : "Add Task"}
                            </Button>
                        </div>
                    </Form>
                </Modal.Body>
            </Modal>
        </Container>
    );
}

export default StudyPlanner;
