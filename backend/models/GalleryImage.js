const mongoose = require('mongoose');

const galleryImageSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, 'Image title is required'], trim: true },
    description: { type: String, default: '', trim: true },
    category: {
      type: String,
      required: [true, 'Category is required'],
      default: 'Wedding Decor',
      trim: true,
    },
    imageUrl: { type: String, required: [true, 'Image URL is required'] },
    publicId: { type: String, default: '' },
    aspectRatio: {
      type: String,
      enum: ['portrait', 'landscape', 'square'],
      default: 'landscape',
    },
    displayOrder: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('GalleryImage', galleryImageSchema);
