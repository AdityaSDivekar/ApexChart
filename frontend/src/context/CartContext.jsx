import React, { createContext, useState, useEffect } from 'react';

// Create context
export const CartContext = createContext();

const API_URL = 'http://localhost:5000/api/cart';

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  
  // Theme management: default to dark (modern look)
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('apex_theme');
    return savedTheme ? savedTheme : 'dark';
  });

  // Fetch items from database on mount
  const fetchCart = async () => {
    try {
      setLoading(true);
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error('Failed to fetch cart items from database');
      }
      const data = await response.json();
      setCart(data);
      setError(null);
    } catch (err) {
      console.error('Error fetching cart:', err);
      setError('Could not connect to the database server. Please verify the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  // Handle theme body class sync
  useEffect(() => {
    localStorage.setItem('apex_theme', theme);
    const body = document.body;
    if (theme === 'light') {
      body.classList.add('light-theme');
    } else {
      body.classList.remove('light-theme');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const addItem = async (name, price) => {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name, price: parseFloat(price) })
      });
      if (!response.ok) {
        const errData = await response.json();
        const errMsg = errData.errors 
          ? errData.errors.map(e => e.msg).join(', ') 
          : (errData.message || 'Failed to add item');
        throw new Error(errMsg);
      }
      const newItem = await response.json();
      setCart((prev) => [newItem, ...prev]);
    } catch (err) {
      console.error('Error adding item:', err);
      alert(`⚠️ Error adding item: ${err.message}`);
    }
  };

  const removeItem = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      });
      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.message || 'Failed to delete item');
      }
      setCart((prev) => prev.filter((item) => item.id !== id));
      // If the currently edited item is deleted, close the form
      if (editingItem && editingItem.id === id) {
        closeForm();
      }
    } catch (err) {
      console.error('Error removing item:', err);
      alert(`⚠️ Error removing item: ${err.message}`);
    }
  };

  const updateItem = async (id, name, price) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name, price: parseFloat(price) })
      });
      if (!response.ok) {
        const errData = await response.json();
        const errMsg = errData.errors 
          ? errData.errors.map(e => e.msg).join(', ') 
          : (errData.message || 'Failed to update item');
        throw new Error(errMsg);
      }
      const updated = await response.json();
      setCart((prev) =>
        prev.map((item) => (item.id === id ? updated : item))
      );
    } catch (err) {
      console.error('Error updating item:', err);
      alert(`⚠️ Error updating item: ${err.message}`);
    }
  };

  const openForm = (item = null) => {
    setEditingItem(item);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setEditingItem(null);
    setIsFormOpen(false);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        loading,
        error,
        isFormOpen,
        editingItem,
        theme,
        toggleTheme,
        addItem,
        removeItem,
        updateItem,
        openForm,
        closeForm,
        retryFetch: fetchCart
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
