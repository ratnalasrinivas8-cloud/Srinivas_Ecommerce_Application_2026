import React, { useState, useEffect, useContext } from 'react';
import { Container, Row, Col, Card, Badge, Spinner } from 'react-bootstrap';
import api from '../services/api';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await api.get('/orders/user');
      setOrders(response.data);
    } catch (error) {
      console.error("Failed to fetch orders", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Container className="py-5 text-center">
        <Spinner animation="border" variant="primary" />
      </Container>
    );
  }

  if (orders.length === 0) {
    return (
      <Container className="py-5 text-center">
        <h2 className="mb-4">You have no orders yet</h2>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <h2 className="mb-4 fw-bold">Order History</h2>
      <Row className="g-4">
        {orders.map((order) => (
          <Col xs={12} key={order.id}>
            <Card className="border-0 shadow-sm">
              <Card.Header className="bg-white border-bottom py-3 d-flex justify-content-between align-items-center">
                <div>
                  <span className="text-muted d-block small">Order Placed</span>
                  <span className="fw-bold">{new Date(order.orderDate).toLocaleDateString()}</span>
                </div>
                <div>
                  <span className="text-muted d-block small">Total</span>
                  <span className="fw-bold">${order.totalAmount.toFixed(2)}</span>
                </div>
                <div>
                  <span className="text-muted d-block small">Order #</span>
                  <span className="fw-bold">{order.id}</span>
                </div>
                <div>
                  <Badge bg={order.status === 'DELIVERED' || order.status === 'COMPLETED' ? 'success' : 'warning'} className="px-3 py-2 rounded-pill">
                    {order.status}
                  </Badge>
                </div>
              </Card.Header>
              <Card.Body className="p-0">
                {order.orderItems.map((item, idx) => (
                  <div key={item.id} className={`p-4 d-flex align-items-center ${idx !== order.orderItems.length - 1 ? 'border-bottom' : ''}`}>
                    <img src={item.product.imageUrl} alt={item.product.name} style={{ width: '80px', height: '80px', objectFit: 'cover' }} className="rounded me-4" />
                    <div className="flex-grow-1">
                      <h5 className="fw-bold mb-1">{item.product.name}</h5>
                      <p className="text-muted small mb-0">Qty: {item.quantity}</p>
                    </div>
                    <div className="fw-bold">
                      ${(item.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                ))}
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Orders;
