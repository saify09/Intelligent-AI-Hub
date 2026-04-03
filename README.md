# 🧠 Intelligent AI Hub — Company Website

Production-ready website for **Intelligent AI Hub**, an AI Consulting & IT Services company founded by **Saifuddin Hanif**.

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm

### Install & Run

```bash
# 1. Install dependencies
npm install

# 2. Start the server
npm start

# 3. Open in browser
# http://localhost:3000
```

---

## 📁 Project Structure

```
intelligent-ai-hub/
├── server.js              # Express server (entry point)
├── package.json
├── routes/
│   └── index.js           # Page routing
└── public/
    ├── index.html          # Homepage
    ├── about.html          # About / Founder page
    ├── services.html       # Services detail page
    ├── case-studies.html   # Client case studies
    ├── blog.html           # Blog listing
    ├── contact.html        # Contact form
    ├── privacy.html        # Privacy policy
    ├── terms.html          # Terms of service
    ├── 404.html            # Custom 404 page
    ├── sitemap.xml         # SEO sitemap
    ├── robots.txt          # SEO robots file
    ├── css/
    │   └── style.css       # Full design system
    ├── js/
    │   └── main.js         # Interactive features
    └── images/
        └── favicon.svg     # SVG favicon / logo
```

---

## 🌐 Pages Included

| Page | URL | Description |
|------|-----|-------------|
| Homepage | `/` | Hero, services overview, process, testimonials, pricing, FAQ, CTA |
| About | `/about` | Founder story, mission, values, skills |
| Services | `/services` | Detailed breakdown of all 6 service areas |
| Case Studies | `/case-studies` | 5 detailed client results with metrics |
| Blog | `/blog` | 6 article cards + newsletter signup |
| Contact | `/contact` | Full contact form with service/budget selection |
| Privacy Policy | `/privacy-policy` | GDPR-compliant privacy policy |
| Terms of Service | `/terms-of-service` | Service terms |

---

## ✅ SEO Features

- Semantic HTML5 with proper heading hierarchy (H1→H2→H3)
- Meta title + description on every page
- Open Graph & Twitter Card tags on homepage
- Schema.org JSON-LD structured data (ProfessionalService)
- Canonical URLs on all pages
- XML Sitemap (`/sitemap.xml`)
- robots.txt (`/robots.txt`)
- Mobile-first responsive design
- Fast load (static HTML, compressed assets)
- Security headers via Helmet.js

---

## 🔒 Production Security

- `helmet` — HTTP security headers
- `compression` — Gzip compression
- `express-rate-limit` — Rate limiting (200 req/15min global, 10/hr on contact form)
- HTTPS enforced in production (add SSL via nginx/Cloudflare)

---

## 🚢 Deployment

### Option A: VPS (Ubuntu)

```bash
# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Clone / upload project
git clone <your-repo> /var/www/intelligent-ai-hub
cd /var/www/intelligent-ai-hub
npm install --production

# Install PM2 for process management
npm install -g pm2
pm2 start server.js --name "intelligent-ai-hub"
pm2 startup && pm2 save
```

### Option B: Railway / Render / Fly.io

1. Push to GitHub
2. Connect repo to Railway/Render
3. Set `PORT` environment variable if needed
4. Deploy — it will auto-detect Node.js

### Option C: Vercel (with serverless adapter)

Not recommended for this Express setup — use Railway or Render instead.

---

## 🔧 Customization Checklist

Before going live, update these placeholders:

- [ ] `hello@intelligentaihub.com` → your real email
- [ ] `+92 300 123 4567` → your real phone number
- [ ] WhatsApp link `https://wa.me/923001234567` → your WhatsApp number
- [ ] LinkedIn URL → your real LinkedIn
- [ ] `intelligentaihub.com` in all canonical/OG URLs → your real domain
- [ ] Contact form: wire up to email (use Nodemailer or Resend)
- [ ] Blog articles: replace mock posts with real content
- [ ] Pricing: adjust to your real rates
- [ ] Update `sitemap.xml` `lastmod` dates after going live

---

## 📧 Wiring Up the Contact Form (Email)

Add Nodemailer to send real emails:

```bash
npm install nodemailer
```

Then in `server.js`, replace the `console.log` in `/contact` handler with:

```javascript
const nodemailer = require('nodemailer');
const transporter = nodemailer.createTransport({
  service: 'gmail', // or use SMTP
  auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS }
});

await transporter.sendMail({
  from: email,
  to: 'hello@intelligentaihub.com',
  subject: `New inquiry from ${name} — ${service}`,
  text: `Name: ${name}\nEmail: ${email}\nCompany: ${company}\nMessage: ${message}`
});
```

---

## 🌍 Environment Variables (Production)

```env
PORT=3000
NODE_ENV=production
EMAIL_USER=your@gmail.com
EMAIL_PASS=your-app-password
```

---

Built with ❤️ for Intelligent AI Hub by Saifuddin Hanif.
