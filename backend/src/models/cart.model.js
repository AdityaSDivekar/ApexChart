const mongoose = require('mongoose');

const CartItemSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Item name is required'],
      trim: true,
      minlength: [3, 'Item name must be at least 3 characters'],
      maxlength: [50, 'Item name cannot exceed 50 characters']
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0.01, 'Price must be greater than 0.00']
    }
  },
  {
    timestamps: true
  }
);

// Map the virtual 'id' to get string representation of _id
CartItemSchema.virtual('id').get(function () {
  return this._id.toHexString();
});

// Ensure virtual fields are serialised
CartItemSchema.set('toJSON', {
  virtuals: true,
  transform: (doc, ret) => {
    delete ret._id;
    delete ret.__v;
    return ret;
  }
});

const CartItem = mongoose.model('CartItem', CartItemSchema);

module.exports = CartItem;
