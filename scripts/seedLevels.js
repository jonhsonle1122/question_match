'use strict';

/**
 * Seed cấu hình 3 vòng vào MongoDB Atlas.
 *
 * Chạy:
 *   npm run seed:levels
 */

require('dotenv').config();

const { connectDb } = require('../lib/db');
const { LEVELS } = require('../lib/levels');
const { upsertLevels } = require('../lib/levelService');

async function main() {
  await connectDb();
  const result = await upsertLevels(LEVELS);
  console.log('Seed levels xong:', result);
  process.exit(0);
}

main().catch((err) => {
  console.error('Seed levels lỗi:', err);
  process.exit(1);
});

