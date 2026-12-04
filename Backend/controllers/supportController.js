const {
    chatWithMobi,
    isConfigured,
    MOBI_NAME,
    GEMINI_MODEL,
    SUPPORT_EMAIL,
    SUPPORT_PHONE,
    HUMAN_HOURS
} = require('../services/mobiAssistant');

const MAX_MESSAGES = 12;
const MAX_MESSAGE_CHARS = 1200;

// Giriş mesajlarını təmizləyir və limitlərə salır
const sanitizeMessages = (raw) => {
    if (!Array.isArray(raw)) return [];
    return raw
        .filter((item) => item && typeof item.content === 'string' && item.content.trim())
        .slice(-MAX_MESSAGES)
        .map((item) => ({
            role: item.role === 'assistant' ? 'assistant' : 'user',
            content: item.content.trim().slice(0, MAX_MESSAGE_CHARS)
        }));
};

// @desc    Mobi AI köməkçisi ilə söhbət
// @route   POST /api/support/chat
// @access  Public (rate limit ilə qorunur)
const mobiChat = async (req, res) => {
    try {
        const messages = sanitizeMessages(req.body && req.body.messages);
        const last = messages[messages.length - 1];

        if (!last || last.role !== 'user') {
            return res.status(400).json({
                success: false,
                message: 'Mesaj göndərilmədi. Zəhmət olmasa sualını yaz.'
            });
        }

        const result = await chatWithMobi({
            messages,
            lang: req.body && req.body.lang
        });

        return res.status(200).json({
            success: true,
            reply: result.reply,
            mode: result.mode,
            model: result.model || null,
            degraded: Boolean(result.degraded)
        });
    } catch (error) {
        console.error('[mobi] chat xətası:', error.message);
        return res.status(500).json({
            success: false,
            message: 'Mobi cavab verə bilmədi. Yenidən cəhd et və ya bizə yaz: info@mobilim.az'
        });
    }
};

// @desc    Mobi-nin hazırkı rejimi (AI / sadə FAQ)
// @route   GET /api/support/status
// @access  Public
const mobiStatus = (req, res) => {
    const configured = isConfigured();
    return res.status(200).json({
        success: true,
        name: MOBI_NAME,
        mode: configured ? 'ai' : 'basic',
        model: configured ? GEMINI_MODEL : null,
        supportEmail: SUPPORT_EMAIL,
        supportPhone: SUPPORT_PHONE,
        humanHours: HUMAN_HOURS
    });
};

module.exports = { mobiChat, mobiStatus };
