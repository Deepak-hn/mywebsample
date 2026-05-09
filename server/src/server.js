const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const morgan = require('morgan');

dotenv.config();

const app = express();

app.use(
  cors({
    origin: ['http://localhost:5173', process.env.CLIENT_URL].filter(Boolean),
    credentials: true
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

const orders = [];

const products = [
  {
    _id: '1',
    name: 'Air Flex Runner',
    brand: 'Nike',
    price: 3499,
    image: 'https://via.placeholder.com/300x300?text=Shoe+1',
    heroAccent: ['#5e1614', '#12090b', '#d69a57'],
    accent: ['#5e1614', '#12090b', '#d69a57']
  },
  {
    _id: '2',
    name: 'Street High Neo',
    brand: 'Adidas',
    price: 4299,
    image: 'https://via.placeholder.com/300x300?text=Shoe+2',
    heroAccent: ['#1d3557', '#0b1320', '#7fb3ff'],
    accent: ['#1d3557', '#0b1320', '#7fb3ff']
  },
  {
    _id: '3',
    name: 'Court Vision Edge',
    brand: 'Puma',
    price: 3899,
    image: 'https://via.placeholder.com/300x300?text=Shoe+3',
    heroAccent: ['#4a2f1b', '#120d09', '#f0c27b'],
    accent: ['#4a2f1b', '#120d09', '#f0c27b']
  }
];

app.get('/', (req, res) => {
  res.json({ success: true, message: 'ShoeVerse API is running' });
});

app.get('/api/test', (req, res) => {
  res.json({ success: true, message: 'Backend connected successfully' });
});

app.get('/api/products', (req, res) => {
  res.json(products);
});

app.post('/api/orders', (req, res) => {
  const {
    items,
    shippingAddress,
    paymentMethod,
    itemsPrice,
    shippingPrice,
    taxPrice,
    totalPrice
  } = req.body;

  if (!items || !items.length) {
    return res.status(400).json({ message: 'No order items' });
  }

  if (
    !shippingAddress ||
    !shippingAddress.fullName ||
    !shippingAddress.phone ||
    !shippingAddress.address ||
    !shippingAddress.city ||
    !shippingAddress.state ||
    !shippingAddress.pincode
  ) {
    return res.status(400).json({ message: 'Delivery address is incomplete' });
  }

  if (!paymentMethod) {
    return res.status(400).json({ message: 'Payment method is required' });
  }

  const order = {
    _id: Date.now().toString(),
    items,
    shippingAddress,
    paymentMethod,
    paymentStatus: paymentMethod === 'COD' ? 'pending' : 'paid',
    orderStatus: 'placed',
    itemsPrice,
    shippingPrice,
    taxPrice,
    totalPrice,
    createdAt: new Date().toISOString()
  };

  orders.push(order);

  res.status(201).json(order);
});

app.get('/api/orders', (req, res) => {
  res.json(orders);
});

app.get('/api/orders/:id', (req, res) => {
  const order = orders.find((item) => item._id === req.params.id);

  if (!order) {
    return res.status(404).json({ message: 'Order not found' });
  }

  res.json(order);
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});