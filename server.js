require('dotenv').config();
const express = require('express');
const path = require('path');
const expressLayouts = require('express-ejs-layouts');

const app = express();

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.set('layout', 'layout');

// Middleware
app.use(expressLayouts);
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.get('/', (req, res) => {
  res.render('index', {
    title: 'OpenCRO - Your science works. Your value exposed - OpenCRO identifies the cyber and privacy threats most likely to impact revenue, regulatory approval, reputation, and patients.'
  });
});

// Legacy URL: Assure tier renamed to FDA Cyber
app.get('/assure', (req, res) => {
  res.redirect(301, '/fda-cyber');
});

app.get('/clear', (req, res) => {
  res.render('assure', {
    title: 'OpenCRO - How much of your value is at risk?'
  });
});

app.get('/foundation', (req, res) => {
  res.render('foundation', {
    title: 'OpenCRO Foundation - How much of your value is at risk?'
  });
});

app.get('/engineering', (req, res) => {
  res.render('model', {
    title: 'OpenCRO Engineering - How much of your value is at risk?'
  });
});

// Legacy URL: Model tier renamed to Engineering
app.get('/model', (req, res) => {
  res.redirect(301, '/engineering');
});
app.get('/post-market', (req, res) => {
  res.render('operate', {
    title: 'OpenCRO Post-market - How much of your value is at risk?'
  });
});

// Legacy URL: Operate tier renamed to Post-market
app.get('/operate', (req, res) => {
  res.redirect(301, '/post-market');
});

app.get('/stress', (req, res) => {
  res.render('stress-test', {
    title: 'OpenCRO Stress Test - How much of your value is at risk?'
  });
});

app.get('/stress-test', (req, res) => {
  res.render('stress-test', {
    title: 'OpenCRO Stress Test - How much of your value is at risk?'
  });
});

app.get('/fda-cyber', (req, res) => {
  res.render('assure', {
    title: 'OpenCRO FDA Cyber - How much of your value is at risk?'
  });
});

app.get('/patient-safety', (req, res) => {
  res.render('patient-safety', {
    title: 'OpenCRO Patient Safety - How much of your value is at risk?'
  });
});

app.get('/assure-revenue', (req, res) => {
  res.render('assure-revenue', {
    title: 'Your science works. Your value exposed'
  });
});

app.get('/ai-threats', (req, res) => {
  res.render('ai-threats', {
    title: 'OpenCRO - How much of your value is at risk?'
  });
});

app.get('/get-peace', (req, res) => {
  res.render('get-peace', {
    title: 'OpenCRO - How much of your value is at risk?'
  });
});

app.get('/assure-ai-revenue', (req, res) => {
  res.render('assure-ai-revenue', {
    title: 'OpenCRO - How much of your value is at risk?',
    ogTitle: 'Your science works. Your value exposed',
    ogDescription: 'Your science works. Your value exposed'
  });
});

app.get('/assure-revenue-premarket', (req, res) => {
  res.render('assure-revenue-premarket', {
    title: 'OpenCRO identifies the cyber and privacy threats most likely to impact revenue, regulatory approval, reputation, and patients. ',
    ogTitle: 'Your science works. Your value exposed',
    ogDescription: 'Your science works. Your value exposed'
  });
});

app.get('/assure-revenue-deployment', (req, res) => {
  res.render('assure-revenue-deployment', {
    title: 'OpenCRO - How much of your value is at risk?',
    ogTitle: 'Your science works. Your value exposed',
    ogDescription: 'Your science works. Your value exposed'
  });
});

app.get('/pricing', (req, res) => {
  res.render('pricing', {
    title: 'Pricing - Fixed Outcome. Fixed Price. Unlimited Support. | OpenCRO',
    description: 'Fixed-price MedTech risk programs across three seasons of growth: The Sexy Start ($25,000), The Messy Middle ($75,000/yr) and The Funky Finish ($125,000+/yr). Fixed outcome, fixed price, unlimited support.'
  });
});

