import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Offcanvas from 'react-bootstrap/Offcanvas';
import PizzaIcon from '../assets/iconos/Pizza.ico';
import LogoutIcon from '../assets/iconos/Logout.ico';
import LoginIcon from '../assets/iconos/Login.ico';
import ProfileIcon from '../assets/iconos/Profile.ico'
import ShopIcon from '../assets/iconos/Shop.ico'

const NavbarPizza = () => {
    const total = 25000;
    const token = false;
    return (
        <>
            <Navbar collapseOnSelect expand="lg" className="bg-body-tertiary" bg="dark" variant="dark">
                <Container fluid>
                    <Navbar.Brand href="#home" style={{fontFamily:'Papyrus'}} size="lg">¡Pizzería Mamma Mia!</Navbar.Brand>
                    <Navbar.Toggle aria-controls="responsive-navbar-nav" />
                    <Navbar.Collapse id="responsive-navbar-nav">
                        <Nav className="me-auto">
                            <Nav.Link href="#home"><img src={PizzaIcon} alt="PizzaIcon" style={{ height: '17px', margin: '3px' }} />Home</Nav.Link>
                            {token ? <Nav.Link href="#profile"><img src={ProfileIcon} alt="ProfileIcon" style={{ height: '17px', margin: '3px' }} />Profile</Nav.Link> : <Nav.Link href="#register"><img src={LoginIcon} alt="LoginIcon" style={{ height: '17px', margin: '3px' }} />Register</Nav.Link>}
                            {token ? <Nav.Link href="#logout"><img src={LogoutIcon} alt="LogoutIcon" style={{ height: '17px', margin: '3px' }} />Logout</Nav.Link> : <Nav.Link href="#login"><img src={LoginIcon} alt="LoginIcon" style={{ height: '17px', margin: '3px' }} />Login</Nav.Link>}
                        </Nav>
                        <Nav >
                            <Nav.Link href="#total" style={{color:'aqua'}}><img src={ShopIcon} alt="ShopIcon" style={{ height: '17px', margin: '3px' }} />Total: ${total.toLocaleString()}</Nav.Link>
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
        </>
    );
};

export default NavbarPizza;