const express = require('express');
const router = express.Router();
const path = require('path');

const pages = {
  '/': 'index.html',
  '/about': 'about.html',
  '/services': 'services.html',
  '/case-studies': 'case-studies.html',
  '/blog': 'blog.html',
  '/contact': 'contact.html',
  '/privacy-policy': 'privacy.html',
  '/terms-of-service': 'terms.html',
};

Object.entries(pages).forEach(([route, file]) => {
  router.get(route, (req, res) => {
    res.sendFile(path.join(__dirname, '../public', file));
  });
});

router.get('/sitemap.xml', (req, res) => {
  res.type('application/xml');
  res.sendFile(path.join(__dirname, '../public', 'sitemap.xml'));
});

router.get('/robots.txt', (req, res) => {
  res.type('text/plain');
  res.sendFile(path.join(__dirname, '../public', 'robots.txt'));
});

module.exports = router;
