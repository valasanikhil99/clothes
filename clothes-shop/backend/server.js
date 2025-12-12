require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const orderRoutes = require('./routes/order');
const webhookRoutes = require('./routes/webhook');
const shipperRoutes = require('./routes/shipper');

const app = express();
app.use(cors());

// for json endpoints
app.use(bodyParser.json());

// mounting
app.use('/api', orderRoutes);
app.use('/webhook', webhookRoutes);
app.use('/shipper', shipperRoutes);

// basic health
app.get('/', (req,res) => res.send('clothes-shop backend running'));

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`Server listening on ${port}`));