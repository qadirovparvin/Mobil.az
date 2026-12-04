const nodemailer = require('nodemailer');

// Gmail App Password-u adətən boşluqlarla göstərilir ("abcd efgh ijkl mnop").
// Nodemailer boşluqları qəbul etmir — təmizləyirik.
const cleanSecret = (value) => String(value || '').replace(/\s+/g, '');

const sendEmail = async (options) => {
    // Həm EMAIL_*, həm də SMTP_* açarları dəstəklənir (SMTP_* prioritetdir)
    const host = process.env.SMTP_HOST || process.env.EMAIL_HOST;
    const user = process.env.SMTP_USER || process.env.EMAIL_USER;
    const pass = cleanSecret(process.env.SMTP_PASS || process.env.EMAIL_PASS);
    const port = parseInt(process.env.SMTP_PORT || process.env.EMAIL_PORT, 10) || 587;
    const from = process.env.SMTP_FROM || process.env.EMAIL_FROM || user || 'noreply@mobilim.az';

    const hasSmtp = Boolean(host && user && pass);

    if (!hasSmtp) {
        console.log('\n============================================================');
        console.log('📧  EMAIL SIMULATION (SMTP konfiqurasiyası yoxdur)          ');
        console.log('------------------------------------------------------------');
        console.log(`To:      ${options.email}`);
        console.log(`Subject: ${options.subject}`);
        console.log('Content snippet:');
        console.log(options.message || options.html);
        console.log('============================================================\n');
        return { simulated: true };
    }

    const transporter = nodemailer.createTransport({
        host,
        port,
        secure: port === 465, // 465 → SSL, 587/25 → STARTTLS
        auth: {
            user,
            pass
        },
        // Gmail üçün sertifikat yoxlaması standart olaraq açıqdır
        tls: { minVersion: 'TLSv1.2' },
        connectionTimeout: 15000,
        greetingTimeout: 15000,
        socketTimeout: 20000
    });

    const mailOptions = {
        from: `Mobilim.az <${from}>`,
        to: options.email,
        subject: options.subject,
        html: options.html || options.message,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log(`📧 Email sent: ${info.messageId}`);
    return info;
};

module.exports = sendEmail;
