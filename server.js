// server.js
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(bodyParser.json());

const requests = [];

app.get('/categories', (req, res) => {
  res.json(['Travel Stay', 'Banquets Venues', 'Retail']);
});

app.post('/banquets/request', (req, res) => {
  requests.push(req.body);
  res.json({ message: 'Request submitted successfully', data: req.body });
});

app.get('/banquets/requests', (req, res) => {
  res.json(requests);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
