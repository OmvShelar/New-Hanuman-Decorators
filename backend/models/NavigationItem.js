const mongoose = require('mongoose');

const navigationItemSchema = new mongoose.Schema(
  {
    label: { type: String, required: [true, 'Label is required'], trim: true },
    path: { type: String, required: [true, 'Path is required'], trim: true },
    isExternal: { type: Boolean, default: false },
    isCta: { type: Boolean, default: false },
    isVisible: { type: Boolean, default: true },
    displayOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('NavigationItem', navigationItemSchema);
