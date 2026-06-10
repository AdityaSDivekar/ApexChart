const CartItem = require('../models/cart.model');

// Seed default products if database is empty
const seedInitialData = async () => {
  try {
    const count = await CartItem.countDocuments();
    if (count === 0) {
      console.log('Database is empty. Seeding initial cart items...');
      const initialCart = [
        { name: 'Premium Wireless Headphones', price: 12999 },
        { name: 'Mechanical Gaming Keyboard', price: 6499 },
        { name: 'Ergonomic MX Mouse', price: 4199 }
      ];
      await CartItem.create(initialCart);
      console.log('Initial cart items seeded successfully.');
    }
  } catch (error) {
    console.error(`Error seeding initial data: ${error.message}`);
  }
};

/**
 * Get all cart items from the database
 * Sort by createdAt desc to match frontend's newest-first order
 */
const getAllItems = async () => {
  return await CartItem.find({}).sort({ createdAt: -1 });
};

/**
 * Add a new item to the cart
 * @param {Object} itemData - { name, price }
 */
const createItem = async (itemData) => {
  const newItem = new CartItem(itemData);
  return await newItem.save();
};

/**
 * Update an existing item in the cart by ID
 * @param {String} id
 * @param {Object} updateData - { name, price }
 */
const updateItem = async (id, updateData) => {
  return await CartItem.findByIdAndUpdate(
    id,
    { name: updateData.name, price: updateData.price },
    { new: true, runValidators: true }
  );
};

/**
 * Delete a cart item by ID
 * @param {String} id
 */
const deleteItem = async (id) => {
  return await CartItem.findByIdAndDelete(id);
};

module.exports = {
  seedInitialData,
  getAllItems,
  createItem,
  updateItem,
  deleteItem
};
