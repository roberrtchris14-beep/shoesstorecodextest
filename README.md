# Shoe Store Fullstack

A beginner-friendly full-stack Shoes E-commerce demo.

## Project Overview
- Backend API built with Node.js + Express and in-memory storage.
- Frontend built with vanilla HTML/CSS/JavaScript using `fetch` to call backend APIs.
- Features: product listing, cart management, quantity changes, and checkout/order creation.

## Tech Stack
- **Frontend:** HTML, CSS, JavaScript (no framework)
- **Backend:** Node.js, Express.js
- **Data Layer:** In-memory arrays (no database)
- **Deployment Targets:** Render (backend), Netlify (frontend)

## Run Locally

### 1) Start backend
```bash
npm install
npm start
```
Backend runs at `http://localhost:3000`.

### 2) Start frontend
In another terminal:
```bash
python3 -m http.server 4173 --bind 0.0.0.0
```
Open: `http://localhost:4173/index.html`

## API Endpoints
- `GET /products`
- `GET /cart`
- `POST /cart/add`
- `POST /cart/remove`
- `POST /orders`
- `GET /orders`

Example cart payload:
```json
{
  "productId": 1,
  "quantity": 1
}
```

## Live Demo Links
- **GitHub Repository:** `https://github.com/<your-username>/shoe-store-fullstack`
- **Backend Live URL:** `https://<your-render-service>.onrender.com`
- **Frontend Live URL:** `https://<your-netlify-site>.netlify.app`

## Notes
- Data resets when the backend restarts (in-memory store).
- CORS is enabled in backend for frontend/backend cross-origin requests.
