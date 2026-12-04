/**
 * Mağaza açılışı ilkin qeydiyyatı üçün bildiriş xidməti.
 *
 * Bir müraciət daxil olduqda 3 kanal EYNİ ANDA işə salınır:
 *   1) EMAIL  — istifadəçiyə təsdiq məktubu + adminə yeni müraciət bildirişi
 *   2) SMS    — admin nömrəsinə qısa mesaj (sms.az / bulk SMS / Twilio)
 *   3) WHATSAPP — admin nömrəsinə WhatsApp mesajı (Twilio və ya Meta Cloud API)
 *
 * Provayder açarı yoxdursa kanal "skipped" (konfiqurasiya yoxdur) və ya
 * "simulated" (SMTP yoxdur → email konsola yazılır) kimi işarələnir.
 * Heç bir kanalın xətası əsas sorğunu pozmur — Promise.allSettled istifadə olunur.
 */
const axios = require('axios');
const sendEmail = require('../utils/sendEmail');
const logger = require('../utils/logger');

const ADMIN_EMAIL = process.env.STORE_WAITLIST_ADMIN_EMAIL || process.env.ADMIN_EMAIL || 'mobilim.az@gmail.com';
const ADMIN_PHONE = process.env.STORE_WAITLIST_ADMIN_PHONE || process.env.ADMIN_PHONE || '';

const SITE_URL = (process.env.FRONTEND_URL || 'https://mobilim-az.onrender.com').replace(/\/$/, '');

const isSmtpConfigured = () => Boolean(
    (process.env.EMAIL_HOST || process.env.SMTP_HOST) &&
    (process.env.EMAIL_USER || process.env.SMTP_USER) &&
    (process.env.EMAIL_PASS || process.env.SMTP_PASS)
);

const normalizePhone = (value) => {
    const raw = String(value || '').replace(/[^\d+]/g, '');
    if (!raw) return '';
    return raw.startsWith('+') ? raw : `+${raw}`;
};

const nowLabel = () => new Date().toLocaleString('az-AZ', { timeZone: 'Asia/Baku' });

// ── Email: istifadəçiyə təsdiq ────────────────────────────────────────────
const userEmailHtml = (email) => `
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

// ── Email: adminə yeni müraciət ───────────────────────────────────────────
const adminEmailHtml = ({ email, ip }) => `
<!DOCTYPE html>
<html lang="az">
<head><meta charset="UTF-8"><title>Yeni mağaza müraciəti</title></head>
<body style="margin:0;padding:24px;background:#f3f4f6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#1f2937;">
    <div style="max-width:560px;margin:0 auto;background:#fff;border-radius:14px;overflow:hidden;border:1px solid #e5e7eb;">
        <div style="background:#111827;padding:22px 26px;">
            <h1 style="margin:0;color:#fff;font-size:19px;">🏪 Yeni mağaza açılışı müraciəti</h1>
        </div>
        <div style="padding:24px 26px;font-size:15px;line-height:1.65;">
            <p style="margin:0 0 14px 0;">Mobilim.az saytında mağaza açılışı üçün yeni ilkin qeydiyyat daxil oldu.</p>
            <table style="width:100%;border-collapse:collapse;font-size:14px;">
                <tr>
                    <td style="padding:8px 0;color:#6b7280;width:110px;">Email:</td>
                    <td style="padding:8px 0;font-weight:700;">${email}</td>
                </tr>
                <tr>
                    <td style="padding:8px 0;color:#6b7280;">IP ünvan:</td>
                    <td style="padding:8px 0;">${ip || '—'}</td>
                </tr>
                <tr>
                    <td style="padding:8px 0;color:#6b7280;">Tarix:</td>
                    <td style="padding:8px 0;">${nowLabel()}</td>
                </tr>
            </table>
            <div style="margin-top:20px;">
                <a href="${SITE_URL}/admin.html" style="display:inline-block;background:#6c5bff;color:#fff;text-decoration:none;padding:10px 18px;border-radius:8px;font-weight:700;font-size:14px;">Admin panelə keç</a>
            </div>
        </div>
        <div style="background:#f9fafb;padding:14px 26px;border-top:1px solid #f3f4f6;font-size:12px;color:#9ca3af;">
            Bu bildiriş avtomatik göndərilib — Mobilim.az mağaza waitlist sistemi.
        </div>
    </div>
