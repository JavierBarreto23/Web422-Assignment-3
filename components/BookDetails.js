import { Container, Row, Col } from "react-bootstrap";
import {favsAtom} from "@/pages/api/store"
import { useAtom } from "jotai";
import { useState, useEffect } from "react";
import { addToFavourites, removeFromFavourites } from "@/lib/userData";

export default function BookDetails({book, workId = 0, showFavouritesBttn = true}){
    const [fav, setFav] = useAtom(favsAtom);
    const [showAdded, setShowAdded] = useState(false);

    useEffect(() => {
        setShowAdded(fav?.includes(workId));
    }, [fav]);

    async function favouritesClicked(){
        if(showAdded){
            setFav(await removeFromFavourites(workId));
        }else{
            setFav(await addToFavourites(workId));
        }

    }

    return (
    <>
        <Container>
            <Row>
                <Col lg="4">
                <img
                    onError={(event) => {
                    // event.target.onerror = null; // Remove the event handler to prevent infinite loop
                    event.target.src =
                    "https://placehold.co/400x600?text=Cover+Not+Available";
                    }}
                    className="img-fluid w-100"
                    src={`https://covers.openlibrary.org/b/id/${book?.covers?.[0]}-L.jpg`}
                    alt="Cover Image"
                    />
                    <br />
                    <br />
                </Col>
                <br />
                <Col lg="8">
                    <h3>{book.title}</h3>
                    <br />
                    {book.description && (
                        <p>
                        {typeof book.description === "string" ? book.description : book.description.value}
                        </p>
                    )}
                    <br />
                    {book.subject_people && (
                        <p>
                            <strong>People:</strong>{" "}
                            {Array.isArray(book.subject_people)
                                ? book.subject_people.join(", ")
                                : book.subject_people}
                        </p>
                    )}
                    <br />
                    {book.subject_places && (
                        <p>
                            <strong>Places:</strong>{" "}
                            {Array.isArray(book.subject_places)
                                ? book.subject_places.join(", ")
                                : book.subject_places}
                        </p>
                    )}
                    <br />
                    {book.links && (
                        <span>
                            <a href={Array.isArray(book.links)
                                ? book.links.join(", ")
                                : book.links}
                                target="_blank">
                                    Link
                            </a>   
                            <br /> 
                        </span>
                    )}
                    <br />
                    <button variant={showAdded ? "primary" : "outline-primary"} onClick={favouritesClicked}>
                        {showAdded ? "+ Favourite (added)" : "+ Favourite"}
                    </button>
                    
                </Col>
            </Row>
        </Container>
    </>
    );
}