//import {Link} from "next/link"
// import {Card} from "react-bootstrap"
import BookDetails from "@/components/BookDetails"
import PageHeader from "@/components/PageHeader";
//import Post from '@/components/Post';

// This function gets called at build time
export function getStaticProps() {
  // Call an external API endpoint to get posts
  return new Promise((resolve,reject)=>{
    fetch('https://openlibrary.org/works/OL16175854W.json').then(res=>res.json()).then(data=>{
      resolve({ props: { book: data } })
    })
  })
}


export default function About(props){
    return (
    <>
        <PageHeader text="About the Developer"/>
        <p>I chose this book because it was the first book I saw whose art and title caught my attention</p>
       <BookDetails book={props.book}  workId={"OL16175854W"} showFavouritesBttn={false}/>
    </>
    );
}