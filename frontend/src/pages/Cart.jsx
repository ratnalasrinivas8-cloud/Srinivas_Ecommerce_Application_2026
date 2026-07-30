import React, { useContext, useState } from 'react';
import { Container, Row, Col, Card, Button, ListGroup, Image, Modal, Form, Spinner } from 'react-bootstrap';
import { CartContext } from '../context/CartContext';
import { Trash2, Plus, Minus, CreditCard, CheckCircle, Wallet, Banknote } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';

const Cart = () => {
  const { cart, addToCart, removeFromCart, fetchCart } = useContext(CartContext);
  const navigate = useNavigate();

  // Checkout Modal State
  const [showModal, setShowModal] = useState(false);
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('credit_card');

  const totalAmount = cart?.items?.reduce((acc, item) => acc + (item.product.price * item.quantity), 0) || 0;

  const handleStartCheckout = () => {
    setStep(1);
    setShowModal(true);
  };

  const processCheckout = async () => {
    setStep(2); // Processing state
    try {
      // Simulate Payment Gateway if not Cash on Delivery
      if (paymentMethod !== 'cod') {
        await api.post('/payment/mock', { amount: totalAmount });
      } else {
        // Just simulate a tiny delay for COD processing
        await new Promise(resolve => setTimeout(resolve, 1000));
      }

      // Actually place the order in the backend
      await api.post('/orders');
      await fetchCart(); // refresh cart to empty it

      setStep(3); // Success state
      
      // Navigate to orders after a short delay
      setTimeout(() => {
        setShowModal(false);
        navigate('/orders');
      }, 2000);

    } catch (error) {
      console.error("Checkout failed", error);
      alert("Checkout failed. Please try again.");
      setShowModal(false);
    }
  };

  if (!cart || !cart.items || cart.items.length === 0) {
    return (
      <Container className="py-5 text-center animate-page">
        <h2 className="mb-4">Your Cart is Empty</h2>
        <Link to="/">
          <Button variant="primary" className="rounded-pill px-4 py-2 fw-semibold">
            Continue Shopping
          </Button>
        </Link>
      </Container>
    );
  }

  return (
    <Container className="py-5 animate-page">
      <h2 className="mb-4 fw-bold">Shopping Cart</h2>
      <Row>
        <Col lg={8}>
          <Card className="border-0 shadow-sm mb-4">
            <ListGroup variant="flush">
              {cart.items.map((item) => (
                <ListGroup.Item key={item.id} className="p-4">
                  <Row className="align-items-center">
                    <Col xs={3} md={2}>
                      <Image src={item.product.imageUrl} fluid rounded />
                    </Col>
                    <Col xs={9} md={5}>
                      <h5 className="fw-bold mb-1">{item.product.name}</h5>
                      <p className="text-muted mb-0">{item.product.category}</p>
                    </Col>
                    <Col xs={6} md={3} className="d-flex align-items-center mt-3 mt-md-0">
                      <Button variant="outline-secondary" size="sm" onClick={() => removeFromCart(item.product.id)}>
                        <Minus size={16} />
                      </Button>
                      <span className="mx-3 fw-bold">{item.quantity}</span>
                      <Button variant="outline-secondary" size="sm" onClick={() => addToCart(item.product.id, 1)}>
                        <Plus size={16} />
                      </Button>
                    </Col>
                    <Col xs={6} md={2} className="text-end mt-3 mt-md-0">
                      <div className="fw-bold fs-5">${(item.product.price * item.quantity).toFixed(2)}</div>
                      <Button variant="link" className="text-danger p-0 mt-2 text-decoration-none" onClick={() => removeFromCart(item.product.id)}>
                        <Trash2 size={16} /> Remove
                      </Button>
                    </Col>
                  </Row>
                </ListGroup.Item>
              ))}
            </ListGroup>
          </Card>
        </Col>
        <Col lg={4}>
          <Card className="border-0 shadow-sm position-sticky" style={{ top: '100px' }}>
            <Card.Body className="p-4">
              <h4 className="fw-bold mb-4">Order Summary</h4>
              <div className="d-flex justify-content-between mb-3">
                <span className="text-muted">Subtotal ({cart.items.reduce((acc, item) => acc + item.quantity, 0)} items)</span>
                <span className="fw-bold">${totalAmount.toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between mb-3">
                <span className="text-muted">Shipping</span>
                <span className="fw-bold text-success">Free</span>
              </div>
              <div className="d-flex justify-content-between mb-4">
                <span className="text-muted">Tax</span>
                <span className="fw-bold">$0.00</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between mb-4 mt-3">
                <span className="fw-bold fs-5">Total</span>
                <span className="fw-bold fs-4 text-primary">${totalAmount.toFixed(2)}</span>
              </div>
              <Button variant="primary" className="w-100 py-3 rounded-pill fw-bold d-flex align-items-center justify-content-center gap-2 shadow-sm" onClick={handleStartCheckout}>
                <CreditCard size={20} /> Proceed to Checkout
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Checkout Modal */}
      <Modal show={showModal} onHide={() => step === 1 && setShowModal(false)} centered backdrop="static" keyboard={false}>
        {step === 1 && (
          <>
            <Modal.Header closeButton className="border-0 pb-0">
              <Modal.Title className="fw-bold">Complete Your Order</Modal.Title>
            </Modal.Header>
            <Modal.Body className="pt-2">
              <div className="p-3 bg-light rounded-3 mb-4">
                <div className="d-flex justify-content-between align-items-center">
                  <span className="fw-semibold">Total Amount to Pay:</span>
                  <span className="fw-bold fs-4 text-primary">${totalAmount.toFixed(2)}</span>
                </div>
              </div>
              <h5 className="fw-bold mb-3">Select Payment Method</h5>
              <Form>
                <div className={`p-3 border rounded-3 mb-2 ${paymentMethod === 'credit_card' ? 'border-primary bg-primary bg-opacity-10' : ''}`} style={{ cursor: 'pointer' }} onClick={() => setPaymentMethod('credit_card')}>
                  <Form.Check 
                    type="radio" id="credit_card" label={<span className="fw-semibold d-flex align-items-center gap-2"><CreditCard size={18}/> Credit / Debit Card</span>}
                    checked={paymentMethod === 'credit_card'} onChange={() => setPaymentMethod('credit_card')}
                  />
                </div>
                <div className={`p-3 border rounded-3 mb-2 ${paymentMethod === 'paypal' ? 'border-primary bg-primary bg-opacity-10' : ''}`} style={{ cursor: 'pointer' }} onClick={() => setPaymentMethod('paypal')}>
                  <Form.Check 
                    type="radio" id="paypal" label={<span className="fw-semibold d-flex align-items-center gap-2"><Wallet size={18}/> PayPal</span>}
                    checked={paymentMethod === 'paypal'} onChange={() => setPaymentMethod('paypal')}
                  />
                </div>
                <div className={`p-3 border rounded-3 mb-4 ${paymentMethod === 'cod' ? 'border-primary bg-primary bg-opacity-10' : ''}`} style={{ cursor: 'pointer' }} onClick={() => setPaymentMethod('cod')}>
                  <Form.Check 
                    type="radio" id="cod" label={<span className="fw-semibold d-flex align-items-center gap-2"><Banknote size={18}/> Cash on Delivery</span>}
                    checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')}
                  />
                </div>
              </Form>
              <Button variant="primary" className="w-100 py-3 rounded-pill fw-bold shadow-sm" onClick={processCheckout}>
                Confirm & Pay ${(totalAmount).toFixed(2)}
              </Button>
            </Modal.Body>
          </>
        )}

        {step === 2 && (
          <Modal.Body className="text-center py-5">
            <Spinner animation="border" variant="primary" style={{ width: '3rem', height: '3rem' }} className="mb-4" />
            <h4 className="fw-bold">Processing Payment...</h4>
            <p className="text-muted">Please do not close this window.</p>
          </Modal.Body>
        )}

        {step === 3 && (
          <Modal.Body className="text-center py-5">
            <CheckCircle size={64} className="text-success mb-4" />
            <h3 className="fw-bold text-success mb-2">Payment Successful!</h3>
            <p className="text-muted mb-0">Your order has been placed. Redirecting...</p>
          </Modal.Body>
        )}
      </Modal>

    </Container>
  );
};

export default Cart;
