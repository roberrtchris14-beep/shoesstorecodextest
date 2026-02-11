/**
 * Product Controller
 * Handles product listing endpoints.
 */

const { products } = require("../data/store");

/**
 * GET /products
 * Return all available shoes.
 */
function getProducts(req, res) {
  return res.status(200).json({
    success: true,
    count: products.length,
    data: products,
  });
}

module.exports = {
  getProducts,
};
