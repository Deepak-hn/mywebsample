const Cart = require('../models/Cart');
const Product = require('../models/Product');

const getCart = async (req, res) => {
  let cart = await Cart.findOne({ user: req.user._id }).populate('items.product');

  if (!cart) {
    cart = await Cart.create({
      user: req.user._id,
      items: []
    });
  }

  res.json(cart);
};

const addToCart = async (req, res) => {
  const { productId, qty = 1, size = '', color = '' } = req.body;

  const product = await Product.findById(productId);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  let cart = await Cart.findOne({ user: req.user._id });

  if (!cart) {
    cart = await Cart.create({
      user: req.user._id,
      items: []
    });
  }

  const existingItem = cart.items.find(
    (item) =>
      item.product.toString() === productId &&
      item.size === size &&
      item.color === color
  );

  if (existingItem) {
    existingItem.qty += Number(qty);
  } else {
    cart.items.push({
      product: product._id,
      name: product.name,
      image: product.image,
      price: product.price,
      qty: Number(qty),
      size,
      color
    });
  }

  await cart.save();
  res.status(201).json(cart);
};

const updateCartItemQty = async (req, res) => {
  const { itemId } = req.params;
  const { qty } = req.body;

  const cart = await Cart.findOne({ user: req.user._id });

  if (!cart) {
    res.status(404);
    throw new Error('Cart not found');
  }

  const item = cart.items.id(itemId);

  if (!item) {
    res.status(404);
    throw new Error('Cart item not found');
  }

  item.qty = Number(qty);

  if (item.qty <= 0) {
    item.deleteOne();
  }

  await cart.save();
  res.json(cart);
};

const removeFromCart = async (req, res) => {
  const { itemId } = req.params;

  const cart = await Cart.findOne({ user: req.user._id });

  if (!cart) {
    res.status(404);
    throw new Error('Cart not found');
  }

  const item = cart.items.id(itemId);

  if (!item) {
    res.status(404);
    throw new Error('Cart item not found');
  }

  item.deleteOne();
  await cart.save();

  res.json(cart);
};

module.exports = {
  getCart,
  addToCart,
  updateCartItemQty,
  removeFromCart
};