</body>
</html>
`;

const asResult = (status, detail = '', providerId = '') => ({
    status,
    detail,
    providerId,
    sentAt: status === 'sent' || status === 'simulated' ? new Date() : null
});

const sendUserConfirmationEmail = async (email) => {
    const response = await sendEmail({
        email,
        subject: 'Mobilim.az — Mağaza Açılışı üçün Müraciətiniz Qeydə Alındı! 🚀',
        html: userEmailHtml(email),
        message: `Salam! Mobilim.az platformasında rəsmi mağaza açılışı üçün ilkin müraciətiniz qeydə alındı. Mağazalar açılan kimi qeydiyyat linkiniz bu ünvana (${email}) göndəriləcək.`
    });
    if (response && response.simulated) {
        return asResult('simulated', 'SMTP konfiqurasiya edilməyib — email simulyasiya olundu');
    }
    return asResult('sent', 'Təsdiq emaili göndərildi', response && response.messageId ? String(response.messageId) : '');
};

const sendAdminNotificationEmail = async ({ email, ip }) => {
    const response = await sendEmail({
        email: ADMIN_EMAIL,
        subject: `🏪 Yeni mağaza müraciəti: ${email}`,
        html: adminEmailHtml({ email, ip }),
        message: `Yeni mağaza açılışı müraciəti: ${email} | IP: ${ip || '—'} | ${nowLabel()}`
    });
    if (response && response.simulated) {
        return asResult('simulated', `Admin emaili (${ADMIN_EMAIL}) simulyasiya olundu — SMTP yoxdur`);
    }
    return asResult('sent', `Admin emaili (${ADMIN_EMAIL}) göndərildi`, response && response.messageId ? String(response.messageId) : '');
};

// ── SMS: sms.az / bulk API / Twilio ───────────────────────────────────────
const sendAdminSms = async (message) => {
    const phone = normalizePhone(ADMIN_PHONE);
    if (!phone) {
        return asResult('skipped', 'ADMIN_PHONE / STORE_WAITLIST_ADMIN_PHONE təyin edilməyib');
    }

    const provider = String(
        process.env.SMS_PROVIDER || (process.env.TWILIO_ACCOUNT_SID ? 'twilio' : 'generic')
    ).toLowerCase();

    if (provider === 'twilio') {
        const sid = process.env.TWILIO_ACCOUNT_SID;
        const token = process.env.TWILIO_AUTH_TOKEN;
        const from = process.env.TWILIO_SMS_FROM;
        if (!sid || !token || !from) {
            return asResult('skipped', 'Twilio SMS açarları yoxdur (TWILIO_ACCOUNT_SID / TWILIO_AUTH_TOKEN / TWILIO_SMS_FROM)');
        }
        const body = new URLSearchParams({ To: phone, From: from, Body: message });
        const response = await axios.post(
            `https://api.twilio.com/2010-04-01/Accounts/${encodeURIComponent(sid)}/Messages.json`,
            body.toString(),
            {
                auth: { username: sid, password: token },
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                timeout: 15000
            }
        );
        return asResult('sent', 'SMS Twilio ilə göndərildi', response.data && response.data.sid ? String(response.data.sid) : '');
    }

    // generic / sms.az uyğun adapter
    const apiUrl = process.env.SMS_API_URL;
    const apiKey = process.env.SMS_API_KEY;
    if (!apiUrl || !apiKey) {
        return asResult('skipped', 'SMS_API_URL / SMS_API_KEY yoxdur (sms.az və ya bulk SMS provayderi)');
    }
    const response = await axios.post(
        apiUrl,
        {
            api_key: apiKey,
            apiKey,
            sender: process.env.SMS_SENDER || '',
            to: phone,
            phone,
            message,
            text: message
        },
        {
            headers: {
                Authorization: `Bearer ${apiKey}`,
                'Content-Type': 'application/json'
            },
            timeout: 15000
        }
    );
    return asResult('sent', 'SMS provayderə göndərildi', response.data && (response.data.id || response.data.message_id) ? String(response.data.id || response.data.message_id) : '');
};

