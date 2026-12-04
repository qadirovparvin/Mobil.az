/**
 * Baxış sayğacı miqrasiyası.
 *
 * Köhnə seed/random dəyərləri ilə şişirdilmiş `views` rəqəmlərini
 * real `AdView` izləmə kolleksiyası ilə uyğunlaşdırır.
 *
 * Qeyd: AdView sənədləri 24 saat TTL ilə silinir, ona görə bu miqrasiya
 * YALNIZ BİR DƏFƏ (deploy zamanı) işlədilir və JobLock ilə işarələnir.
 */
const Ad = require('../models/Ad');
const AdView = require('../models/AdView');
const JobLock = require('../models/JobLock');
const { acquireJobLock, releaseJobLock } = require('./jobLock');

const MIGRATION_NAME = 'migration:normalize-fake-views-v1';

const normalizeViewsFromTracking = async () => {
    const counts = await AdView.aggregate([
        { $group: { _id: '$ad', count: { $sum: 1 } } }
    ]);
    const realCounts = new Map(counts.map((row) => [String(row._id), row.count]));

    const ads = await Ad.find({}, { _id: 1, views: 1 }).lean();
    const operations = [];

    for (const ad of ads) {
        const real = realCounts.get(String(ad._id)) || 0;
        if ((Number(ad.views) || 0) !== real) {
            operations.push({
                updateOne: {
                    filter: { _id: ad._id },
                    update: { $set: { views: real } }
                }
            });
        }
    }

    if (operations.length) {
        await Ad.bulkWrite(operations, { ordered: false });
    }

    return { scanned: ads.length, updated: operations.length };
};

const normalizeFakeViewsOnce = async () => {
    if (process.env.NORMALIZE_FAKE_VIEWS_ON_START === 'false') {
        return { skipped: true, reason: 'disabled' };
    }

    // Əvvəl uğurla tamamlanıbsa — təkrar işlətmə
    const finished = await JobLock.findOne({ name: MIGRATION_NAME }).lean();
    if (finished && finished.lastFinishedAt && !finished.lastError) {
        return { skipped: true, reason: 'already-done' };
    }

    const lock = await acquireJobLock(MIGRATION_NAME, 10 * 60 * 1000);
    if (!lock) {
        return { skipped: true, reason: 'locked' };
    }

    try {
        const result = await normalizeViewsFromTracking();
        await releaseJobLock(MIGRATION_NAME);
        return { ...result, skipped: false };
    } catch (error) {
        // lastError yazılır → növbəti server startında yenidən cəhd olunacaq
        await releaseJobLock(MIGRATION_NAME, error);
        throw error;
    }
};

module.exports = {
    MIGRATION_NAME,
    normalizeViewsFromTracking,
    normalizeFakeViewsOnce
};
