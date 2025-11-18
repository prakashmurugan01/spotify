// src/components/Login.jsx
import React from "react";
import { Form, Button, Container, Card } from "react-bootstrap";

const Login = () => {
    return (
        <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: "80vh" }}>
            <Card style={{ width: "400px", padding: "20px" }} className="shadow-lg rounded-4">
                <h3 className="text-center mb-4">Login</h3>
                <Form>
                    <Form.Group className="mb-3">
                        <Form.Label>Email address</Form.Label>
                        <Form.Control type="email" placeholder="Enter email" />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Password</Form.Label>
                        <Form.Control type="password" placeholder="Password" />
                    </Form.Group>

                    <Button variant="success" type="submit" className="w-100">
                        Log In
                    </Button>
                </Form>
            </Card>
        </Container>
    );
};

export default Login;
