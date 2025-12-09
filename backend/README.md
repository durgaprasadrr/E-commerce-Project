# E-commerce Backend (Node.js + Express + MongoDB)

Simple backend API for an e-commerce app.

## Setup

```bash
cd backend
npm install
cp .env.example .env  # update MONGO_URI if needed
npm run dev
```

Then seed products:

```bash
curl -X POST http://localhost:5000/api/products/seed
```