// Offer detail pages: three seasons of MedTech growth
app.get('/pricing/sexy-start', (req, res) => {
  res.render('pricing-sexy-start', {
    title: 'The Sexy Start - Risk Architecture for Seed to Series A MedTech ($25,000) | OpenCRO',
    description: 'Risk architecture for seed to Series A MedTech teams. A 2-hour Sharpies-only Business Threat Modeling workshop, a custom 4D risk model benchmarked against 1,500+ FDA-cleared AI devices, dollar-quantified exposure and a prioritized mitigation roadmap.'
  });
});

app.get('/pricing/messy-middle', (req, res) => {
  res.render('pricing-messy-middle', {
    title: 'The Messy Middle - Continuous Risk & FDA Cyber Operations for Scaling MedTech ($75,000/yr) | OpenCRO',
    description: 'Continuous risk and FDA cybersecurity operations for scaling MedTech. Complete FDA Cybersecurity submission documentation package (1 device), quarterly risk audits and model updates, and unlimited cross-functional Slack and email support.'
  });
});

app.get('/pricing/funky-finish', (req, res) => {
  res.render('pricing-funky-finish', {
    title: 'The Funky Finish - Enterprise Valuation & M&A/IPO Diligence Defense ($125,000+/yr) | OpenCRO',
    description: 'Protect enterprise valuation and survive buyer and underwriter diligence. M&A and IPO diligence war room, pre-diligence red-flag audit and remediation, global and hospital compliance governance, and monthly Board risk briefings.'
  });
});

app.get('/downloads', (req, res) => {
  res.render('downloads', {
    title: 'OpenCRO Downloads - Free Resources & Threat Modeling Guides',
    ogTitle: 'Download MedTech Threat Modeling Guides - OpenCRO',
    ogDescription: 'Free business threat modeling guide for medical device companies. Download FDA compliance resources and cybersecurity frameworks from OpenCRO.'
  });
});

app.get('/privacy', (req, res) => {
  res.render('privacy', {
    title: 'OpenCRO Privacy Policy'
  });
});

app.get('/tos', (req, res) => {
  res.render('tos', {
    title: 'OpenCRO Terms of Service'
  });
});

app.get('/risk-analysis', (req, res) => {
  res.render('risk-analysis', {
    title: 'Risk Analysis Library - OpenCRO'
  });
});

app.get('/contact', (req, res) => {
  res.render('contact', {
    title: 'Get in Touch - OpenCRO'
  });
});

// Sitemap for SEO
app.get('/sitemap.xml', (req, res) => {
  res.type('application/xml');
  res.send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://opencro.com/</loc>
    <lastmod>2024-06-22</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://opencro.com/downloads</loc>
    <lastmod>2024-06-22</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://opencro.com/pricing</loc>
    <lastmod>2026-12-13</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://opencro.com/pricing/sexy-start</loc>
    <lastmod>2026-12-13</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://opencro.com/pricing/messy-middle</loc>
    <lastmod>2026-12-13</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://opencro.com/pricing/funky-finish</loc>
    <lastmod>2026-12-13</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://opencro.com/engineering</loc>
    <lastmod>2026-11-26</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://opencro.com/post-market</loc>
    <lastmod>2026-11-26</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://opencro.com/stress-test</loc>
    <lastmod>2024-06-22</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://opencro.com/fda-cyber</loc>
    <lastmod>2026-11-26</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://opencro.com/patient-safety</loc>
    <lastmod>2024-06-22</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://opencro.com/foundation</loc>
    <lastmod>2024-06-22</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://opencro.com/privacy</loc>
    <lastmod>2026-10-28</lastmod>
    <changefreq>yearly</changefreq>
    <priority>0.3</priority>
  </url>
  <url>
    <loc>https://opencro.com/tos</loc>
    <lastmod>2026-10-28</lastmod>
    <changefreq>yearly</changefreq>
    <priority>0.3</priority>
  </url>
</urlset>`);
});

// 404 handler
app.use((req, res) => {
  res.status(404).render('404', { title: 'Page Not Found' });
});

const PORT = process.env.PORT || 3100;
app.listen(PORT, () => {
  console.log(`OpenCRO server running on http://localhost:${PORT}`);
});
