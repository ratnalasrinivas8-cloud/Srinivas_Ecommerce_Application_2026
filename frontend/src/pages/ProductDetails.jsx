import React, { useState, useEffect, useContext } from 'react';
import { Container, Row, Col, Image, Button, Badge, Spinner, Alert } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import { ShoppingCart, Star, Truck, ShieldCheck, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [isAdded, setIsAdded] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await api.get(`/products/${id}`);
        setProduct(response.data);
      } catch (error) {
        console.error("Failed to fetch product", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    await addToCart(product.id, 1);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  if (loading) {
    return (
      <Container className="py-5 text-center">
        <Spinner animation="border" variant="primary" />
      </Container>
    );
  }

  if (!product) {
    return (
      <Container className="py-5 text-center">
        <h2>Product not found</h2>
      </Container>
    );
  }

  return (
    <Container className="py-5 animate-page">
      <Button variant="link" className="mb-4 text-decoration-none text-muted d-flex align-items-center gap-2 p-0" onClick={() => navigate(-1)}>
        <ArrowLeft size={20} /> Back to Products
      </Button>
      <Row className="g-5 align-items-start">
        <Col lg={6}>
          <div className="p-4 bg-white rounded-4 shadow-sm position-sticky" style={{ top: '100px' }}>
            <Image src={product.imageUrl} fluid className="w-100 rounded-3" style={{ maxHeight: '600px', objectFit: 'contain' }} />
          </div>
        </Col>
        <Col lg={6}>
          <div className="d-flex align-items-center gap-2 mb-3">
            <Badge bg="primary" className="px-3 py-2 rounded-pill shadow-sm">
              {product.category}
            </Badge>
            <div className="d-flex align-items-center text-warning">
              <Star fill="currentColor" size={18} />
              <Star fill="currentColor" size={18} />
              <Star fill="currentColor" size={18} />
              <Star fill="currentColor" size={18} />
              <Star fill="currentColor" size={18} />
              <span className="text-muted ms-2 small">(128 reviews)</span>
            </div>
          </div>
          <h1 className="fw-bold mb-3 display-5">{product.name}</h1>
          <div className="d-flex align-items-baseline gap-3 mb-4">
            <h2 className="text-primary fw-bold mb-0">${product.price}</h2>
            <span className="text-muted text-decoration-line-through fs-5">${(product.price * 1.2).toFixed(2)}</span>
            <Badge bg="success" className="rounded-pill">In Stock</Badge>
          </div>
          <p className="lead text-muted mb-4 pb-4 border-bottom" style={{ lineHeight: '1.8' }}>
            {product.description}
          </p>
          
          <div className="mb-5">
            <h5 className="fw-bold mb-3">Key Features:</h5>
            <ul className="text-muted mb-0" style={{ lineHeight: '2' }}>
              <li>Premium quality materials and finishing</li>
              <li>1 Year extended manufacturer warranty</li>
              <li>Eco-friendly packaging</li>
              <li>Free support and setup guide</li>
            </ul>
          </div>

          <div className="d-flex flex-column gap-3 mb-5 p-4 bg-light rounded-4">
            <div className="d-flex align-items-center gap-3">
              <Truck size={24} className="text-primary" />
              <div>
                <strong className="d-block">Free Next-Day Delivery</strong>
                <small className="text-muted">Order within the next 2 hours</small>
              </div>
            </div>
            <div className="d-flex align-items-center gap-3">
              <ShieldCheck size={24} className="text-success" />
              <div>
                <strong className="d-block">Secure Transaction</strong>
                <small className="text-muted">Your payment is encrypted and safe</small>
              </div>
            </div>
          </div>

          <div className="d-grid gap-3 d-md-flex">
            <Button 
              variant={isAdded ? "success" : "primary"} 
              size="lg" 
              className={`rounded-pill px-5 py-3 fw-bold d-flex align-items-center justify-content-center gap-2 shadow w-100 ${isAdded ? 'btn-added' : ''}`} 
              onClick={handleAddToCart}
              disabled={isAdded}
            >
              {isAdded ? (
                <>
                  <ShieldCheck size={22} /> Added to Cart!
                </>
              ) : (
                <>
                  <ShoppingCart size={22} /> Add to Cart
                </>
              )}
            </Button>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default ProductDetails;
