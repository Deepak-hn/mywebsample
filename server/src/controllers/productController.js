const Product = require('../models/Product');

const getProducts = async (req, res) => {
  const products = await Product.find({}).sort({ createdAt: -1 });
  res.json(products);
};

const getProductById = async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  res.json(product);
};

const createProduct = async (req, res) => {
  const {
    name,
    brand,
    description,
    price,
    countInStock,
    category,
    image,
    images,
    sizes,
    colors,
    model3dUrl,
    isFeatured
  } = req.body;

  const product = await Product.create({
    name,
    brand,
    description,
    price,
    countInStock,
    category,
    image,
    images,
    sizes,
    colors,
    model3dUrl,
    isFeatured
  });

  res.status(201).json(product);
};

module.exports = {
  getProducts,
  getProductById,
  createProduct
};