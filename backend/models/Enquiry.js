const mongoose = require('mongoose');

const enquirySchema = new mongoose.Schema(
  {
    customerName: { type: String, required: [true, 'Name is required'], trim: true },
    mobileNumber: { type: String, required: [true, 'Mobile number is required'], trim: true },
    email: { type: String, required: [true, 'Email is required'], trim: true, lowercase: true },
    eventType: { type: String, required: [true, 'Event type is required'], trim: true },
    eventDate: { type: String, required: [true, 'Event date is required'], trim: true },
    eventLocation: { type: String, required: [true, 'Event location is required'], trim: true },
    budget: { type: String, default: '', trim: true },
    requirements: { type: String, required: [true, 'Requirements are required'], trim: true },
    status: {
      type: String,
      enum: ['New', 'Contacted', 'Follow-up', 'Converted', 'Closed'],
      default: 'New',
      index: true,
    },
    internalNotes: { type: String, default: '', trim: true },
    sourcePage: { type: String, default: 'website', trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Enquiry', enquirySchema);
