require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const compression = require('compression');
const morgan = require('morgan');
const path = require('path');
const rateLimit = require('express-rate-limit');
const nodemailer = require('nodemailer');

const app = express();
const PORT = process.env.PORT || 3000;

// Security & performance middleware
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com", "https://cdnjs.cloudflare.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com", "https://cdnjs.cloudflare.com"],
      scriptSrc: ["'self'", "'unsafe-inline'"],
      imgSrc: ["'self'", "data:", "https:"],
      connectSrc: ["'self'"],
    },
  },
}));
app.use(compression());
app.use(morgan('combined'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rate limiting
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 200 });
app.use(limiter);

const contactLimiter = rateLimit({ windowMs: 60 * 60 * 1000, max: 10 });

// ── CONTACT FORM API (must be before static/page routes) ──
app.post('/contact', contactLimiter, async (req, res) => {
  const { name, email, company, phone, service, budget, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ success: false, message: 'Please fill in your name, email, and message.' });
  }

  // Basic email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ success: false, message: 'Please enter a valid email address.' });
  }

  console.log('Contact Form Submission:', { name, email, company, phone, service, budget, message });

  // Send email if credentials are configured
  if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
    try {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      });

      const toAddress = process.env.EMAIL_TO || process.env.EMAIL_USER;

      await transporter.sendMail({
        from: `"Intelligent AI Hub" <${process.env.EMAIL_USER}>`,
        to: toAddress,
        replyTo: email,
        subject: `New Enquiry from ${name} — ${service || 'General'}`,
        html: `
          <div style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:24px;border:1px solid #e5e7eb;border-radius:8px">
            <h2 style="color:#4f7cff;margin-bottom:16px">New Contact Form Submission</h2>
            <table style="width:100%;border-collapse:collapse">
              <tr><td style="padding:8px 0;color:#6b7fa0;width:130px"><strong>Name</strong></td><td style="padding:8px 0">${name}</td></tr>
              <tr><td style="padding:8px 0;color:#6b7fa0"><strong>Email</strong></td><td style="padding:8px 0"><a href="mailto:${email}">${email}</a></td></tr>
              ${company ? `<tr><td style="padding:8px 0;color:#6b7fa0"><strong>Company</strong></td><td style="padding:8px 0">${company}</td></tr>` : ''}
              ${phone ? `<tr><td style="padding:8px 0;color:#6b7fa0"><strong>Phone</strong></td><td style="padding:8px 0">${phone}</td></tr>` : ''}
              ${service ? `<tr><td style="padding:8px 0;color:#6b7fa0"><strong>Service</strong></td><td style="padding:8px 0">${service}</td></tr>` : ''}
              ${budget ? `<tr><td style="padding:8px 0;color:#6b7fa0"><strong>Budget</strong></td><td style="padding:8px 0">${budget}</td></tr>` : ''}
            </table>
            <div style="margin-top:20px;padding:16px;background:#f9fafb;border-radius:6px">
              <strong style="color:#6b7fa0">Message</strong>
              <p style="margin-top:8px;color:#1f2937;white-space:pre-wrap">${message}</p>
            </div>
          </div>
        `,
      });

      console.log(`Email sent to ${toAddress}`);
    } catch (err) {
      console.error('Email send error:', err.message);
      // Still return success to user — submission was logged
    }
  } else {
    console.warn('Email not configured. Set EMAIL_USER, EMAIL_PASS and EMAIL_TO in .env to enable delivery.');
  }

  res.json({ success: true, message: "Thank you, " + name + "! We'll be in touch within 24 hours." });
});

// Static files
app.use(express.static(path.join(__dirname, 'public'), {
  maxAge: '1d',
  etag: true,
}));

// Page routes
const routes = require('./routes/index');
app.use('/', routes);

// 404
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, 'public', '404.html'));
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Internal Server Error');
});

app.listen(PORT, () => {
  console.log(`Intelligent AI Hub running on http://localhost:${PORT}`);
});
