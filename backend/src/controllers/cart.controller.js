const { validationResult } = require('express-validator');
const cartService = require('../services/cart.service');

/**
 * Get all cart items
 */
const getCartItems = async (req, res, next) => {
  try {
    const items = await cartService.getAllItems();
    res.status(200).json(items);
  } catch (error) {
    next(error);
  }
};

/**
 * Add a new item to the cart
 */
const addCartItem = async (req, res, next) => {
  try {
    // Check validation errors from express-validator
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, price } = req.body;
    const newItem = await cartService.createItem({ name, price });
    res.status(201).json(newItem);
  } catch (error) {
    next(error);
  }
};

/**
 * Update an existing cart item by ID
 */
const updateCartItem = async (req, res, next) => {
  try {
    // Check validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { id } = req.params;
    const { name, price } = req.body;

    const updatedItem = await cartService.updateItem(id, { name, price });
    if (!updatedItem) {
      return res.status(404).json({ message: 'Cart item not found' });
    }

    res.status(200).json(updatedItem);
  } catch (error) {
    next(error);
  }
};

/**
 * Delete a cart item by ID
 */
const removeCartItem = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deletedItem = await cartService.deleteItem(id);
    
    if (!deletedItem) {
      return res.status(404).json({ message: 'Cart item not found' });
    }

    res.status(200).json({ 
      message: 'Item removed successfully',
      id: deletedItem.id 
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCartItems,
  addCartItem,
  updateCartItem,
  removeCartItem
};
