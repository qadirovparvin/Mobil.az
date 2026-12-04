/**
 * Baxış saylarını real AdView izləməsi ilə uyğunlaşdırır.
 * İstifadə: node scripts/normalize_views.js
 * Production üçün MONGODB_URI-ni mühit dəyişəni kimi verin.
 */
const path = require('path');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: path.join(__dirname, '../.env') });

const connectDB = require('../config/db');
const { normalizeViewsFromTracking } = require('../utils/viewsMigration');

const run = async () => {
    await connectDB();
    const result = await normalizeViewsFromTracking();
    console.log(`✅ Baxış miqrasiyası tamamlandı: ${result.updated}/${result.scanned} elan yeniləndi`);
    await mongoose.disconnect();
};

run().catch(async (error) => {
    console.error('❌ Baxış miqrasiyası xətası:', error.message);
    await mongoose.disconnect().catch(() => {});
    process.exit(1);
});
