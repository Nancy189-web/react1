const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
app.use(cors());
app.use(express.json());

const dataDir = path.join(__dirname, 'data');

function readJSON(name){
  const p = path.join(dataDir, name);
  if(!fs.existsSync(p)) return [];
  return JSON.parse(fs.readFileSync(p));
}
function writeJSON(name, data){
  const p = path.join(dataDir, name);
  fs.writeFileSync(p, JSON.stringify(data, null, 2));
}

// PRODUCTS
app.get('/api/products', (req, res) => {
  res.json(readJSON('products.json'));
});

app.post('/api/products', (req, res) => {
  const products = readJSON('products.json');
  const product = { id: uuidv4(), ...req.body };
  products.push(product);
  writeJSON('products.json', products);
  res.status(201).json(product);
});

app.put('/api/products/:id', (req, res) => {
  const products = readJSON('products.json');
  const idx = products.findIndex(p => p.id === req.params.id);
  if(idx === -1) return res.status(404).json({ error: 'Product not found' });
  products[idx] = { ...products[idx], ...req.body };
  writeJSON('products.json', products);
  res.json(products[idx]);
});

app.delete('/api/products/:id', (req, res) => {
  let products = readJSON('products.json');
  const before = products.length;
  products = products.filter(p => p.id !== req.params.id);
  writeJSON('products.json', products);
  res.json({ deleted: before - products.length });
});

// STOCK TRANSACTION: { productId, change, type, note }
app.post('/api/stock', (req, res) => {
  const { productId, change, type, note } = req.body;
  const products = readJSON('products.json');
  const idx = products.findIndex(p => p.id === productId);
  if(idx === -1) return res.status(404).json({ error: 'Product not found' });
  products[idx].quantity = Number(products[idx].quantity || 0) + Number(change);
  writeJSON('products.json', products);

  const transactions = readJSON('stock_transactions.json');
  const tx = { id: uuidv4(), productId, change: Number(change), type, note, date: new Date().toISOString() };
  transactions.push(tx);
  writeJSON('stock_transactions.json', transactions);

  res.json({ product: products[idx], transaction: tx });
});

// SALES
app.get('/api/sales', (req, res) => {
  res.json(readJSON('sales.json'));
});

app.post('/api/sales', (req, res) => {
  const { productId, quantity, customerId, price } = req.body;
  const products = readJSON('products.json');
  const idx = products.findIndex(p => p.id === productId);
  if(idx === -1) return res.status(404).json({ error: 'Product not found' });
  if(products[idx].quantity < quantity) return res.status(400).json({ error: 'Insufficient stock' });

  products[idx].quantity -= quantity;
  writeJSON('products.json', products);

  const sales = readJSON('sales.json');
  const sale = { id: uuidv4(), productId, quantity: Number(quantity), customerId: customerId||null, total: Number(price)*Number(quantity), date: new Date().toISOString() };
  sales.push(sale);
  writeJSON('sales.json', sales);

  res.status(201).json(sale);
});

// CUSTOMERS
app.get('/api/customers', (req, res) => {
  res.json(readJSON('customers.json'));
});

app.post('/api/customers', (req, res) => {
  const customers = readJSON('customers.json');
  const customer = { id: uuidv4(), ...req.body };
  customers.push(customer);
  writeJSON('customers.json', customers);
  res.status(201).json(customer);
});

// REPORTS: basic totals
app.get('/api/reports/summary', (req, res) => {
  const products = readJSON('products.json');
  const sales = readJSON('sales.json');
  const lowStock = products.filter(p => Number(p.quantity) <= 5);
  const totalSales = sales.reduce((s, r) => s + (r.total || 0), 0);
  res.json({
    productsCount: products.length,
    lowStockCount: lowStock.length,
    totalSales,
    lowStock
  });
});

// Serve
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log('Backend running on port', PORT));
