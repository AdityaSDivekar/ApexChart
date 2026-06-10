const express = require('express');
const { body, param } = require('express-validator');
const cartController = require('../controllers/cart.controller');

const router = express.Router();

// Validation rules
const itemValidationRules = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Item name is required')
    .isLength({ min: 3, max: 50 })
    .withMessage('Item name must be between 3 and 50 characters'),
  body('price')
    .notEmpty()
    .withMessage('Price is required')
    .isFloat({ min: 0.01 })
    .withMessage('Price must be greater than 0.00')
];

const idValidationRules = [
  param('id')
    .isMongoId()
    .withMessage('Invalid item ID format')
];

// GET: Retrieve all cart items
router.get('/', cartController.getCartItems);

// POST: Add a new cart item
router.post('/', itemValidationRules, cartController.addCartItem);

// PUT: Update an existing cart item by ID
router.put('/:id', [...idValidationRules, ...itemValidationRules], cartController.updateCartItem);

// DELETE: Remove a cart item by ID
router.delete('/:id', idValidationRules, cartController.removeCartItem);

module.exports = router;
