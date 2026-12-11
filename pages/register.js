import { useState } from "react";
import { Form, Alert, Button } from "react-bootstrap";
import { useRouter } from "next/router";
import PageHeader from "@/components/PageHeader";
import { registerUser } from "@/lib/authenticate";

export default function Register() {
    const [warning, setWarning] = useState("");
    const [user, setUser] = useState("");
    const [password, setPassword] = useState("");
    const [password2, setPassword2] = useState("");
    const router = useRouter();

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            await registerUser(user, password, password2);
            router.push("/login");
        } catch (err) {
            setWarning(err.message);
        }
    }

    return (
        <>
            <PageHeader text="Register" subtext="Register for an account:" />
            <Form onSubmit={handleSubmit}>
                <Form.Group>
                    <Form.Label>User:</Form.Label>
                    <Form.Control
                        type="text"
                        value={user}
                        id="userName"
                        name="userName"
                        onChange={(e) => setUser(e.target.value)}
                    />
                </Form.Group>
                <br />
                <Form.Group>
                    <Form.Label>Password:</Form.Label>
                    <Form.Control
                        type="password"
                        value={password}
                        id="password"
                        name="password"
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </Form.Group>
                <br />
                <Form.Group>
                    <Form.Label>Confirm Password:</Form.Label>
                    <Form.Control
                        type="password"
                        value={password2}
                        id="password2"
                        name="password2"
                        onChange={(e) => setPassword2(e.target.value)}
                    />
                </Form.Group>
                {warning && (
                    <>
                        <br />
                        <Alert variant="danger">{warning}</Alert>
                    </>
                )}
                <br />
                <Button variant="primary" type="submit">
                    Register
                </Button>
            </Form>
        </>
    );
}
