const mongoose = require('mongoose');

// ── Elan baxışı izləmə ────────────────────────────────────────
// Hər (elan + baxan) cütlüyü 24 saat yaddaşda saxlayır ki,
// eyni istifadəçi/IP təkrar açanda sayğac yenidən artmasın.
// TTL indeks (expires: 86400) sənedi 24 saatdan sonra avtomatik silir —
// beləliklə, eyni baxan 24 saatdan sonra yenidən sayılır.
const AdViewSchema = new mongoose.Schema(
    {
        ad:        { type: mongoose.Schema.Types.ObjectId, ref: 'Ad', required: true },
        viewerKey: { type: String, required: true }, // 'u:<userId>' və ya 'ip:<sha256>'
        createdAt: { type: Date, default: Date.now, expires: 86400 } // 24 saat (saniyə)
    },
    { versionKey: false }
);

// Eyni baxanın təkrar cəhdlərinin qarşısını uniq indeks ilə alırıq
AdViewSchema.index({ ad: 1, viewerKey: 1 }, { unique: true });

module.exports = mongoose.model('AdView', AdViewSchema);
