import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Spinner, Form, Carousel } from 'react-bootstrap';
import ProductCard from '../components/ProductCard';
import api from '../services/api';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('');

  useEffect(() => {
    fetchProducts();
  }, [category]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const url = category ? `/products?category=${category}` : '/products';
      const response = await api.get(url);
      setProducts(response.data);
    } catch (error) {
      console.error("Error fetching products", error);
    } finally {
      setLoading(false);
    }
  };

  const categories = ["All", "Electronics", "Accessories", "Home Appliances", "Fashion", "Furniture"];

  return (
    <div className="animate-page">
      {/* Promotional Slider */}
      <Carousel className="mb-5 shadow-sm" fade interval={3000} pause="hover">
        <Carousel.Item style={{ height: '400px' }}>
          <img
            className="d-block w-100 h-100 object-fit-cover"
            src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1600&h=400&fit=crop&q=80"
            alt="End of Season Sale"
          />
          <Carousel.Caption className="bg-dark bg-opacity-50 rounded-3 p-3 mb-4">
            <h2 className="fw-bold display-5">End of Season Sale</h2>
            <p className="fs-5">Up to 60% off on your favorite brands.</p>
          </Carousel.Caption>
        </Carousel.Item>
        <Carousel.Item style={{ height: '400px' }}>
          <img
            className="d-block w-100 h-100 object-fit-cover"
            src="https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1600&h=400&fit=crop&q=80"
            alt="Latest Tech Gadgets"
          />
          <Carousel.Caption className="bg-dark bg-opacity-50 rounded-3 p-3 mb-4">
            <h2 className="fw-bold display-5">Latest Tech Gadgets</h2>
            <p className="fs-5">Upgrade your workspace with our new arrivals.</p>
          </Carousel.Caption>
        </Carousel.Item>
        <Carousel.Item style={{ height: '400px' }}>
          <img
            className="d-block w-100 h-100 object-fit-cover"
            src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1600&h=400&fit=crop&q=80"
            alt="Fashion Trends"
          />
          <Carousel.Caption className="bg-dark bg-opacity-50 rounded-3 p-3 mb-4">
            <h2 className="fw-bold display-5">New Fashion Trends</h2>
            <p className="fs-5">Discover the exclusive summer collection today.</p>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>

      <Container className="pb-5">
        <div className="text-center mb-5">
          <h1 className="fw-bold display-5 mb-3">Discover Amazing Products</h1>
        </div>

        <div className="d-flex justify-content-center mb-5 gap-2 flex-wrap">
        {categories.map((c, idx) => (
          <button
            key={idx}
            className={`btn rounded-pill px-4 ${category === (c === "All" ? '' : c) ? 'btn-primary' : 'btn-outline-secondary'}`}
            onClick={() => setCategory(c === "All" ? '' : c)}
          >
            {c}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="text-center py-5">
          <Spinner animation="border" variant="primary" />
        </div>
      ) : (
        <Row xs={1} md={2} lg={3} xl={4} className="g-4">
          {products.map((product) => (
            <Col key={product.id}>
              <ProductCard product={product} />
            </Col>
          ))}
          {products.length === 0 && (
            <Col xs={12} className="text-center py-5">
              <h4 className="text-muted">No products found in this category.</h4>
            </Col>
          )}
        </Row>
      )}
    </Container>
    </div>
  );
};

export default Home;
