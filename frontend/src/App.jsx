import React, { useContext } from 'react';
import { CartProvider, CartContext } from './context/CartContext';
import { CartList } from './components/CartList';
import { CartSummary } from './components/CartSummary';
import { ItemForm } from './components/ItemForm';

const AppContent = () => {
  const { theme, toggleTheme } = useContext(CartContext);

  return (
    <div className="app-container">
      {/* Premium Header */}
      <header className="app-header">
        <div className="brand-section">
          <div className="logo-icon">A</div>
          <h1 className="app-title">ApexCart</h1>
        </div>
        <div className="header-actions">
          <button
            className="theme-toggle-btn"
            onClick={toggleTheme}
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle theme"
            id="theme-toggler"
          >
            {theme === 'dark' ? (
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="5"></circle>
                <line x1="12" y1="1" x2="12" y2="3"></line>
                <line x1="12" y1="21" x2="12" y2="23"></line>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                <line x1="1" y1="12" x2="3" y2="12"></line>
                <line x1="21" y1="12" x2="23" y2="12"></line>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
              </svg>
            ) : (
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
              </svg>
            )}
          </button>
        </div>
      </header>

      {/* Main Responsive Grid */}
      <main className="main-grid">
        <CartList />
        <CartSummary />
      </main>

      {/* Slide-over Form Drawer */}
      <ItemForm />

      {/* Footer */}
      <footer className="app-footer">
        <p>ApexCart © {new Date().getFullYear()} — All Rights Reserved.</p>
        <p style={{ marginTop: '0.25rem', fontSize: '0.75rem' }}>
          By Precint Technologies
        </p>
      </footer>
    </div>
  );
};

function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}

export default App;
