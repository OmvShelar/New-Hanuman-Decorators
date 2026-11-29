const mongoose = require('mongoose');

const seoSettingsSchema = new mongoose.Schema(
  {
    pageKey: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    pageLabel: { type: String, required: true, trim: true },
    metaTitle: { type: String, required: true, trim: true },
    metaDescription: { type: String, default: '', trim: true },
    metaKeywords: { type: String, default: '', trim: true },
    ogTitle: { type: String, default: '', trim: true },
    ogImage: { type: String, default: '', trim: true },
    canonicalUrl: { type: String, default: '', trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('SEOSettings', seoSettingsSchema);
