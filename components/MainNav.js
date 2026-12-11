 import {Container, Nav, Navbar, NavDropdown} from "react-bootstrap"
 import Link from "next/link"
 import { useRouter } from "next/router"
 import { useState, useEffect } from "react"
 import { readToken, removeToken } from "@/lib/authenticate"

export default function MainNav(){
    const router = useRouter();
    const [token, setToken] = useState(null);

    // read the token after mount (and whenever the route changes) so the
    // server-rendered HTML and the first client render match
    useEffect(() => {
        setToken(readToken());
    }, [router.asPath]);

    function logout(){
        removeToken();
        router.push("/login");
    }

    return (
    <>
    <Navbar expand="lg" className="fixed-top bg-dark">
        <Container>
        <Navbar.Brand as={Link} href="/">Javier Barreto</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            {/* <Nav.Link as={Link} href="/">Books</Nav.Link> */}
            <Nav.Link as={Link} href="/about">About</Nav.Link>

          </Nav>
          {token && (
            <Nav>
              <NavDropdown title={token.userName} id="basic-nav-dropdown">
                <NavDropdown.Item as={Link} href="/favourites">Favourites</NavDropdown.Item>
                <NavDropdown.Item onClick={logout}>Logout</NavDropdown.Item>
              </NavDropdown>
            </Nav>
          )}
          {!token && (
            <Nav>
              <Nav.Link as={Link} href="/register">Register</Nav.Link>
            </Nav>
          )}
        </Navbar.Collapse>

        </Container>
    </Navbar>
    <br />
    <br />
        
    </>
    );
}




// import Container from 'react-bootstrap/Container';
// import Nav from 'react-bootstrap/Nav';
// import Navbar from 'react-bootstrap/Navbar';

// function BasicExample() {
//   return (
//     <Navbar expand="lg" className="bg-body-tertiary">
//       <Container>
//         <Navbar.Brand href="#home">React-Bootstrap</Navbar.Brand>
//         <Navbar.Toggle aria-controls="basic-navbar-nav" />
//         <Navbar.Collapse id="basic-navbar-nav">
//           <Nav className="me-auto">
//             <Nav.Link href="#home">Home</Nav.Link>
//             <Nav.Link href="#link">Link</Nav.Link>
//             <NavDropdown title="Dropdown" id="basic-nav-dropdown">
//               <NavDropdown.Item href="#action/3.1">Action</NavDropdown.Item>
//               <NavDropdown.Item href="#action/3.2">
//                 Another action
//               </NavDropdown.Item>
//               <NavDropdown.Item href="#action/3.3">Something</NavDropdown.Item>
//               <NavDropdown.Divider />
//               <NavDropdown.Item href="#action/3.4">
//                 Separated link
//               </NavDropdown.Item>
//             </NavDropdown>
//           </Nav>
//         </Navbar.Collapse>
//       </Container>
//     </Navbar>
//   );
// }

// export default BasicExample;