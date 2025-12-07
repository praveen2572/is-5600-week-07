const express = require("express");
const cors = require("cors");
const app = express();

app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET,POST");
  res.header("Access-Control-Allow-Headers", "Content-Type");
  next();
});

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API running");
});

app.get("/products", (req, res) => {
  res.json([
    { id: 1, name: "Keyboard", price: 50 },
    { id: 2, name: "Mouse", price: 30 },
    { id: 3, name: "Monitor", price: 200 }
  ]);
});

let orders = [];

app.get("/orders", (req, res) => {
  res.json(orders);
});

app.post("/orders", (req, res) => {
  const order = {
    id: orders.length + 1,
    items: req.body.items
  };
  orders.push(order);
  res.json(order);
});

app.listen(4000, () => {
  console.log("API running on port 4000");
});
