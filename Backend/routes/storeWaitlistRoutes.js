const express = require('express');
const router = express.Router();
const { preRegisterStore } = require('../controllers/storeController');

// Public — mağaza açılışı üçün ilkin qeydiyyat (email waitlist)
// 3 kanal bildiriş: email (istifadəçi + admin), SMS, WhatsApp
router.post('/', preRegisterStore);

module.exports = router;
