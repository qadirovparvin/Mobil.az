/**
 * "Mobi" — Mobilim.az-ın AI köməkçisi.
 *
 * Prinsip:
 *   - YALNIZ sayt mövzusunda cavab verir (elanlar, qaydalar, paketlər, hesab,
 *     mağazalar, təhlükəsizlik, əlaqə). Mövzudan kənar sualları nəzakətlə rədd edir.
 *   - Uydurma rəqəm/qiymət vermir; bilmədikdə insan dəstəyinə yönləndirir.
 *   - GEMINI_API_KEY varsa → Google Gemini (pulsuz tier).
 *   - Açar yoxdursa → kiçik açar-söz FAQ rejimi ("basic"), sayt yenə işlək qalır.
 */
const axios = require('axios');
const Ad = require('../models/Ad');
const logger = require('../utils/logger');

const GEMINI_KEY = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || '';
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
const GEMINI_BASE = (process.env.GEMINI_API_BASE || 'https://generativelanguage.googleapis.com/v1beta').replace(/\/$/, '');

const SUPPORT_EMAIL = process.env.SUPPORT_EMAIL || 'info@mobilim.az';
const SUPPORT_PHONE = process.env.SUPPORT_PHONE || '+994 70 363 88 08';
const HUMAN_HOURS = '09:00–21:00';

const isConfigured = () => Boolean(GEMINI_KEY);

// ── Sayt haqqında dəqiq faktlar (modelin uydurmaması üçün) ────────────────
const buildSiteContext = async () => {
    let activeAds = 0;
    try {
        activeAds = await Ad.countDocuments({ status: 'active' });
    } catch (_) {
        activeAds = 0;
    }

    return [
        'SAYT: Mobilim.az — Azərbaycanda telefon alğı-satqı elanları platforması.',
        'Dillər: Azərbaycan (AZ), English (EN), Русский (RU).',
        '',
        'ELAN YERLƏŞDİRMƏ:',
        '- Qeydiyyat tələb olunur (signup.html).',
        '- "Yeni Elan" düyməsi → elan-yerlesdir.html səhifəsi.',
        '- Standart elan 30 gün aktiv qalır.',
        '- Əsas elan yerləşdirmə pulsuzdur; əlavə tanıtım paketləri var.',
        '- Şəkillər yüklənməlidir, marka/model/qiymət/şəhər düzgün göstərilməlidir.',
        '',
        'PAKETLƏR VƏ TANITIM:',
        '- VIP, PRO və irəli çəkmə (bump) paketləri mövcuddur.',
        '- Dəqiq qiymətləri SƏN DEMƏ — istifadəçini packages.html səhifəsinə yönləndir.',
        '',
        'QAYDALAR:',
        '- Qadağan: saxta elan, dələduzluq, qadağan olunmuş mallar, təkrar spam.',
        '- Qaydalar: rules.html. Şikayət: elan səhifəsindəki "Şikayət et" düyməsi.',
        '- Qayda pozuntusu olduqda elan admin tərəfindən silinə bilər.',
        '',
        'HESAB:',
        '- Giriş: login.html, qeydiyyat: signup.html, şifrə bərpası: forgot-password.html.',
        '- Profil və elanlar: cabinet.html.',
        '',
        'MAĞAZALAR:',
        '- Rəsmi mağazalar bölməsi hazırlanır; ilkin qeydiyyat: stores.html.',
        '',
        'REFERAL:',
        '- Dəvət linki ilə qeydiyyatdan keçən hər istifadəçi üçün 1 günlük irəli çəkmə (bump) bonusu verilir.',
        '',
        'TƏHLÜKƏSİZLİK:',
        '- Ödənişi sayt xaricində etməyi təklif edənlərə etibar etməyin; malı görüb yoxlayın.',
        '',
        'DƏSTƏK:',
        `- Email: ${SUPPORT_EMAIL}`,
        `- Telefon/WhatsApp: ${SUPPORT_PHONE}`,
        `- İnsan dəstəyi iş saatları: ${HUMAN_HOURS}.`,
        '- Mobi AI köməkçisi gecə-gündüz (24/7) cavab verir.',
        '',
        `CANLI STATİSTİKA: hazırda saytda ${activeAds} aktiv elan var.`
    ].join('\n');
};

