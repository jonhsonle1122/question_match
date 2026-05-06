'use strict';

const Score = require('../models/Score');

/**
 * Chuẩn hóa object trả về cho API (giống định dạng cũ từ data.json).
 */
function toPublicScore(doc) {
  return {
    playerName: doc.playerName,
    score: doc.score,
    timeTaken: doc.timeTaken,
    createdAt:
      doc.createdAt instanceof Date
        ? doc.createdAt.toISOString()
        : doc.createdAt
  };
}

/**
 * Lưu một lượt chơi.
 */
async function saveScore({ playerName, score, timeTaken }) {
  const doc = await Score.create({
    playerName,
    score,
    timeTaken
  });
  return toPublicScore(doc.toObject());
}

/**
 * Top N: điểm cao trước; hòa điểm thì timeTaken nhỏ hơn lên trên.
 */
async function getLeaderboard(limit = 10) {
  const rows = await Score.find()
    .sort({ score: -1, timeTaken: 1 })
    .limit(limit)
    .lean();

  return rows.map((r) => toPublicScore(r));
}

module.exports = { saveScore, getLeaderboard, toPublicScore };
