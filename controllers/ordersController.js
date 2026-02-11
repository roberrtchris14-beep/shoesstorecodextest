/**
 * Orders Controller
 * Handles order creation and listing.
 */

const { cart, orders, products } = require("../data/store");
const { buildCartResponse } = require("./cartController");

/**
 * GET /orders
 * List all created orders.
 */
function getOrders(req, res) {
  return res.status(200).json({
    success: true,
    count: orders.length,
    data: orders,
  });
}

/**
 * POST /orders
 * Create a new order from current cart, update stock, and clear cart.
 */
function createOrder(req, res) {
  if (cart.length === 0) {
    return res
      .status(400)
      .json({ success: false, message: "Cannot place order: cart is empty." });
  }

  // Validate stock again before order creation in case stock changed.
  for (const cartItem of cart) {
    const product = products.find((p) => p.id === cartItem.productId);

    if (!product) {
      return res.status(400).json({
        success: false,
        message: `Product with ID ${cartItem.productId} no longer exists.`,
      });
    }

    if (cartItem.quantity > product.stock) {
      return res.status(400).json({
        success: false,
        message: `Insufficient stock for ${product.name}. Available: ${product.stock}.`,
      });
    }
  }

  // Deduct stock
  for (const cartItem of cart) {
    const product = products.find((p) => p.id === cartItem.productId);
    product.stock -= cartItem.quantity;
  }

  const snapshot = buildCartResponse();
  const order = {
    id: orders.length + 1,
    items: snapshot.items,
    totalItems: snapshot.totalItems,
    totalAmount: snapshot.totalAmount,
    createdAt: new Date().toISOString(),
    status: "PLACED",
  };

  orders.push(order);

  // Clear cart after successful order
  cart.length = 0;

  return res.status(201).json({
    success: true,
    message: "Order created successfully.",
    data: order,
  });
}

module.exports = {
  getOrders,
  createOrder,
};
