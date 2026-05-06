'use strict';

const mongoose = require('mongoose');

const pairSchema = new mongoose.Schema(
  {
    emojiLeft: { type: String, required: true },
    emojiRight: { type: String, required: true },
    left: { type: String, required: true },
    right: { type: String, required: true }
  },
  { _id: false }
);

const levelSchema = new mongoose.Schema(
  {
    roundIndex: { type: Number, required: true, min: 0, unique: true, index: true },
    theme: { type: String, required: true },
    instruction: { type: String, required: true },
    leftCaption: { type: String, required: true },
    rightCaption: { type: String, required: true },
    pairs: { type: [pairSchema], required: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Level', levelSchema);

