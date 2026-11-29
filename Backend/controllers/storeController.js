const Store        = require('../models/Store');
const StorePreRegistration = require('../models/StorePreRegistration');
const Ad           = require('../models/Ad');
const Review       = require('../models/Review');
const Notification = require('../models/Notification');
const { DELETED_AD_STATUS } = require('../utils/adLifecycle');
const { pickAllowedFields, sanitizePlainText, sanitizeUrl } = require('../utils/sanitizers');
const { deleteUploadFiles } = require('../utils/uploadCleanup');
const sendEmail    = require('../utils/sendEmail');
const {
    normalizeEmail,
    readEnum,
    readNumber,
    readString,
    safePageLimit,
    validateAllowedFields
} = require('../utils/securityValidation');
const { normalizePhone } = require('../utils/phoneUtils');

const badRequest = (message) => {
    const error = new Error(message);
    error.status = 400;
    return error;
};

const validateVoen = (value) => {
    const voen = String(value || '').replace(/\D/g, '');
    if (!/^\d{10}$/.test(voen)) {
        throw badRequest('VÖEN 10 rəqəmdən ibarət olmalıdır');
    }
    return voen;
};

const validateKycDocument = (doc, fieldName) => {
    if (!doc || typeof doc !== 'object' || !doc.storageKey) {
        throw badRequest(`${fieldName} sənədi tələb olunur`);
    }
    if (!String(doc.storageKey).startsWith('kyc/')) {
        throw badRequest(`${fieldName} sənəd açarı düzgün deyil`);
    }
    return {
        storageKey: readString(doc.storageKey, { fieldName: `${fieldName}.storageKey`, required: true, maxLength: 120 }),
        originalName: readString(doc.originalName || '', { fieldName: `${fieldName}.originalName`, maxLength: 160 }),
        mimeType: readEnum(doc.mimeType, ['application/pdf', 'image/jpeg', 'image/png', 'image/webp'], { fieldName: `${fieldName}.mimeType`, required: true }),
        size: Number(doc.size || 0),
        uploadedAt: doc.uploadedAt ? new Date(doc.uploadedAt) : new Date()
    };
};

// @desc    Create a store
// @route   POST /api/stores
// @access  Private
const createStore = async (req, res, next) => {
    try {
        validateAllowedFields(req.body, [
            'storeName', 'description', 'logoUrl', 'coverUrl', 'taxDocument', 'identityDocument', 'voen',
            'address', 'city', 'contactNumber', 'businessDetails', 'socialLinks'
        ], 'body');
        const existing = await Store.findOne({ owner: req.user._id });
        if (existing) {
            return res.status(400).json({ message: 'Artıq bir mağazanız var', store: existing });
        }

        const allowedBody = pickAllowedFields(req.body, [
            'storeName', 'description', 'logoUrl', 'coverUrl', 'taxDocument', 'identityDocument', 'voen',
            'address', 'city', 'contactNumber', 'businessDetails', 'socialLinks'
        ]);
        const {
            storeName, description, logoUrl, coverUrl, taxDocument, identityDocument, voen,
            address, city, contactNumber, businessDetails, socialLinks
        } = allowedBody;

        if (!storeName || !taxDocument || !identityDocument || !voen || !businessDetails?.legalName) {
            return res.status(400).json({ message: 'Mağaza adı, VÖEN, şəxsiyyət vəsiqəsi və vergi sənədi mütləqdir' });
        }
        const sanitizedStoreName = sanitizePlainText(storeName, { maxLength: 120, allowEmpty: false });
        if (!sanitizedStoreName) return res.status(400).json({ message: 'Mağaza adı düzgün deyil' });
        const cleanVoen = validateVoen(voen);
        const taxDoc = validateKycDocument(taxDocument, 'taxDocument');
        const identityDoc = validateKycDocument(identityDocument, 'identityDocument');

        const store = await Store.create({
            owner: req.user._id,
            storeName: sanitizedStoreName,
            description: sanitizePlainText(description || '', { maxLength: 2000 }),
            logoUrl: sanitizeUrl(logoUrl || '') || '',
            coverUrl: sanitizeUrl(coverUrl || '') || '',
            taxDocumentUrl: '',
            identityDocumentUrl: '',
            voen: cleanVoen,
            businessDetails: {
                legalName: sanitizePlainText(businessDetails?.legalName || '', { maxLength: 160, allowEmpty: false }),
                businessType: sanitizePlainText(businessDetails?.businessType || '', { maxLength: 80 })
            },
            kycDocuments: {
                taxDocument: taxDoc,
                identityDocument: identityDoc
            },
            kycSubmittedAt: new Date(),
            kycReviewStatus: 'pending',
            address: sanitizePlainText(address || '', { maxLength: 200 }),
            city: sanitizePlainText(city || '', { maxLength: 80 }),
            contactNumber: contactNumber ? normalizePhone(contactNumber) : '',
            socialLinks: {
                instagram: sanitizeUrl(socialLinks?.instagram || '') || '',
                whatsapp: sanitizeUrl(socialLinks?.whatsapp || '') || '',
                facebook: sanitizeUrl(socialLinks?.facebook || '') || '',
                website: sanitizeUrl(socialLinks?.website || '') || ''
            },
            status: 'pending',
            isVerified: false,
            packageType: 'Starter'
        });

        await Notification.create({
            user:  req.user._id,
            type:  'system',
            title: 'Mağaza müraciətiniz qəbul edildi',
            body:  `"${store.storeName}" mağazası admin təsdiqindən sonra aktiv olacaq.`,
            link:  `/cabinet.html`
        });

        res.status(201).json(store);
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ message: 'Bu mağaza adı artıq mövcuddur' });
        }
        next(error);
    }
};

