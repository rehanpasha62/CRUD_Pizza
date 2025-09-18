const express = require('express');
const routes = require('./routes/pizzas.js');

const app = express();
const PORT = 5000;

app.use(express.json());  // Middleware for JSON
app.use("/pizza", routes);

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
