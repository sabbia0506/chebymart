const express = require('express');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

// GET /api/me -> info user dari token yang sedang login
// Berguna buat Kana membuktikan isi payload token (termasuk role) kebaca backend
router.get('/', requireAuth, (req, res) => {
  res.json({ user: req.user });
});

module.exports = router;
