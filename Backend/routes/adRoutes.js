const express = require('express');
const router  = express.Router();
const { protect, optionalProtect } = require('../middlewares/authMiddleware');
const { csrfProtection } = require('../middlewares/csrfProtection');
const { adListLimiter } = require('../middlewares/rateLimiter');
const { validateObjectIdParam, validateAdIdOrNumberParam } = require('../utils/securityValidation');
const { upload, processImage, MAX_UPLOAD_FILES } = require('../middlewares/uploadMiddleware');
const {
    getAds, getAdById, trackAdView, createAd, updateAd,
    deleteAd, getMyAds, boostAd, toggleFavorite, getFavoriteAds, requestAdPromotion, useAdBonus, activateAd
} = require('../controllers/adController');

// Public (optional authentication; rejects invalid/refresh tokens if Bearer auth header is passed)
router.get('/',    adListLimiter, optionalProtect, getAds);

// VIP shortcut — must come before /:id to avoid route clash
router.get('/vip', adListLimiter, optionalProtect, (req, res, next) => {
    req.query.promotionType = 'VIP';
    return getAds(req, res, next);
});

// Protected — must come before /:id to avoid route clash
router.get('/my',  protect, getMyAds);
router.get('/user', protect, getMyAds);
router.get('/favorites', protect, getFavoriteAds);

// Public
router.get('/:id', adListLimiter, optionalProtect, getAdById);

// Real baxış izləmə — hər IP/istifadəçi üçün 24 saatda bir dəfə
router.post('/:id/view', adListLimiter, optionalProtect, validateObjectIdParam('id'), trackAdView);

// Protected
router.post('/',          protect, csrfProtection, upload.array('images', MAX_UPLOAD_FILES), processImage, createAd);
router.put('/:id',        protect, csrfProtection, validateObjectIdParam('id'), upload.array('images', MAX_UPLOAD_FILES), processImage, updateAd);
router.delete('/:id',     protect, csrfProtection, validateObjectIdParam('id'), deleteAd);
router.post('/:id/boost', protect, csrfProtection, validateObjectIdParam('id'), boostAd);
router.post('/:id/activate', protect, csrfProtection, validateObjectIdParam('id'), activateAd);
router.post('/:id/use-bonus', protect, csrfProtection, validateObjectIdParam('id'), useAdBonus);
router.post('/:id/request-promotion', protect, csrfProtection, validateObjectIdParam('id'), requestAdPromotion);
router.post('/:id/favorite', protect, csrfProtection, validateObjectIdParam('id'), toggleFavorite);

module.exports = router;
