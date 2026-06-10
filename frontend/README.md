# ApexCart — Frontend Portal

ApexCart is a premium, fully-responsive React shopping cart application styled with custom Vanilla CSS featuring micro-animations, theme toggles, fluid card interactions, and instant checkout simulations.

## Technical Stack
*   **Core:** React 19, JavaScript (ES6+)
*   **Build Tool:** Vite
*   **Styling:** Custom Vanilla CSS (Dark/Light mode support)

## Features
1.  **Dynamic Cart Items:** Fetches all item cards dynamically from the MongoDB Express backend.
2.  **Interactive Drawer Dialog:** A beautifully styled glassmorphism modal to add new items or edit existing ones.
3.  **Submission Protection:** Automatically locks and disables the submit button during API calls to block accidental duplicate/double-click submissions.
4.  **Free Shipping Progress Bar:** Dynamic Indian Rupee (INR) progress indicator showing how close the customer is to unlocking free shipping (threshold set at ₹20,000).
5.  **Skeleton Loading:** Modern pulse loaders displayed during initial data fetch operations.
6.  **Network Error Alerting:** A user-friendly reconnection screen with a manual retry button in case the database server is offline.
7.  **Theme Sync:** Toggle between Dark Mode (default) and Light Mode, with settings persisted in local storage.

---

## Directory Structure
```text
frontend/
├── src/
│   ├── assets/       # Media assets
│   ├── components/   # UI elements (CartList, CartSummary, ItemForm)
│   ├── context/      # Context API state management (CartContext.jsx)
│   ├── App.jsx       # Layout orchestrator
│   ├── index.css     # CSS variable token system & typography rules
│   └── main.jsx      # Vite entry point
├── package.json
└── README.md
```

---

# Setup & Running Locally

### Prerequisites
Make sure you have Node.js (version 18+) installed.

### 1. Install Dependencies
Navigate to the frontend directory and install npm packages:
```bash

npm install

```

### 2. Run Development Server
Start Vite's development server:
```bash
npm run dev
```
By default, the server runs on `http://localhost:5173` (or `http://localhost:5174` if port 5173 is occupied).

### 3. Build for Production
To bundle the assets for deployment:
```bash
npm run build
```
The optimized bundle will be compiled into the `dist/` directory.
