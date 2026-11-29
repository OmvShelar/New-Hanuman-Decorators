const mongoose = require('mongoose');
const slugify = require('slugify');

const serviceSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, 'Service title is required'], trim: true },
    slug: { type: String, unique: true, index: true },
    category: {
      type: String,
      required: true,
      default: 'Wedding & Ceremonial',
      trim: true,
    },
    shortDescription: {
      type: String,
      required: [true, 'Short description is required'],
      trim: true,
    },
    detailedDescription: {
      type: String,
      required: [true, 'Detailed description is required'],
    },
    coverImageUrl: { type: String, default: '' },
    coverImagePublicId: { type: String, default: '' },
    galleryImages: {
      type: [
        {
          url: { type: String, required: true },
          publicId: { type: String, default: '' },
          caption: { type: String, default: '' },
        },
      ],
      default: [],
    },
    features: { type: [String], default: [] },
    displayOrder: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: true },
    isFeatured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

serviceSchema.pre('validate', function (next) {
  if (this.title && (!this.slug || this.isModified('title'))) {
    this.slug = slugify(this.title, { lower: true, strict: true });
  }
  next();
});

module.exports = mongoose.model('Service', serviceSchema);
