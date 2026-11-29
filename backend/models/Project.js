const mongoose = require('mongoose');
const slugify = require('slugify');

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, 'Project title is required'], trim: true },
    slug: { type: String, unique: true, index: true },
    category: {
      type: String,
      required: [true, 'Event category is required'],
      trim: true,
      default: 'Wedding Stage',
    },
    location: { type: String, required: [true, 'Location is required'], trim: true },
    eventDate: { type: String, default: '', trim: true },
    shortDescription: { type: String, default: '', trim: true },
    description: { type: String, required: [true, 'Description is required'] },
    coverImageUrl: { type: String, default: '' },
    coverImagePublicId: { type: String, default: '' },
    images: {
      type: [
        {
          url: { type: String, required: true },
          publicId: { type: String, default: '' },
          caption: { type: String, default: '' },
        },
      ],
      default: [],
    },
    layoutSize: {
      type: String,
      enum: ['portrait', 'landscape', 'wide'],
      default: 'landscape',
    },
    displayOrder: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: true },
    isFeatured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

projectSchema.pre('validate', function (next) {
  if (this.title && (!this.slug || this.isModified('title'))) {
    this.slug = slugify(this.title, { lower: true, strict: true });
  }
  next();
});

module.exports = mongoose.model('Project', projectSchema);
