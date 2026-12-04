/**
 * TEMPORARY debug endpoint — yeni qeydiyyatdan keçən istifadəçilərin admin paneldə
 * görünməməsi problemini diaqnoz etmək üçün. Son 10 istifadəçini birbaşa DB-dən qaytarır.
 *
 * TƏHLÜKƏSİZLİK: yalnız admin rolü üçün açıqdır (protect + adminOnly).
 * Diaqnoz bitdikdən sonra bu route silinə bilər.
 */
const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const { protect, adminOnly } = require('../middlewares/authMiddleware');

router.get('/last-users', protect, adminOnly, async (req, res) => {
    try {
        const db = mongoose.connection;
        const col = db.collection('users');

        const [total, visibleToAdminDefault] = await Promise.all([
            col.countDocuments({}),
            col.countDocuments({ status: { $ne: 'deleted' }, isDeleted: { $ne: true } })
        ]);

        const last10 = await col.find({}, {
            projection: {
                password: 0,
                refreshTokens: 0,
                emailVerificationToken: 0,
                emailVerificationTokenExpiry: 0,
                resetToken: 0,
                resetTokenExpiry: 0,
                twoFactorSecret: 0,
                twoFactorRecoveryCodes: 0,
                pendingEmailTokenHash: 0
            }
        }).sort({ createdAt: -1 }).limit(10).toArray();

        return res.json({
            success: true,
            db: { host: db.host, name: db.name },
            counts: { total, visibleToAdminDefault },
            users: last10
        });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
});

module.exports = router;
