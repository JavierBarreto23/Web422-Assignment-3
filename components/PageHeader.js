import { Button, Col, Container, Row } from 'react-bootstrap';
import Card from 'react-bootstrap/Card';
import { Form } from 'react-hook-form';

export default function PageHeader({text = "", subtext = ""}){
    return (
    <>
     <Card className="bg-light" style={{ width: '18rem' }}>
       <Card.Body>
        <Container>
          {text} <br />
          {subtext? subtext : ""}
        </Container>

       </Card.Body>
     </Card>
     <br />
    </>
    );
}

