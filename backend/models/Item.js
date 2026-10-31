const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ['lost', 'found'],
      required: [true, 'Please specify whether this item was lost or found'],
    },
    itemName: {
      type: String,
      required: [true, 'Please enter the item name'],
      trim: true,
      maxlength: 100,
    },
    imageUrl: {
      type: String,
      required: [true, 'Please upload a photo'],
    },
    imagePublicId: {
      type: String, // Cloudinary public_id, used to delete the image later
    },
    description: {
      type: String,
      trim: true,
      maxlength: 500,
      default: '',
    },
    location: {
      type: String,
      required: [true, 'Please enter a location'],
      trim: true,
      maxlength: 150,
    },
    date: {
      type: Date,
      required: [true, 'Please enter a date'],
    },
    contact: {
      type: String,
      required: [true, 'Please enter contact information'],
      trim: true,
      maxlength: 100,
    },
  },
  { timestamps: true } // adds createdAt and updatedAt automatically
);

// Text index to support simple search across name, location, description
itemSchema.index({ itemName: 'text', location: 'text', description: 'text' });

module.exports = mongoose.model('Item', itemSchema);
