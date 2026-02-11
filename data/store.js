/**
 * In-memory store for products, cart, and orders.
 * This replaces a database for now.
 */

const products = [
  {
    id: 1,
    name: "Cloud Runner X1",
    price: 89,
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=80",
    stock: 8,
  },
  {
    id: 2,
    name: "Urban Flex Pro",
    price: 105,
    image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=900&q=80",
    stock: 6,
  },
  {
    id: 3,
    name: "Aero Street Lite",
    price: 74,
    image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=900&q=80",
    stock: 10,
  },
  {
    id: 4,
    name: "Motion Grip Z",
    price: 119,
    image: "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=900&q=80",
    stock: 4,
  },
  {
    id: 5,
    name: "Nova Trek Trail",
    price: 129,
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=900&q=80",
    stock: 5,
  },
];

const cart = [];
const orders = [];

module.exports = {
  products,
  cart,
  orders,
};
