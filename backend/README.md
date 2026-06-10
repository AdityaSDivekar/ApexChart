# ApexCart — Express & MongoDB Backend

The secure Node.js backend for the ApexCart application, built with Express 5 and Mongoose. It exposes a JSON REST API and utilizes security, validation, and anti-concurrency middlewares.

## Technical Stack
*   **Runtime:** Node.js
*   **Web Framework:** Express 5 (latest routing and error handling compatibility)
*   **Database Object Modeler:** Mongoose (MongoDB)
*   **Input Validation:** `express-validator`
*   **Dev Utilities:** `nodemon` (hot reloading), `dotenv` (environment variables)

## Architectural Design
Following standard enterprise patterns, the codebase uses a **Controller-Service-Model-Routes** folder structure:
*   `src/config/`: Configuration files (e.g. database connection setups).
*   `src/models/`: Mongoose Schemas definitions representing the structure of database documents.
*   `src/services/`: Direct database queries, indexing, operations, and business logic.
*   `src/controllers/`: Route request parameter processing, validation checking, and payload responses.
*   `src/routes/`: Route declarations and validation rules bindings.
*   `src/middlewares/`: Global errors, request limiters, and security interceptors.

---

## Security Features
1.  **CORS Policy:** Dynamically whitelists requests coming from the frontend development ports (`localhost:5173`, `localhost:5174`, `localhost:3000`).
2.  **Helmet:** Secures response headers against popular vulnerabilities.
3.  **Rate Limiter:** Standard API throttling (100 requests per 15-minute window per IP) using `express-rate-limit`.
4.  **NoSQL Sanitizer:** Custom middleware that deep-sanitizes request queries, headers, and bodies of any characters beginning with `$` or containing `.`, fully compatible with Express 5.
5.  **Concurrency Lock:** Custom middleware that prevents duplicate concurrent requests (e.g., from network latency or script spamming) by checking in-flight requests and blocking identical mutations with a `429` status code.

---

## API Endpoints

### Base URL: `/api/cart`

| Method | Endpoint | Description | Validations |
| :--- | :--- | :--- | :--- |
| **GET** | `/` | Retrieve all items (sorted by newest first) | None |
| **POST** | `/` | Add a new item | `name` (3-50 chars), `price` (float > 0.00) |
| **PUT** | `/:id` | Edit an item | `id` (valid MongoDB ObjectId), `name`, `price` |
| **DELETE**| `/:id` | Remove an item | `id` (valid MongoDB ObjectId) |

---

## Database Seeding
On initial startup, if the MongoDB database is empty, the service layer automatically seeds the database with the three default items:
*   *Premium Wireless Headphones* — ₹12,999.00
*   *Mechanical Gaming Keyboard* — ₹6,499.00
*   *Ergonomic MX Mouse* — ₹4,199.00

---

## Setup & Running Locally

### Prerequisites
*   Node.js installed.
*   MongoDB Server/Compass running locally on your machine.

### 1. Configure Environment Variables
Create a `.env` file in the root of the `backend/` directory:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/apex_cart
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Development Server (with hot reloading)
```bash
npm run dev
```

### 4. Run Production Server
```bash
npm start
```
