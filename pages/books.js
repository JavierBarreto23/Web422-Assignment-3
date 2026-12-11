import PageHeader from '@/components/PageHeader';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { Pagination, Table } from 'react-bootstrap';
import useSWR from 'swr';

export default function Books() {
  // const [books, setBooks] = useState([]);
    const router = useRouter();
  const [page, setPage] = useState(1);
  let queryString = { ...router.query };
  let qParts = [];
  Object.entries(queryString).forEach(([key, value]) => {
      qParts.push(`${key}:${value}`);
    });
  if (qParts.length > 0) {
    queryString = qParts.join(' AND ');
  }
  const { data, error } = useSWR(`https://openlibrary.org/search.json?q=${queryString}&page=${page}&limit=10&fields=key,title,first_publish_year`, {keepPreviousData: true});

    function previous(e) {
      if (page > 1) {
        setPage(prev => prev - 1);
      }
    }
    function next(e) {
      setPage(prev => prev + 1);
    }

  return (
  <>
    <PageHeader text={`Search Results`} subtext={
      Object.keys(router.query).forEach(key=>{
      console.log(`parameter: ${key} - value: ${router.query[key]}`); })} /> {/* I dont get this*/}
      <Table striped hover>
        <thead>
          <tr><th>Title</th><th>Published</th></tr>
        </thead>
        <tbody>
        {data?.docs?.map(book => (
          <tr key={book.key} onClick={() => { router.push(book.key) }}>
          <td>{book.title}</td>
          <td>{book.first_publish_year || "N/A"}</td>
          </tr>
        ))}
        </tbody>
      </Table>

    <br />
    <Pagination>
    <Pagination.Prev onClick={previous} />
    <Pagination.Item>{page}</Pagination.Item>
    <Pagination.Next onClick={next} />
    </Pagination>
  </>
  );
}
