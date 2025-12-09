# MERN E-commerce Store

Simple full-stack e-commerce demo project.

## Tech Stack

- Frontend: React, Axios, CSS
- Backend: Node.js, Express.js, MongoDB (Mongoose)

## How to Run

### Backend

```bash
cd backend
npm install
cp .env.example .env
# update MONGO_URI if needed
npm run dev
```

Seed sample products:

```bash
curl -X POST http://localhost:5000/api/products/seed
```

### Frontend

```bash
cd frontend
npm install
npm start
```

## Features

- View list of products
- Add to cart
- Increase / decrease quantity
- View total price
- Demo checkout button (no payment gateway)
