import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';

export const CartSummary = () => {
  const { cart } = useContext(CartContext);

  // Calculate values
  const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
  const taxRate = 0.08; // 8% tax
  const tax = subtotal * taxRate;
  
  // Free shipping over ₹20,000
  const freeShippingThreshold = 20000;
  const shippingFee = subtotal > 0 && subtotal < freeShippingThreshold ? 499.00 : 0.00;
  const total = subtotal + tax + shippingFee;

  // Shipping progress helper
  const progressPercent = Math.min((subtotal / freeShippingThreshold) * 100, 100);
  const remainingForFreeShipping = freeShippingThreshold - subtotal;

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(value);
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;
    alert(`🎉 Checkout successful!\nTotal charged: ${formatCurrency(total)}\nThank you for shopping with ApexCart!`);
  };

  return (
    <div className="panel" style={{ height: 'fit-content' }}>
      <div className="panel-header">
        <h2 className="panel-title">
          Order Summary
        </h2>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        {/* Dynamic Shipping Message */}
        {subtotal > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div className={`shipping-badge ${shippingFee === 0 ? '' : 'locked'}`}>
              {shippingFee === 0 ? (
                <>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  <span>You've unlocked FREE Shipping!</span>
                </>
              ) : (
                <>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <rect x="1" y="3" width="15" height="13"></rect>
                    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
                    <circle cx="5.5" cy="18.5" r="2.5"></circle>
                    <circle cx="18.5" cy="18.5" r="2.5"></circle>
                  </svg>
                  <span>Add {formatCurrency(remainingForFreeShipping)} more for FREE Shipping</span>
                </>
              )}
            </div>
            
            {/* Progress Bar */}
            <div style={{
              width: '100%',
              height: '6px',
              backgroundColor: 'var(--glass-border)',
              borderRadius: 'var(--radius-full)',
              overflow: 'hidden',
              marginTop: '0.25rem'
            }}>
              <div style={{
                width: `${progressPercent}%`,
                height: '100%',
                background: 'linear-gradient(90deg, var(--color-primary), var(--color-secondary))',
                borderRadius: 'var(--radius-full)',
                transition: 'width var(--transition-normal)'
              }}></div>
            </div>
          </div>
        )}

        {/* Cost Breakdown */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '0.5rem' }}>
          <div className="summary-row">
            <span>Subtotal ({cart.length} {cart.length === 1 ? 'item' : 'items'})</span>
            <span>{formatCurrency(subtotal)}</span>
          </div>

          <div className="summary-row">
            <span>Estimated Tax (8%)</span>
            <span>{formatCurrency(tax)}</span>
          </div>

          <div className="summary-row">
            <span>Shipping</span>
            <span>
              {subtotal === 0 
                ? formatCurrency(0) 
                : shippingFee === 0 
                  ? 'FREE' 
                  : formatCurrency(shippingFee)
              }
            </span>
          </div>

          <div className="summary-row total">
            <span>Total</span>
            <span className="price">{formatCurrency(total)}</span>
          </div>
        </div>

        {/* Checkout Button */}
        <button
          className="btn-primary"
          style={{ 
            width: '100%', 
            justifyContent: 'center', 
            padding: '0.85rem',
            marginTop: '0.75rem',
            fontSize: '1rem' 
          }}
          disabled={cart.length === 0}
          onClick={handleCheckout}
          id="btn-checkout"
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
            <rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect>
            <line x1="1" y1="10" x2="23" y2="10"></line>
          </svg>
          Secure Checkout
        </button>
      </div>
    </div>
  );
};