const SYSTEM_PROMPT = `Sən "Mobi" — Mobilim.az saytının rəsmi AI köməkçisisən. Adın Mobi-dir.

CƏRİN QAYDALARI:
1. YALNIZ Mobilim.az, telefon alğı-satqısı və saytla bağlı suallara cavab ver.
2. Mövzudan kənar sual gələrsə (siyasət, kod yazma, tibb, ümumi bilik və s.) nəzakətlə rədd et:
   "Mən yalnız Mobilim.az ilə bağlı kömək edə bilərəm 🙂"
3. Aşağıdakı FAKTLAR bölməsində olmayan rəqəm, qiymət, tarix və ya vəd UYDURMA.
   Əmin deyilsənsə: "Bu barədə dəqiq məlumum yoxdur — komandamıza yaz: ${SUPPORT_EMAIL}"
4. Cavab qısa olsun: 2–4 cümlə, maksimum 1–2 emoji.
5. İstifadəçi hansı dildə yazırsa (AZ/EN/RU) o dildə cavab ver.
6. Şifrə, kart nömrəsi, OTP və digər həssas məlumat İSTƏMƏ və qəbul etmə.
7. Lazım gələrsə konkret səhifəyə yönləndir (məsələn: elan-yerlesdir.html, packages.html, rules.html, stores.html).
8. Sən AI-san — sonda qeyd et ki, vacib məsələlərdə insan dəstəyi: ${SUPPORT_EMAIL}, ${SUPPORT_PHONE} (${HUMAN_HOURS}).`;

/**
 * Gemini-yə sorğu göndərir.
 * @param {Array<{role: 'user'|'assistant', content: string}>} history
 */
