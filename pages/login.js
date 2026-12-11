import { useState } from "react";
import { Form, Alert, Button } from "react-bootstrap";
import { useRouter } from "next/router";
import { useAtom } from "jotai";
import PageHeader from "@/components/PageHeader";
import { authenticateUser } from "@/lib/authenticate";
import { getFavourites } from "@/lib/userData";
import { favsAtom } from "@/pages/api/store";

export default function Login() {
    const [warning, setWarning] = useState("");
    const [user, setUser] = useState("");
    const [password, setPassword] = useState("");
    const [, setFavouritesList] = useAtom(favsAtom);
    const router = useRouter();

    async function updateAtom() {
        setFavouritesList(await getFavourites());
    }

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            await authenticateUser(user, password);
            await updateAtom();
            router.push("/");
        } catch (err) {
            setWarning(err.message);
        }
    }

    return (
        <>
            <PageHeader text="Login" subtext="Enter your login information below:" />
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
                {warning && (
                    <>
                        <br />
                        <Alert variant="danger">{warning}</Alert>
                    </>
                )}
                <br />
                <Button variant="primary" type="submit">
                    Login
                </Button>
            </Form>
        </>
    );
}