// ── WhatsApp: Twilio və ya Meta Cloud API ─────────────────────────────────
const sendAdminWhatsApp = async (message) => {
    const phone = normalizePhone(ADMIN_PHONE);
    if (!phone) {
        return asResult('skipped', 'ADMIN_PHONE / STORE_WAITLIST_ADMIN_PHONE təyin edilməyib');
    }

    const provider = String(
        process.env.WHATSAPP_PROVIDER ||
        (process.env.TWILIO_WHATSAPP_FROM ? 'twilio' : (process.env.WHATSAPP_PHONE_NUMBER_ID ? 'meta' : 'none'))
    ).toLowerCase();

    if (provider === 'twilio') {
        const sid = process.env.TWILIO_ACCOUNT_SID;
        const token = process.env.TWILIO_AUTH_TOKEN;
        const from = process.env.TWILIO_WHATSAPP_FROM;
        if (!sid || !token || !from) {
            return asResult('skipped', 'Twilio WhatsApp açarları yoxdur (TWILIO_ACCOUNT_SID / TWILIO_AUTH_TOKEN / TWILIO_WHATSAPP_FROM)');
        }
        const fromNumber = from.startsWith('whatsapp:') ? from : `whatsapp:${from}`;
        const toNumber = `whatsapp:${phone}`;
        const body = new URLSearchParams({ To: toNumber, From: fromNumber, Body: message });
        const response = await axios.post(
            `https://api.twilio.com/2010-04-01/Accounts/${encodeURIComponent(sid)}/Messages.json`,
            body.toString(),
            {
                auth: { username: sid, password: token },
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                timeout: 15000
            }
        );
        return asResult('sent', 'WhatsApp mesajı Twilio ilə göndərildi', response.data && response.data.sid ? String(response.data.sid) : '');
    }

    if (provider === 'meta') {
        const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
        const token = process.env.WHATSAPP_ACCESS_TOKEN;
        const version = process.env.WHATSAPP_API_VERSION || 'v21.0';
        if (!phoneNumberId || !token) {
            return asResult('skipped', 'Meta WhatsApp açarları yoxdur (WHATSAPP_PHONE_NUMBER_ID / WHATSAPP_ACCESS_TOKEN)');
        }
        const response = await axios.post(
            `https://graph.facebook.com/${version}/${encodeURIComponent(phoneNumberId)}/messages`,
            {
                messaging_product: 'whatsapp',
                recipient_type: 'individual',
                to: phone.replace(/^\+/, ''),
                type: 'text',
                text: { preview_url: false, body: message }
            },
            {
                headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
                timeout: 15000
            }
        );
        const id = response.data && response.data.messages && response.data.messages[0] && response.data.messages[0].id;
        return asResult('sent', 'WhatsApp mesajı Meta Cloud API ilə göndərildi', id ? String(id) : '');
    }

    return asResult('skipped', 'WHATSAPP_PROVIDER təyin edilməyib (twilio və ya meta)');
};

const safeChannel = async (name, fn) => {
    try {
        return await fn();
    } catch (error) {
        const detail = error && error.response && error.response.data
            ? JSON.stringify(error.response.data).slice(0, 300)
            : (error && error.message ? error.message : 'Naməlum xəta');
        logger.error(`[store-waitlist] ${name} kanalı uğursuz oldu: ${detail}`);
        return asResult('failed', detail.slice(0, 300));
    }
};

/**
 * Bütün bildiriş kanallarını paralel işə salır.
 * @returns {Promise<{userEmail: object, adminEmail: object, sms: object, whatsapp: object}>}
 */
const dispatchStoreWaitlistNotifications = async ({ email, ip }) => {
    const smsText = `Mobilim.az: Yeni magaza qeydiyyati: ${email}`;
    const waText = `🏪 Yeni mağaza müraciəti\nEmail: ${email}\nIP: ${ip || '—'}\nTarix: ${nowLabel()}`;

    const [userEmail, adminEmail, sms, whatsapp] = await Promise.all([
        safeChannel('userEmail', () => sendUserConfirmationEmail(email)),
        safeChannel('adminEmail', () => sendAdminNotificationEmail({ email, ip })),
        safeChannel('sms', () => sendAdminSms(smsText)),
        safeChannel('whatsapp', () => sendAdminWhatsApp(waText))
    ]);

    return { userEmail, adminEmail, sms, whatsapp };
};

module.exports = {
    dispatchStoreWaitlistNotifications,
    isSmtpConfigured,
    ADMIN_EMAIL,
    ADMIN_PHONE
};