// @desc    Get store by ID (public)
// @route   GET /api/stores/:id
// @access  Public
const getStoreById = async (req, res, next) => {
    try {
        const store = await Store.findById(req.params.id)
            .populate('owner', 'name lastName avatar createdAt phone email');

        if (!store) {
            return res.status(404).json({ message: 'Mağaza tapılmadı', store: null, listings: [], ads: [], rating: 0, activeCount: 0 });
        }

        // Active ads for this store
        const ads = await Ad.find({
            $or: [
                { store: store._id },
                { author: store.owner ? (store.owner._id || store.owner) : null }
            ],
            status: 'active'
        })
        .sort({ promotionType: -1, createdAt: -1 })
        .limit(100)
        .lean();

        const safeStore = store.toObject ? store.toObject() : store;
        delete safeStore.taxDocumentUrl;
        delete safeStore.identityDocumentUrl;
        delete safeStore.kycDocuments;

        res.status(200).json({
            store: safeStore,
            listings: ads || [],
            ads: ads || [],
            rating: store.rating || 0,
            activeCount: (ads || []).length,
            reviewCount: store.reviewCount || 0
        });
    } catch (error) {
        console.error('getStoreById error:', error);
        res.status(200).json({
            store: null,
            listings: [],
            ads: [],
            error: false,
            message: 'Boş mağaza'
        });
    }
};

// @desc    Get store listings (public)
// @route   GET /api/stores/:id/listings
// @access  Public
const getStoreListings = async (req, res, next) => {
    try {
        const store = await Store.findById(req.params.id);
        if (!store) {
            return res.status(200).json({ listings: [], ads: [], total: 0 });
        }

        const ads = await Ad.find({
            $or: [
                { store: store._id },
                { author: store.owner }
            ],
            status: 'active'
        })
        .sort({ promotionType: -1, createdAt: -1 })
        .limit(100)
        .lean();

        res.status(200).json({
            listings: ads || [],
            ads: ads || [],
            total: (ads || []).length
        });
    } catch (error) {
        console.error('getStoreListings error:', error);
        res.status(200).json({
            listings: [],
            ads: [],
            total: 0,
            error: false,
            message: 'Elanlar tapılmadı'
        });
    }
};

