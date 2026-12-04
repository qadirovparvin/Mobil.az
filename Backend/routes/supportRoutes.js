const express = require('express');
const router = express.Router();
const { mobiChat, mobiStatus } = require('../controllers/supportController');

// Public — "Mobi" AI köməkçisi (yalnız sayt mövzusunda cavab verir)
router.get('/status', mobiStatus);
router.post('/chat', mobiChat);

module.exports = router;
