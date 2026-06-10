import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';

export const CartList = () => {
  const { cart, removeItem, openForm, editingItem, loading, error, retryFetch } = useContext(CartContext);

  // Helper to format currency
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(value);
  };

  // Helper to get initials for item avatar
  const getInitials = (name) => {
    return name
      ? name
          .split(' ')
          .map((n) => n[0])
          .slice(0, 2)
          .join('')
          .toUpperCase()
      : 'IT';
  };

  if (loading) {
    return (
      <div className="panel">
        <style>{`
          @keyframes pulse {
            0%, 100% { opacity: 0.4; }
            50% { opacity: 0.8; }
          }
          .skeleton-item {
            animation: pulse 1.5s infinite ease-in-out;
          }
        `}</style>
        <div className="panel-header">
          <h2 className="panel-title">
            Shopping Cart
            <span className="badge" style={{ opacity: 0.5 }}>...</span>
          </h2>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', padding: '0.5rem 0' }}>
          {[1, 2, 3].map((n) => (
            <div key={n} className="cart-item skeleton-item" style={{ opacity: 0.5, pointerEvents: 'none' }}>
              <div className="item-avatar" style={{ background: 'var(--glass-border)', borderColor: 'transparent', color: 'transparent' }}>
                ..
              </div>
              <div className="item-details">
                <div style={{ width: '130px', height: '14px', background: 'var(--glass-border)', borderRadius: '4px', marginBottom: '6px' }}></div>
                <div style={{ width: '70px', height: '12px', background: 'var(--glass-border)', borderRadius: '4px' }}></div>
              </div>
              <div></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="panel" style={{ borderColor: 'rgba(239, 68, 68, 0.25)' }}>
        <div className="panel-header">
          <h2 className="panel-title" style={{ color: 'var(--color-danger)' }}>
            Connection Error
          </h2>
        </div>
        <div className="empty-state" style={{ padding: '2rem 1rem' }}>
          <div className="empty-icon" style={{ color: 'var(--color-danger)' }}>
            <svg
              width="64"
              height="64"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
              <line x1="12" y1="9" x2="12" y2="13"></line>
              <line x1="12" y1="17" x2="12.01" y2="17"></line>
            </svg>
          </div>
          <h3 className="empty-title">Could Not Load Cart</h3>
          <p className="empty-text" style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', maxWidth: '320px' }}>
            {error}
          </p>
          <button
            className="btn-primary"
            onClick={retryFetch}
            style={{ marginTop: '0.5rem', background: 'linear-gradient(135deg, var(--color-danger), var(--color-danger-hover))', boxShadow: 'none' }}
          >
            Reconnect Server
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="panel">
      <div className="panel-header">
        <h2 className="panel-title">
          Shopping Cart
          <span className="badge">{cart.length}</span>
        </h2>
        <button
          className="btn-primary"
          onClick={() => openForm(null)}
          title="Add new item"
          id="btn-add-item-trigger"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          Add Item
        </button>
      </div>

      {cart.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">
            <svg
              width="80"
              height="80"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
          </div>
          <h3 className="empty-title">Your cart is empty</h3>
          <p className="empty-text">
            Add some items to get started with your premium shopping cart experience.
          </p>
          <button
            className="btn-primary"
            onClick={() => openForm(null)}
            style={{ marginTop: '0.5rem' }}
          >
            Add First Item
          </button>
        </div>
      ) : (
        <ul className="cart-items-list">
          {cart.map((item) => {
            const isEditing = editingItem && editingItem.id === item.id;
            return (
              <li
                key={item.id}
                className={`cart-item ${isEditing ? 'editing' : ''}`}
              >
                <div className="item-avatar">
                  {getInitials(item.name)}
                </div>
                <div className="item-details">
                  <span className="item-name">{item.name}</span>
                  <span className="item-price">{formatCurrency(item.price)}</span>
                </div>
                <div className="item-actions">
                  <button
                    className="btn-icon edit"
                    onClick={() => openForm(item)}
                    title="Edit item"
                    aria-label={`Edit ${item.name}`}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                      <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                    </svg>
                  </button>
                  <button
                    className="btn-icon delete"
                    onClick={() => removeItem(item.id)}
                    title="Remove item"
                    aria-label={`Remove ${item.name}`}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="3 6 5 6 21 6"></polyline>
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                      <line x1="10" y1="11" x2="10" y2="17"></line>
                      <line x1="14" y1="11" x2="14" y2="17"></line>
                    </svg>
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};
