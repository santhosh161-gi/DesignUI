import { Bell } from "lucide-react";
import React from "react";
import { Navbar, Container, Nav, Image, Dropdown } from "react-bootstrap";
import img from '../../src/assets/image.png'


const Header = () => {
  return (
    <Navbar bg="white" className="py-2" style={{position:"sticky"}}>
      <Container fluid className="d-flex justify-content-between align-items-center">
        
        <Navbar.Brand className="fw-bold text-dark">Home page</Navbar.Brand>

        
        <Nav className="align-items-center">
      
          <Nav.Link href="#" className="text-secondary ">
             <Bell/>
          </Nav.Link>

          
          <Dropdown align="end">
            <Dropdown.Toggle
              variant="light"
              id="dropdown-user"
              className="d-flex align-items-center border-0 bg-transparent p-0"
            >
              <Image
                src={img}
                roundedCircle
                className="me-2"
                width={32}
                height={32}
                alt="User avatar"
              />
              <span className="text-dark fw-medium">Anika Ahmed</span>
            </Dropdown.Toggle>

            
          </Dropdown>
        </Nav>
      </Container>
    </Navbar>
  );
};

export default Header;
