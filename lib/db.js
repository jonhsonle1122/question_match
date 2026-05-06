'use strict';

const mongoose = require('mongoose');

mongoose.set('strictQuery', true);

/**
 * Kết nối MongoDB Atlas (chuỗi SRV từ Atlas → biến MONGODB_URI).
 */
async function connectDb() {
  const uri = process.env.MONGODB_URI;
  if (!uri || typeof uri !== 'string' || !uri.trim()) {
    throw new Error(
      'Thiếu MONGODB_URI. Tạo file .env với dòng: MONGODB_URI=mongodb+srv://...'
    );
  }

  await mongoose.connect(uri.trim());
  console.log('Đã kết nối MongoDB Atlas.');
}

module.exports = { connectDb };