// @desc    Get all stores (public list)
// @route   GET /api/stores
// @access  Public
const getStores = async (req, res, next) => {
    try {
        validateAllowedFields(req.query, ['city', 'packageType', 'page', 'limit'], 'query');
        const { city, packageType, page = 1, limit = 20 } = req.query;
        const paging = safePageLimit({ page, limit }, { defaultLimit: 20, maxLimit: 100 });
        const filter = { status: 'active', isVerified: true };
        if (city)        filter.city        = readString(city, { fieldName: 'city', maxLength: 80 });
        if (packageType) filter.packageType = readEnum(packageType, ['Starter', 'Pro', 'Premium'], { fieldName: 'packageType', required: true, maxLength: 20 });

        const total  = await Store.countDocuments(filter);
        const stores = await Store.find(filter)
            .select('-taxDocumentUrl -identityDocumentUrl -kycDocuments')
            .sort({ isVerified: -1, rating: -1, createdAt: -1 })
            .skip(paging.skip)
            .limit(paging.limit)
            .lean();

        const storesWithCount = await Promise.all(stores.map(async (store) => {
            const adCount = await Ad.countDocuments({ store: store._id, status: 'active' });
            return { ...store, adCount };
        }));

        const totalPages = Math.ceil(total / paging.limit);
        res.json({ 
            stores: storesWithCount, 
            page: paging.page, 
            limit: paging.limit,
            totalAds: total,
            totalPages,
            hasNextPage: paging.page < totalPages,
            hasPreviousPage: paging.page > 1
        });
    } catch (error) {
        console.error('getStores error:', error);
        res.status(200).json({ 
            stores: [], 
            page: 1, 
            limit: 20, 
            totalAds: 0, 
            totalPages: 1, 
            hasNextPage: false, 
            hasPreviousPage: false,
            error: false
        });
    }
};

// @desc    Get owner's own store
// @route   GET /api/stores/my
// @access  Private
const getMyStore = async (req, res, next) => {
    try {
        const store = await Store.findOne({ owner: req.user._id }).select('-kycDocuments.taxDocument.storageKey -kycDocuments.identityDocument.storageKey');
        if (!store) return res.status(404).json({ message: 'Mağazanız yoxdur' });

        const adCount = await Ad.countDocuments({ store: store._id, status: 'active' });
        res.json({ store, adCount });
    } catch (error) {
        next(error);
    }
};

// @desc    Update store
// @route   PUT /api/stores/:id
// @access  Private
const updateStore = async (req, res, next) => {
    try {
        validateAllowedFields(req.body, ['description', 'logoUrl', 'coverUrl', 'address', 'city', 'contactNumber', 'socialLinks'], 'body');
        const store = await Store.findById(req.params.id);
        if (!store) return res.status(404).json({ message: 'Mağaza tapılmadı' });

        if (store.owner.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(403).json({ message: 'İcazəniz yoxdur' });
        }

        const allowed = ['description', 'logoUrl', 'coverUrl', 'address', 'city', 'contactNumber', 'socialLinks'];
        allowed.forEach(field => {
            if (req.body[field] !== undefined) {
                if (['logoUrl', 'coverUrl'].includes(field)) {
                    const url = sanitizeUrl(req.body[field]);
                    if (url === null) throw badRequest(`${field} düzgün deyil`);
                    store[field] = url;
                } else if (field === 'socialLinks') {
                    store.socialLinks = {
                        instagram: sanitizeUrl(req.body.socialLinks?.instagram || '') || '',
                        whatsapp: sanitizeUrl(req.body.socialLinks?.whatsapp || '') || '',
                        facebook: sanitizeUrl(req.body.socialLinks?.facebook || '') || '',
                        website: sanitizeUrl(req.body.socialLinks?.website || '') || ''
                    };
                } else if (field === 'contactNumber') {
                    store.contactNumber = req.body.contactNumber ? normalizePhone(req.body.contactNumber) : '';
                } else {
                    const value = sanitizePlainText(req.body[field], { maxLength: field === 'description' ? 2000 : 200 });
                    if (value === null) throw badRequest(`${field} düzgün deyil`);
                    store[field] = value;
                }
            }
        });

        const updated = await store.save();
        res.json(updated);
    } catch (error) {
        next(error);
    }
};

// @desc    Add a review to a store
// @route   POST /api/stores/:id/reviews
// @access  Private
const addReview = async (req, res, next) => {
    try {
        validateAllowedFields(req.body, ['rating', 'comment'], 'body');
        const { rating, comment } = req.body;
        if (!rating) return res.status(400).json({ message: 'Reytinq mütləqdir' });
        const cleanRating = readNumber(rating, { fieldName: 'rating', required: true, min: 1, max: 5, integer: true });
        const cleanComment = sanitizePlainText(comment || '', { maxLength: 1000 });
        if (cleanComment === null) return res.status(400).json({ message: 'Rəy düzgün deyil' });

        const store = await Store.findById(req.params.id);
        if (!store) return res.status(404).json({ message: 'Mağaza tapılmadı' });

        if (store.owner.toString() === req.user._id.toString()) {
            return res.status(400).json({ message: 'Öz mağazanıza rəy yaza bilməzsiniz' });
        }

        const existing = await Review.findOne({ store: store._id, author: req.user._id });
        if (existing) return res.status(400).json({ message: 'Artıq rəy yazmısınız' });

        const review = await Review.create({
            store:   store._id,
            author:  req.user._id,
            rating:  cleanRating,
            comment: cleanComment
        });

        res.status(201).json(review);
    } catch (error) {
        next(error);
    }
};

