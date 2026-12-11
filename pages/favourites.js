import { favsAtom } from "@/pages/api/store";
import { useAtom } from "jotai";
import PageHeader from "@/components/PageHeader";
import { Row, Col } from "react-bootstrap";
import BookCard from "@/components/BookCard";

export default function Favourites() {
    const [favs] = useAtom(favsAtom);

    if (!favs) return null;

    return (
        <>
            <PageHeader text="Favourites" subtext="Your Favourite Books" />
            <Row className="gy-4">
                {favs && favs.length > 0 ? (
                    favs.map((fav) => (
                        <Col key={fav} lg={3} md={6}>
                            <BookCard workId={fav} />
                        </Col>
                    ))
                ) : (
                    <Col xs={12}>
                        <p>No favourite books yet.</p>
                    </Col>
                )}
            </Row>
        </>
    );
}