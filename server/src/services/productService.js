const Product = require('../models/Product');

const getFeaturedProducts = async () => {
  return await Product.find({ isFeatured: true }).limit(8);
};

module.exports = {
  getFeaturedProducts
};