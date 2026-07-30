import React, { useContext, useState, useEffect } from 'react';
import { Navbar as BsNavbar, Nav, Container, Badge, Form, FormControl, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import { ShoppingCart, User, LogOut, Package } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { cartItemsCount } = useContext(CartContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const [bump, setBump] = useState(false);

  useEffect(() => {
    if (cartItemsCount === 0) return;
    setBump(true);
    const timer = setTimeout(() => setBump(false), 300);
    return () => clearTimeout(timer);
  }, [cartItemsCount]);

  return (
    <BsNavbar expand="lg" className="navbar-custom sticky-top">
      <Container>
        <BsNavbar.Brand as={Link} to="/" className="fw-bold fs-4 text-primary d-flex align-items-center gap-2">
          <Package size={28} />
          E-Shop
        </BsNavbar.Brand>
        <BsNavbar.Toggle aria-controls="basic-navbar-nav" />
        <BsNavbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            {user?.role === 'ROLE_ADMIN' && (
              <Nav.Link as={Link} to="/admin">Dashboard</Nav.Link>
            )}
          </Nav>
          
          <Form className="d-flex mx-auto" style={{ maxWidth: '400px', width: '100%' }}>
            <FormControl
              type="search"
              placeholder="Search products..."
              className="me-2 rounded-pill"
              aria-label="Search"
            />
          </Form>

          <Nav className="ms-auto align-items-center gap-3">
            {user ? (
              <>
                <Nav.Link as={Link} to="/cart" className="position-relative">
                  <ShoppingCart size={24} className={bump ? 'cart-bump' : ''} />
                  {cartItemsCount > 0 && (
                    <Badge bg="danger" pill className={`cart-badge ${bump ? 'cart-bump' : ''}`}>
                      {cartItemsCount}
                    </Badge>
                  )}
                </Nav.Link>
                <Nav.Link as={Link} to="/orders">Orders</Nav.Link>
                <Nav.Item className="d-flex align-items-center gap-2 text-muted fw-semibold">
                  <User size={20} />
                  {user.name}
                </Nav.Item>
                <Button variant="outline-danger" size="sm" onClick={handleLogout} className="rounded-pill px-3 d-flex align-items-center gap-1">
                  <LogOut size={16} /> Logout
                </Button>
              </>
            ) : (
              <>
                <Nav.Link as={Link} to="/login" className="fw-semibold">Log In</Nav.Link>
                <Link to="/register">
                  <Button variant="primary" className="rounded-pill px-4 fw-semibold">Sign Up</Button>
                </Link>
              </>
            )}
          </Nav>
        </BsNavbar.Collapse>
      </Container>
    </BsNavbar>
  );
};

export default Navbar;