// @desc    Get reviews for a store
// @route   GET /api/stores/:id/reviews
// @access  Public
const getReviews = async (req, res, next) => {
    try {
        const reviews = await Review.find({ store: req.params.id })
            .sort({ createdAt: -1 })
            .populate('author', 'name lastName avatar');
        res.json(reviews);
    } catch (error) {
        next(error);
    }
};

// @desc    Delete a store (owner only)
// @route   DELETE /api/stores/:id
// @access  Private
const deleteStore = async (req, res, next) => {
    try {
        const store = await Store.findById(req.params.id);
        if (!store) return res.status(404).json({ message: 'Mağaza tapılmadı' });

        if (store.owner.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Bu mağazanı silməyə icazəniz yoxdur' });
        }

        // Unlink ads from this store
        const Ad = require('../models/Ad');
        await Ad.updateMany({ store: store._id, status: { $ne: DELETED_AD_STATUS } }, { $set: { store: null, sellerType: 'personal' } });

        // Delete store reviews
        await Review.deleteMany({ store: store._id });

        const filesToClean = [];
        if (store.logoUrl) filesToClean.push(store.logoUrl);
        if (store.coverUrl) filesToClean.push(store.coverUrl);
        if (store.taxDocumentUrl) filesToClean.push(store.taxDocumentUrl);
        await deleteUploadFiles(filesToClean);

        const fs = require('fs');
        const taxKey = store.kycDocuments?.taxDocument?.storageKey;
        if (taxKey) {
            try { await fs.promises.unlink(safeJoinPrivate(taxKey)); } catch (e) {}
        }
        const identityKey = store.kycDocuments?.identityDocument?.storageKey;
        if (identityKey) {
            try { await fs.promises.unlink(safeJoinPrivate(identityKey)); } catch (e) {}
        }

        await Store.deleteOne({ _id: store._id });
        res.json({ message: 'Mağaza silindi' });
    } catch (error) {
        next(error);
    }
};

