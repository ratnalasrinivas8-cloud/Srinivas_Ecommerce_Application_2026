import React, { useState, useEffect } from 'react';
import { Container, Table, Button, Form, Modal, Tab, Tabs } from 'react-bootstrap';
import api from '../services/api';
import { Plus, Edit, Trash2 } from 'lucide-react';

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [currentProduct, setCurrentProduct] = useState({ name: '', description: '', price: '', category: '', imageUrl: '' });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const prodRes = await api.get('/products');
      setProducts(prodRes.data);
      const ordRes = await api.get('/orders');
      setOrders(ordRes.data);
    } catch (error) {
      console.error("Failed to fetch admin data", error);
    }
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    try {
      if (currentProduct.id) {
        await api.put(`/products/${currentProduct.id}`, currentProduct);
      } else {
        await api.post('/products', currentProduct);
      }
      setShowModal(false);
      fetchData();
    } catch (error) {
      console.error("Failed to save product", error);
    }
  };

  const handleDeleteProduct = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await api.delete(`/products/${id}`);
        fetchData();
      } catch (error) {
        console.error("Failed to delete product", error);
      }
    }
  };

  const openModal = (product = { name: '', description: '', price: '', category: '', imageUrl: '' }) => {
    setCurrentProduct(product);
    setShowModal(true);
  };

  return (
    <Container className="py-5">
      <h2 className="mb-4 fw-bold">Admin Dashboard</h2>
      
      <Tabs defaultActiveKey="products" className="mb-4">
        <Tab eventKey="products" title="Manage Products">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h4 className="mb-0">Product Inventory</h4>
            <Button variant="primary" className="rounded-pill d-flex align-items-center gap-2" onClick={() => openModal()}>
              <Plus size={18} /> Add New Product
            </Button>
          </div>
          
          <Table responsive hover className="shadow-sm border-0 rounded overflow-hidden">
            <thead className="bg-light">
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map(p => (
                <tr key={p.id} className="align-middle">
                  <td>{p.id}</td>
                  <td className="fw-semibold">{p.name}</td>
                  <td>{p.category}</td>
                  <td>${p.price.toFixed(2)}</td>
                  <td className="text-end">
                    <Button variant="light" size="sm" className="me-2" onClick={() => openModal(p)}>
                      <Edit size={16} className="text-primary" />
                    </Button>
                    <Button variant="light" size="sm" onClick={() => handleDeleteProduct(p.id)}>
                      <Trash2 size={16} className="text-danger" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Tab>

        <Tab eventKey="orders" title="Manage Orders">
          <h4 className="mb-4">Recent Orders</h4>
          <Table responsive hover className="shadow-sm border-0 rounded overflow-hidden">
            <thead className="bg-light">
              <tr>
                <th>Order ID</th>
                <th>Customer ID</th>
                <th>Date</th>
                <th>Status</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(o => (
                <tr key={o.id} className="align-middle">
                  <td>{o.id}</td>
                  <td>{o.user?.id}</td>
                  <td>{new Date(o.orderDate).toLocaleDateString()}</td>
                  <td><span className={`badge bg-${o.status === 'COMPLETED' ? 'success' : 'warning'}`}>{o.status}</span></td>
                  <td className="fw-bold">${o.totalAmount.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Tab>
      </Tabs>

      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg" centered>
        <Modal.Header closeButton className="border-0 pb-0">
          <Modal.Title className="fw-bold">{currentProduct.id ? 'Edit Product' : 'Add New Product'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSaveProduct}>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Product Name</Form.Label>
                  <Form.Control type="text" value={currentProduct.name} onChange={e => setCurrentProduct({...currentProduct, name: e.target.value})} required />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Category</Form.Label>
                  <Form.Control type="text" value={currentProduct.category} onChange={e => setCurrentProduct({...currentProduct, category: e.target.value})} required />
                </Form.Group>
              </Col>
            </Row>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Price</Form.Label>
                  <Form.Control type="number" step="0.01" value={currentProduct.price} onChange={e => setCurrentProduct({...currentProduct, price: e.target.value})} required />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Image URL</Form.Label>
                  <Form.Control type="url" value={currentProduct.imageUrl} onChange={e => setCurrentProduct({...currentProduct, imageUrl: e.target.value})} required />
                </Form.Group>
              </Col>
            </Row>
            <Form.Group className="mb-4">
              <Form.Label>Description</Form.Label>
              <Form.Control as="textarea" rows={3} value={currentProduct.description} onChange={e => setCurrentProduct({...currentProduct, description: e.target.value})} required />
            </Form.Group>
            <div className="d-flex justify-content-end gap-2">
              <Button variant="light" onClick={() => setShowModal(false)}>Cancel</Button>
              <Button variant="primary" type="submit" className="px-4 fw-semibold">Save Product</Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default AdminDashboard;
