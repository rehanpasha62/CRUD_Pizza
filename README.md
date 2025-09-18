# 🍕 Pizza Store CRUD API

## Overview
This is a simple Express.js application to perform CRUD operations on pizza store items.  
The app uses in-memory storage (no database).  

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run the Server
```bash
npm start
```
Server will start at `http://localhost:5000`

---

## 📌 API Endpoints

| Method | Endpoint       | Description          | Example Body |
|--------|---------------|----------------------|--------------|
| GET    | /pizza        | Get all pizzas       | - |
| GET    | /pizza/:id    | Get pizza by ID      | - |
| POST   | /pizza        | Add a new pizza      | `{ "name": "Veggie", "price": 300 }` |
| PUT    | /pizza/:id    | Update pizza by ID   | `{ "name": "Cheese Burst" }` |
| DELETE | /pizza/:id    | Delete pizza by ID   | - |

---

## 🧪 Testing with Postman

1. **Get all pizzas**
   - GET `http://localhost:5000/pizza`

2. **Get pizza by ID**
   - GET `http://localhost:5000/pizza/1`

3. **Add new pizza**
   - POST `http://localhost:5000/pizza`
   - Body: `{ "name": "Veggie", "price": 300 }`

4. **Update pizza**
   - PUT `http://localhost:5000/pizza/2`
   - Body: `{ "price": 400 }`

5. **Delete pizza**
   - DELETE `http://localhost:5000/pizza/1`

---

## 📚 Notes
- This project uses **nodemon** for auto-restart during development.
- Data is stored **in-memory**, so it resets when the server restarts.