// @desc    Pre-register for store opening / early access
// @route   POST /api/stores/pre-register
// @access  Public
const preRegisterStore = async (req, res, next) => {
    try {
        const rawEmail = req.body.email || '';
        const email = normalizeEmail(rawEmail);

        let record = await StorePreRegistration.findOne({ email });
        let isFirstTime = false;

        if (!record) {
            record = await StorePreRegistration.create({
                email,
                userId: req.user?._id || null,
                ip: req.ip || req.connection?.remoteAddress || '',
                status: 'pending'
            });
            isFirstTime = true;
        }

        const mailSubject = 'Mobilim.az — Mağaza Açılışı üçün Müraciətiniz Qeydə Alındı! 🚀';
        const mailHtml = `
<!DOCTYPE html>
<html lang="az">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Mobilim.az — Mağaza Açılışı</title>
</head>
<body style="margin: 0; padding: 24px 12px; background-color: #0f1117; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1f2937;">
    <div style="max-width: 580px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.25);">
        <div style="background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%); padding: 36px 28px; text-align: center;">
            <h1 style="color: #ffffff; margin: 0; font-size: 28px; font-weight: 800; letter-spacing: -0.5px;">Mobilim.az</h1>
            <p style="color: #e0e7ff; margin: 6px 0 0 0; font-size: 14.5px; font-weight: 500;">Rəsmi Mağazalar Vitrini</p>
        </div>
        <div style="padding: 32px 28px; color: #1f2937; line-height: 1.65;">
            <div style="text-align: center; margin-bottom: 24px;">
                <span style="display: inline-block; background: #f5f3ff; color: #6d28d9; padding: 6px 16px; border-radius: 20px; font-weight: 700; font-size: 13px; border: 1px solid #ddd6fe;">
                    ✓ MÜRACİƏTİNİZ QEYDƏ ALINDI
                </span>
            </div>
            <h2 style="font-size: 21px; font-weight: 700; color: #111827; margin: 0 0 14px 0; text-align: center;">
                Təşəkkür edirik! 🚀
            </h2>
            <p style="font-size: 15px; color: #4b5563; margin-bottom: 20px;">
                Salam,<br><br>
                <strong>Mobilim.az</strong> platformasında rəsmi mağaza açılışı üçün ilkin müraciətiniz qeydə alındı.
            </p>
            <div style="background: #f5f3ff; border: 1.5px solid #c4b5fd; border-radius: 12px; padding: 18px 20px; margin: 20px 0;">
                <p style="margin: 0; color: #5b21b6; font-size: 14.5px; font-weight: 700;">
                    📢 Mağazalar bölməmiz rəsmi istifadəyə verilən kimi:
                </p>
                <p style="margin: 8px 0 0 0; color: #4c1d95; font-size: 14px; line-height: 1.5;">
                    Fərdi rəsmi mağazanızı dərhal aktivləşdirmək və yaratmaq üçün birbaşa qeydiyyat linki ilk olaraq bu email ünvanınıza (<strong>${email}</strong>) göndəriləcək.
                </p>
            </div>
            <h3 style="font-size: 16px; font-weight: 700; color: #1f2937; margin: 22px 0 10px 0;">İlk Mağazalar üçün Üstünlüklər:</h3>
            <ul style="color: #4b5563; font-size: 14px; padding-left: 20px; margin: 0 0 24px 0; line-height: 1.6;">
                <li style="margin-bottom: 8px;"><strong>Xüsusi Açılış Güzəştləri:</strong> Açılış öncəsi ilkin qeydiyyatçılar üçün xüsusi endirimli və bonuslu tarif paketləri.</li>
                <li style="margin-bottom: 8px;"><strong>Təsdiqlənmiş Mağaza (Verified) Nişanı:</strong> Alıcı etibarını artıran rəsmi mavi təsdiq nişanı.</li>
                <li style="margin-bottom: 8px;"><strong>Prioritet Axtarış & Vitrin:</strong> VIP və PRO vitrinlərdə ilkin təşviqat üstünlüyü.</li>
            </ul>
            <div style="border-top: 1px solid #f3f4f6; padding-top: 20px; margin-top: 24px; font-size: 13.5px; color: #6b7280;">
                <p style="margin: 0 0 6px 0;">Suallarınız və ya korporativ təklifləriniz üçün bizimlə əlaqə saxlaya bilərsiniz:</p>
                <p style="margin: 0;">
                    📧 Email: <a href="mailto:info@mobilim.az" style="color: #6d28d9; font-weight: 600; text-decoration: none;">info@mobilim.az</a> | 📱 Tel: <strong>+994 70 363 88 08</strong>
                </p>
            </div>
        </div>
        <div style="background: #f9fafb; padding: 18px 24px; text-align: center; border-top: 1px solid #f3f4f6; font-size: 12px; color: #9ca3af;">
            © 2026 Mobilim.az — Bütün hüquqlar qorunur.<br>
            Bu bildiriş Mobilim.az saytında mağaza açılışı üçün qeydiyyatdan keçdiyiniz üçün göndərilmişdir.
        </div>
    </div>
</body>
</html>
`;

        try {
            await sendEmail({
                email,
                subject: mailSubject,
                html: mailHtml,
                message: `Salam! Mobilim.az platformasında rəsmi mağaza açılışı üçün ilkin müraciətiniz qeydə alındı. Mağazalar açılan kimi qeydiyyat linkiniz bu ünvana (${email}) göndəriləcək.`
            });
        } catch (emailErr) {
            console.error('Pre-registration email dispatch warning:', emailErr?.message || emailErr);
        }

        res.status(200).json({
            success: true,
            message: isFirstTime
                ? 'Müraciətiniz uğurla qeydə alındı! Təsdiq bildirişi emailinizə göndərildi. Mağazalar açılan kimi qeydiyyat linki emailinizə çatdırılacaq.'
                : 'Email ünvanınız artıq ilkin qeydiyyatdan keçib. Təsdiq bildirişi yenidən göndərildi.',
            email
        });
    } catch (err) {
        next(err);
    }
};

module.exports = {
    createStore,
    getStoreById,
    getStoreListings,
    getStores,
    getAllStores: getStores,
    getMyStore,
    updateStore,
    addReview,
    getReviews,
    deleteStore,
    preRegisterStore
};
