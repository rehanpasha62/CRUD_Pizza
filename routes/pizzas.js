const express = require('express');
const router = express.Router();

// In-memory storage with 10 pizzas
let pizzas = [
  { id: 1, name: "Margherita", price: 250 },
  { id: 2, name: "Pepperoni", price: 350 },
  { id: 3, name: "Veggie Supreme", price: 300 },
  { id: 4, name: "Cheese Burst", price: 400 },
  { id: 5, name: "BBQ Chicken", price: 450 },
  { id: 6, name: "Paneer Tikka", price: 320 },
  { id: 7, name: "Hawaiian", price: 380 },
  { id: 8, name: "Mexican Green Wave", price: 360 },
  { id: 9, name: "Farmhouse", price: 340 },
  { id: 10, name: "Deluxe Veggie", price: 370 }
];

// Get all pizzas
router.get('/', (req, res) => {
  res.json(pizzas);
});

// Get a single pizza by ID
router.get('/:id', (req, res) => {
  const pizza = pizzas.find(p => p.id === parseInt(req.params.id));
  if (!pizza) return res.status(404).send("Pizza not found");
  res.json(pizza);
});

// Add a new pizza
router.post('/', (req, res) => {
  const newPizza = {
    id: pizzas.length + 1,
    name: req.body.name,
    price: req.body.price
  };
  pizzas.push(newPizza);
  res.status(201).json(newPizza);
});

// Update a pizza
router.put('/:id', (req, res) => {
  const pizza = pizzas.find(p => p.id === parseInt(req.params.id));
  if (!pizza) return res.status(404).send("Pizza not found");

  pizza.name = req.body.name || pizza.name;
  pizza.price = req.body.price || pizza.price;

  res.json(pizza);
});

// Delete a pizza
router.delete('/:id', (req, res) => {
  pizzas = pizzas.filter(p => p.id !== parseInt(req.params.id));
  res.send("Pizza deleted");
});

module.exports = router;
