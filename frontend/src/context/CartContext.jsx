import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from './AuthContext';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(null);
  const [cartItemsCount, setCartItemsCount] = useState(0);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    if (user) {
      fetchCart();
    } else {
      setCart(null);
      setCartItemsCount(0);
    }
  }, [user]);

  const fetchCart = async () => {
    try {
      const response = await api.get('/cart');
      setCart(response.data);
      updateCount(response.data);
    } catch (error) {
      console.error("Failed to fetch cart", error);
    }
  };

  const updateCount = (cartData) => {
    if (cartData && cartData.items) {
      const count = cartData.items.reduce((acc, item) => acc + item.quantity, 0);
      setCartItemsCount(count);
    } else {
      setCartItemsCount(0);
    }
  };

  const addToCart = async (productId, quantity = 1) => {
    try {
      const response = await api.post('/cart/add', { productId, quantity });
      setCart(response.data);
      updateCount(response.data);
      return response.data;
    } catch (error) {
      console.error("Failed to add to cart", error);
      throw error;
    }
  };

  const removeFromCart = async (productId) => {
    try {
      const response = await api.delete(`/cart/remove/${productId}`);
      setCart(response.data);
      updateCount(response.data);
    } catch (error) {
      console.error("Failed to remove from cart", error);
    }
  };

  const clearCart = () => {
    setCart(null);
    setCartItemsCount(0);
  };

  return (
    <CartContext.Provider value={{ cart, cartItemsCount, fetchCart, addToCart, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};
