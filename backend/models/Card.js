const mongoose = require('mongoose');

const cardSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    company: { type: String },
    designation: { type: String },
    email: { type: String },
    phone: { type: String },
    website: { type: String },
    image: { type: String }, // path to uploaded image (e.g. /uploads/<filename>)
  },
  { timestamps: true }
);

module.exports = mongoose.model('Card', cardSchema);
