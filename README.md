# ShoeVerse Server

## Run locally
npm install
npm run dev

## Required env
- PORT
- MONGODB_URI
- JWT_SECRET
- CLIENT_URL

## Main routes
- GET /api/test
- GET /api/products
- GET /api/products/:id
- POST /api/auth/register
- POST /api/auth/login
- GET /api/auth/me
- GET /api/cart
- POST /api/cart
- PUT /api/cart/:itemId
- DELETE /api/cart/:itemId
- POST /api/orders
- GET /api/orders/my