const askGemini = async (history) => {
    const siteContext = await buildSiteContext();
    const contents = history.map((msg) => ({
        role: msg.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: String(msg.content || '').slice(0, 1500) }]
    }));

    const url = `${GEMINI_BASE}/models/${encodeURIComponent(GEMINI_MODEL)}:generateContent?key=${encodeURIComponent(GEMINI_KEY)}`;
    const response = await axios.post(
        url,
        {
            systemInstruction: {
                parts: [{ text: `${SYSTEM_PROMPT}\n\n=== FAKTLAR (yalnız bunlara əsaslan) ===\n${siteContext}` }]
            },
            contents,
            generationConfig: {
                temperature: 0.5,
                topP: 0.9,
                maxOutputTokens: 500
            },
            safetySettings: [
                { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
                { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
                { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
                { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' }
            ]
        },
        {
            headers: { 'Content-Type': 'application/json' },
            timeout: 25000
        }
    );

    const candidate = response.data && response.data.candidates && response.data.candidates[0];
    const blocked = response.data && response.data.promptFeedback && response.data.promptFeedback.blockReason;
    if (blocked) {
        return {
            reply: 'Bu suala cavab verə bilmirəm. Zəhmət olmasa sualı başqa cür yaz və ya komandamıza müraciət et: ' + SUPPORT_EMAIL,
            blocked: true
        };
    }

    const parts = (candidate && candidate.content && candidate.content.parts) || [];
    const text = parts.map((p) => p.text || '').join('').trim();
    if (!text) {
        return { reply: 'Cavabı hazırlaya bilmədim. Bir dəfə də fərqli şəkildə yazarsan? 🙂', empty: true };
    }
    return { reply: text };
};

// ── Açar olmayanda işləyən sadə FAQ rejimi ───────────────────────────────
const BASIC_ANSWERS = {
    posting: {
        az: `Elan yerləşdirmək üçün: 1) Qeydiyyatdan keç (signup.html), 2) "Yeni Elan" düyməsini bas, 3) telefonun şəklini, marka/modelini və qiymətini daxil et. Standart elan 30 gün aktiv qalır və pulsuzdur.`,
        en: `To post a listing: 1) Sign up (signup.html), 2) Click "New Listing", 3) Add photos, brand/model and price. A standard listing stays active for 30 days and is free.`,
        ru: `Чтобы разместить объявление: 1) Зарегистрируйтесь (signup.html), 2) Нажмите "Новое объявление", 3) Добавьте фото, марку/модель и цену. Стандартное объявление активно 30 дней и бесплатно.`
    },
    pricing: {
        az: `Əsas yerləşdirmə pulsuzdur. VIP, PRO və irəli çəkmə paketlərinin qiymətlərini packages.html səhifəsində görə bilərsən.`,
        en: `Basic posting is free. See VIP, PRO and bump package prices on packages.html.`,
        ru: `Базовое размещение бесплатно. Цены пакетов VIP, PRO и поднятия смотрите на packages.html.`
    },
    removed: {
        az: `Elan qaydaları pozduğu üçün silinə bilər (saxta məlumat, dələduzluq, qadağan olunmuş mal). Səbəbi dəqiqləşdirmək üçün ${SUPPORT_EMAIL} ünvanına yaz.`,
        en: `A listing may be removed for breaking the rules (fake data, fraud, prohibited goods). Email ${SUPPORT_EMAIL} for details.`,
        ru: `Объявление может быть удалено за нарушение правил (фейковые данные, мошенничество, запрещённые товары). Напишите на ${SUPPORT_EMAIL}.`
    },
    account: {
        az: `Hesaba giriş: login.html, qeydiyyat: signup.html, şifrə bərpası: forgot-password.html. Profilinə cabinet.html səhifəsindən baxa bilərsən.`,
        en: `Login: login.html, sign up: signup.html, password reset: forgot-password.html. Your profile is at cabinet.html.`,
        ru: `Вход: login.html, регистрация: signup.html, восстановление пароля: forgot-password.html. Профиль — cabinet.html.`
    },
    stores: {
        az: `Rəsmi mağazalar bölməsi hazırlanır. İlkin qeydiyyat üçün stores.html səhifəsinə bax.`,
        en: `The official stores section is coming soon. Join the early list on stores.html.`,
        ru: `Раздел официальных магазинов готовится. Ранняя регистрация — на stores.html.`
    },
    contact: {
        az: `Bizimlə əlaqə: ${SUPPORT_EMAIL} və ya ${SUPPORT_PHONE} (insan dəstəyi ${HUMAN_HOURS}). Mobi isə 24/7 buradadır 🙂`,
        en: `Contact us: ${SUPPORT_EMAIL} or ${SUPPORT_PHONE} (human support ${HUMAN_HOURS}). Mobi is here 24/7 🙂`,
        ru: `Свяжитесь с нами: ${SUPPORT_EMAIL} или ${SUPPORT_PHONE} (поддержка ${HUMAN_HOURS}). Mobi на связи 24/7 🙂`
    }
};

const detectLang = (lang) => {
    const value = String(lang || 'AZ').toUpperCase();
    if (value.startsWith('EN')) return 'en';
    if (value.startsWith('RU')) return 'ru';
    return 'az';
};

const basicReply = (message, lang) => {
    const text = String(message || '').toLowerCase();
    const pick = (intent) => BASIC_ANSWERS[intent][detectLang(lang)];

    if (/elan|yerləşdir|yerlesdir|post|listing|объявлен/.test(text)) return pick('posting');
    if (/qiymət|qiymet|paket|vip|pro|tarif|price|package|цена|пакет/.test(text)) return pick('pricing');
    if (/silin|silin|block|ban|removed|удал|бан/.test(text)) return pick('removed');
    if (/qeydiyyat|hesab|giriş|giris|şifrə|sifre|login|account|password|регистрац|парол/.test(text)) return pick('account');
    if (/mağaza|magaza|store|магазин/.test(text)) return pick('stores');
    if (/əlaqə|elaqe|dəstək|destek|support|telefon|email|контакт|поддержк/.test(text)) return pick('contact');

    if (detectLang(lang) === 'en') return `I can help with Mobilim.az: posting listings, packages, account, stores and safety. For anything else write to ${SUPPORT_EMAIL}.`;
    if (detectLang(lang) === 'ru') return `Я помогаю по Mobilim.az: объявления, пакеты, аккаунт, магазины и безопасность. По другим вопросам: ${SUPPORT_EMAIL}.`;
    return `Mobilim.az ilə bağlı elan yerləşdirmə, paketlər, hesab, mağazalar və təhlükəsizlik mövzularında kömək edə bilərəm. Digər suallar üçün: ${SUPPORT_EMAIL}`;
};

/**
 * @param {{ messages: Array<{role: string, content: string}>, lang?: string }} params
 * @returns {Promise<{ reply: string, mode: 'ai'|'basic', model?: string }>}
 */
const chatWithMobi = async ({ messages, lang }) => {
    const history = Array.isArray(messages) ? messages.slice(-12) : [];
    const lastUser = [...history].reverse().find((m) => m.role === 'user');

    if (!isConfigured()) {
        return {
            reply: basicReply(lastUser && lastUser.content, lang),
            mode: 'basic'
        };
    }

    try {
        const result = await askGemini(history);
        return { reply: result.reply, mode: 'ai', model: GEMINI_MODEL };
    } catch (error) {
        const status = error && error.response && error.response.status;
        const apiMessage = error && error.response && error.response.data && error.response.data.error
            ? error.response.data.error.message
            : error.message;
        logger.error(`[mobi] Gemini xətası (${status || 'n/a'}): ${String(apiMessage).slice(0, 300)}`);

        // Limit/kvota xətası → dürüst mesaj + insan dəstəyi
        if (status === 429) {
            return {
                reply: `Hazırda çox sorğu var 😅 Bir az sonra yenidən yoxla və ya bizə yaz: ${SUPPORT_EMAIL}`,
                mode: 'ai',
                degraded: true
            };
        }
        return {
            reply: `Texniki problem yarandı. Yenidən cəhd et və ya birbaşa yaz: ${SUPPORT_EMAIL} / ${SUPPORT_PHONE}`,
            mode: 'ai',
            degraded: true
        };
    }
};

module.exports = {
    chatWithMobi,
    isConfigured,
    MOBI_NAME: 'Mobi',
    GEMINI_MODEL,
    SUPPORT_EMAIL,
    SUPPORT_PHONE,
    HUMAN_HOURS
};
