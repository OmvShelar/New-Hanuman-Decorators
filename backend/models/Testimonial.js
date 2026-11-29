const mongoose = require('mongoose');

const testimonialSchema = new mongoose.Schema(
  {
    customerName: { type: String, required: [true, 'Customer name is required'], trim: true },
    eventType: { type: String, required: [true, 'Event type is required'], trim: true },
    eventDate: { type: String, default: '', trim: true },
    rating: { type: Number, min: 1, max: 5, default: 5 },
    review: { type: String, required: [true, 'Review text is required'], trim: true },
    customerPhotoUrl: { type: String, default: '' },
    customerPhotoPublicId: { type: String, default: '' },
    isPublished: { type: Boolean, default: true },
    displayOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Testimonial', testimonialSchema);
