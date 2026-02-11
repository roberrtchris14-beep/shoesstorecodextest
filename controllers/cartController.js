/**
 * Cart Controller
 * Handles all cart-related operations.
 */

const { cart, products } = require("../data/store");

/**
 * Build a cart response with totals.
 */
function buildCartResponse() {
  const items = cart.map((item) => {
    const lineTotal = Number((item.price * item.quantity).toFixed(2));
    return {
      productId: item.productId,
      name: item.name,
      image: item.image,
      unitPrice: item.price,
      quantity: item.quantity,
      lineTotal,
    };
  });

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = Number(
    items.reduce((sum, item) => sum + item.lineTotal, 0).toFixed(2)
  );

  return {
    items,
    totalItems,
    totalAmount,
  };
}

/**
 * Validate numeric product id and quantity in request body.
 */
function validateBody(productId, quantity) {
  if (!Number.isInteger(productId) || productId <= 0) {
    return "productId must be a positive integer.";
  }

  if (!Number.isInteger(quantity) || quantity <= 0) {
    return "quantity must be a positive integer.";
  }

  return null;
}

/**
 * GET /cart
 * Return current cart state.
 */
function getCart(req, res) {
  return res.status(200).json({
    success: true,
    data: buildCartResponse(),
  });
}

/**
 * POST /cart/add
 * Add item to cart or increase quantity if item already exists.
 */
function addToCart(req, res) {
  const { productId, quantity = 1 } = req.body;

  const validationError = validateBody(productId, quantity);
  if (validationError) {
    return res.status(400).json({ success: false, message: validationError });
  }

  const product = products.find((p) => p.id === productId);
  if (!product) {
    return res
      .status(404)
      .json({ success: false, message: "Product not found." });
  }

  const existingCartItem = cart.find((item) => item.productId === productId);
  const currentQty = existingCartItem ? existingCartItem.quantity : 0;
  const requestedQty = currentQty + quantity;

  if (requestedQty > product.stock) {
    return res.status(400).json({
      success: false,
      message: `Only ${product.stock} item(s) available in stock.`,
    });
  }

  if (existingCartItem) {
    existingCartItem.quantity = requestedQty;
  } else {
    cart.push({
      productId: product.id,
      name: product.name,
      image: product.image,
      price: product.price,
      quantity,
    });
  }

  return res.status(200).json({
    success: true,
    message: "Product added to cart.",
    data: buildCartResponse(),
  });
}

/**
 * POST /cart/remove
 * Reduce quantity or remove item from cart fully.
 */
function removeFromCart(req, res) {
  const { productId, quantity = 1 } = req.body;

  const validationError = validateBody(productId, quantity);
  if (validationError) {
    return res.status(400).json({ success: false, message: validationError });
  }

  const cartIndex = cart.findIndex((item) => item.productId === productId);
  if (cartIndex === -1) {
    return res
      .status(404)
      .json({ success: false, message: "Product is not in cart." });
  }

  const currentItem = cart[cartIndex];

  if (quantity >= currentItem.quantity) {
    cart.splice(cartIndex, 1);
    return res.status(200).json({
      success: true,
      message: "Product removed from cart.",
      data: buildCartResponse(),
    });
  }

  currentItem.quantity -= quantity;

  return res.status(200).json({
    success: true,
    message: "Cart quantity updated.",
    data: buildCartResponse(),
  });
}

module.exports = {
  buildCartResponse,
  getCart,
  addToCart,
  removeFromCart,
};
