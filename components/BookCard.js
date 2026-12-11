import Error from 'next/error';
import Link from 'next/link';
import { Button, Card, CardBody, NavLink } from 'react-bootstrap';
import useSWR from 'swr'

export default function BookCard({workId}){
    const {data, error} = useSWR(`https://openlibrary.org/works/${workId}.json`);
    if(error){
        return(<>
            <Error statusCode={404} />
        </>)
    }
    let stringData = JSON.stringify(data);
    console.log(stringData);
    
    function errorFunction(){
        return(<>
            <Error statusCode={404} />
        </>)
    }

    return(<>
    <Card.Img variant="top" onError={errorFunction} className='bookCard' src={`https://openlibrary.org/works/${workId}.json`}/>
        <img src={`https://covers.openlibrary.org/b/id/${data?.covers?.[0]}-M.jpg`}  onError={(event) => {
                        event.target.onerror = null; // Remove the event handler to prevent infinite loop
                        event.target.src = "https://placehold.co/400x600?text=Cover+Not+Available";
                        }}
        />
        <CardBody>
            
            <Card.Title>{data?.title}</Card.Title>
            <Card.Text>{data?.first_publish_date? data?.first_publish_date : 
                data?.last_modified.value? data?.last_modified.value : "N/A"}</Card.Text>
            <Button href={`/works/${workId}`}>Book Details</Button>
        </CardBody>
    </>)
}