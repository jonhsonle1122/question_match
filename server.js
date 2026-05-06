'use strict';

require('dotenv').config();

const express = require('express');
const cors = require('cors');
const { LEVELS } = require('./lib/levels');
const mongoose = require('mongoose');
const { connectDb } = require('./lib/db');
const { saveScore, getLeaderboard } = require('./lib/scoreService');
const { getLevelsFromDb } = require('./lib/levelService');

const PORT = process.env.PORT || 3000;

const app = express();

// Cho phép frontend (file HTML hoặc dev server) gọi API
app.use(
  cors({
    origin: true,
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type']
  })
);

app.use(express.json({ limit: '32kb' }));

// --- Routes ---

/**
 * GET /api/levels — trả về cấu hình 3 vòng (chủ đề, cặp, emoji…).
 */
app.get('/api/levels', (req, res) => {
  (async () => {
    try {
      const levels = await getLevelsFromDb();
      // Nếu DB chưa seed (rỗng) thì fallback về cấu hình hardcode
      const out = levels.length ? levels : LEVELS;
      res.json({ ok: true, count: out.length, levels: out, source: levels.length ? 'db' : 'fallback' });
    } catch (e) {
      // Nếu có lỗi DB, vẫn trả về fallback để frontend chơi được
      res.json({ ok: true, count: LEVELS.length, levels: LEVELS, source: 'fallback' });
    }
  })();
});

/**
 * POST /api/score — body: { playerName, score, timeTaken }
 */
app.post('/api/score', async (req, res, next) => {
  try {
    const { playerName, score, timeTaken } = req.body || {};

    if (typeof playerName !== 'string' || !playerName.trim()) {
      return res.status(400).json({
        ok: false,
        error: 'playerName là bắt buộc (chuỗi không rỗng).'
      });
    }

    const scoreNum = Number(score);
    const timeNum = Number(timeTaken);

    if (!Number.isFinite(scoreNum) || scoreNum < 0) {
      return res.status(400).json({
        ok: false,
        error: 'score phải là số >= 0.'
      });
    }

    if (!Number.isFinite(timeNum) || timeNum < 0) {
      return res.status(400).json({
        ok: false,
        error: 'timeTaken phải là số giây >= 0.'
      });
    }

    const saved = await saveScore({
      playerName: playerName.trim().slice(0, 64),
      score: Math.round(scoreNum),
      timeTaken: Math.round(timeNum * 100) / 100
    });

    res.status(201).json({ ok: true, saved });
  } catch (err) {
    next(err);
  }
});

/**
 * GET /api/leaderboard — top 10 điểm cao nhất.
 */
app.get('/api/leaderboard', async (req, res, next) => {
  try {
    const leaderboard = await getLeaderboard(10);
    res.json({
      ok: true,
      leaderboard
    });
  } catch (err) {
    next(err);
  }
});

// Health check (tiện cho deploy / debug)
app.get('/api/health', (req, res) => {
  const dbOk = mongoose.connection.readyState === 1;
  res.json({
    ok: true,
    service: 'one-to-one-matching-api',
    database: dbOk ? 'connected' : 'disconnected'
  });
});

// 404
app.use((req, res) => {
  res.status(404).json({ ok: false, error: 'Không tìm thấy endpoint.' });
});

// Xử lý lỗi tập trung
app.use((err, req, res, _next) => {
  console.error('[API Error]', err);
  const status = err.statusCode || 500;
  res.status(status).json({
    ok: false,
    error: status === 500 ? 'Lỗi máy chủ nội bộ.' : err.message
  });
});

async function start() {
  try {
    await connectDb();
    const server = app.listen(PORT, () => {
      console.log(`API đang chạy tại http://localhost:${PORT}`);
      console.log('  GET  /api/levels');
      console.log('  POST /api/score');
      console.log('  GET  /api/leaderboard');
    });

    // Bắt lỗi listen (vd: port đang bị dùng) để log thân thiện
    server.on('error', (err) => {
      if (err && err.code === 'EADDRINUSE') {
        console.error(`Port ${PORT} đang được dùng. Hãy đổi PORT trong .env (vd: 3001) hoặc tắt tiến trình đang chiếm cổng.`);
        process.exit(1);
      }
      console.error('Lỗi server:', err);
      process.exit(1);
    });
  } catch (err) {
    console.error('Không khởi động được server:', err.message);
    process.exit(1);
  }
}

start();
