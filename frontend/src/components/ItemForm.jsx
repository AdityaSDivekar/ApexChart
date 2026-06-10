import React, { useContext, useState, useEffect, useRef } from 'react';
import { CartContext } from '../context/CartContext';

export const ItemForm = () => {
  const { isFormOpen, editingItem, addItem, updateItem, closeForm } = useContext(CartContext);
  
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [errors, setErrors] = useState({});
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const nameInputRef = useRef(null);
  const drawerRef = useRef(null);

  // Sync inputs with edit state when modal opens or editingItem changes
  useEffect(() => {
    if (isFormOpen) {
      if (editingItem) {
        setName(editingItem.name);
        setPrice(editingItem.price.toString());
      } else {
        setName('');
        setPrice('');
      }
      setErrors({});
      setIsSubmitting(false);
      // Focus the name field when the form opens
      setTimeout(() => {
        nameInputRef.current?.focus();
      }, 100);
    }
  }, [isFormOpen, editingItem]);

  // If the drawer is not open, don't render it
  if (!isFormOpen) return null;

  const validate = () => {
    const newErrors = {};
    if (!name.trim()) {
      newErrors.name = 'Item name is required';
    } else if (name.trim().length < 3) {
      newErrors.name = 'Item name must be at least 3 characters';
    }

    const priceNum = parseFloat(price);
    if (!price) {
      newErrors.price = 'Price is required';
    } else if (isNaN(priceNum)) {
      newErrors.price = 'Price must be a number';
    } else if (priceNum <= 0) {
      newErrors.price = 'Price must be greater than ₹0.00';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate() || isSubmitting) return;

    setIsSubmitting(true);
    try {
      if (editingItem) {
        await updateItem(editingItem.id, name.trim(), price);
      } else {
        await addItem(name.trim(), price);
      }
      closeForm();
    } catch (err) {
      console.error('Submit error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Close when clicking outside of the drawer
  const handleBackdropClick = (e) => {
    if (drawerRef.current && !drawerRef.current.contains(e.target)) {
      closeForm();
    }
  };

  return (
    <div className="drawer-backdrop" onClick={handleBackdropClick}>
      <div 
        ref={drawerRef}
        className={`drawer-content ${editingItem ? 'edit-mode' : ''}`}
      >
        <div className="drawer-header">
          <h3 className="drawer-title">
            {editingItem ? (
              <>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--color-warning)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                  <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                </svg>
                Edit Item
              </>
            ) : (
              <>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--color-primary)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
                Add New Item
              </>
            )}
          </h3>
          <button 
            className="btn-icon" 
            onClick={closeForm}
            title="Close dialogue"
            id="btn-close-form"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <div className="drawer-body">
          <form onSubmit={handleSubmit} id="item-form" noValidate>
            
            {/* Item Name Input */}
            <div className="form-group">
              <label htmlFor="item-name-input" className="form-label">
                Item Name
              </label>
              <div className="input-container">
                <span className="input-icon">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                    <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
                    <line x1="12" y1="22.08" x2="12" y2="12"></line>
                  </svg>
                </span>
                <input
                  ref={nameInputRef}
                  type="text"
                  id="item-name-input"
                  className={`form-input ${errors.name ? 'error' : ''}`}
                  placeholder="e.g. Ergonomic Office Chair"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={50}
                  required
                />
              </div>
              {errors.name && (
                <span className="error-message" id="name-error-msg">
                  {errors.name}
                </span>
              )}
            </div>

            {/* Price Input */}
            <div className="form-group">
              <label htmlFor="item-price-input" className="form-label">
                Price (INR)
              </label>
              <div className="input-container">
                <span className="input-icon">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M6 4h12M6 9h12M6 4a5 5 0 0 1 5 5H6m-1 5l8 8"></path>
                  </svg>
                </span>
                <input
                  type="number"
                  id="item-price-input"
                  className={`form-input ${errors.price ? 'error' : ''}`}
                  placeholder="0.00"
                  step="0.01"
                  min="0.01"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  required
                />
              </div>
              {errors.price && (
                <span className="error-message" id="price-error-msg">
                  {errors.price}
                </span>
              )}
            </div>

            {/* Form Actions */}
            <div className="form-actions">
              <button 
                type="button" 
                className="btn-secondary" 
                onClick={closeForm}
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="btn-submit"
                id="btn-submit-item"
                disabled={isSubmitting}
              >
                {isSubmitting ? (editingItem ? 'Saving...' : 'Adding...') : (editingItem ? 'Save Changes' : 'Add to Cart')}
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};
