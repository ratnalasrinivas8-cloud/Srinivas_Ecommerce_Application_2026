import React from 'react';
import { Card, Button, Badge } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();

  return (
    <Card 
      className="product-card h-100 shadow-sm border-0" 
      onClick={() => navigate(`/product/${product.id}`)}
      style={{ cursor: 'pointer', transition: 'transform 0.2s', '&:hover': { transform: 'translateY(-5px)' } }}
    >
      <div className="position-relative">
        <Card.Img variant="top" src={product.imageUrl} className="product-image rounded-top" style={{ height: '200px', objectFit: 'cover' }} />
        <Badge bg="primary" className="position-absolute top-0 end-0 m-3 px-3 py-2 rounded-pill shadow-sm fs-6">
          ${product.price}
        </Badge>
      </div>
      <Card.Body className="d-flex flex-column p-4">
        <div className="d-flex justify-content-between align-items-start mb-3">
          <Card.Title className="fw-bold mb-0 fs-5 text-truncate" style={{ maxWidth: '70%' }}>
            {product.name}
          </Card.Title>
          <Badge bg="light" text="dark" className="border px-2 py-1">
            {product.category}
          </Badge>
        </div>
        <Card.Text className="text-muted flex-grow-1" style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden', lineHeight: '1.6' }}>
          {product.description}
        </Card.Text>
        <div className="mt-4 pt-3 border-top">
          <Button variant="outline-primary" className="w-100 rounded-pill fw-bold d-flex align-items-center justify-content-center gap-2 py-2" onClick={(e) => { e.stopPropagation(); navigate(`/product/${product.id}`); }}>
            <ShoppingCart size={18} /> View Details
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default ProductCard;
