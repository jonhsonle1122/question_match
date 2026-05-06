'use strict';

const Level = require('../models/Level');

async function getLevelsFromDb() {
  const rows = await Level.find().sort({ roundIndex: 1 }).lean();
  return rows.map((r) => ({
    theme: r.theme,
    instruction: r.instruction,
    leftCaption: r.leftCaption,
    rightCaption: r.rightCaption,
    pairs: r.pairs
  }));
}

async function upsertLevels(levels) {
  // Upsert theo roundIndex để seed chạy nhiều lần không bị trùng
  const ops = levels.map((lvl, i) => ({
    updateOne: {
      filter: { roundIndex: i },
      update: {
        $set: {
          roundIndex: i,
          theme: lvl.theme,
          instruction: lvl.instruction,
          leftCaption: lvl.leftCaption,
          rightCaption: lvl.rightCaption,
          pairs: lvl.pairs
        }
      },
      upsert: true
    }
  }));

  if (ops.length === 0) return { ok: true, upserted: 0 };
  const result = await Level.bulkWrite(ops);
  return { ok: true, upserted: result.upsertedCount ?? 0, modified: result.modifiedCount ?? 0 };
}

module.exports = { getLevelsFromDb, upsertLevels };

