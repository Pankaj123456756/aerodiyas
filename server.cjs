require('dotenv').config();

const express = require('express');
const rateLimit = require('express-rate-limit').rateLimit;
const helmet = require('helmet');
const nodemailer = require('nodemailer');
const path = require('node:path');
const { z } = require('zod');

const app = express();
const port = Number(process.env.PORT || 3001);
const smtpPort = Number(process.env.SMTP_PORT || 465);
const smtpUser = process.env.SMTP_USER;
const smtpPass = process.env.SMTP_PASS;
const smtpHost = process.env.SMTP_HOST;
const smtpFrom = process.env.SMTP_FROM || smtpUser;
const smtpSecure = process.env.SMTP_SECURE
  ? process.env.SMTP_SECURE.toLowerCase() === 'true'
  : smtpPort === 465;

const products = {
  runway: 'Runway Edge Lighting',
  taxiway: 'Taxiway Edge Lighting',
  unidirectional: 'Runway Unidirectional Lighting'
};

const optionalText = (maxLength) => z.string().trim().max(maxLength).optional().default('');
const enquirySchema = z.object({
  name: z.string().trim().min(2).max(100),
  company: optionalText(120),
  email: z.string().trim().max(254).email(),
  phone: optionalText(32),
  product: z.enum(['runway', 'taxiway', 'unidirectional']),
  model: optionalText(100),
  message: z.string().trim().min(10).max(3000),
  website: z.string().max(0).optional().default('')
}).strict();

const transporter = smtpHost && smtpUser && smtpPass
  ? nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: { user: smtpUser, pass: smtpPass }
    })
  : null;

app.disable('x-powered-by');
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      baseUri: ["'self'"],
      connectSrc: ["'self'"],
      fontSrc: ["'self'", 'https://fonts.gstatic.com', 'data:'],
      formAction: ["'self'"],
      frameAncestors: ["'self'"],
      imgSrc: ["'self'", 'data:', 'https://images.unsplash.com'],
      objectSrc: ["'none'"],
      scriptSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com']
    }
  }
}));
app.use(express.json({ limit: '12kb', strict: true }));

const enquiryRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many enquiries. Please try again later.' }
});

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.post('/api/product-enquiries', enquiryRateLimit, async (req, res) => {
  if (!req.is('application/json')) {
    return res.status(415).json({ error: 'Send the enquiry as JSON.' });
  }

  const parsed = enquirySchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Please check the required enquiry fields and try again.' });
  }
  if (parsed.data.website) {
    return res.status(400).json({ error: 'Unable to submit this enquiry.' });
  }
  if (!transporter || !smtpFrom) {
    return res.status(503).json({ error: 'Enquiry email is not configured yet. Please contact AeroDiyas by email or phone.' });
  }

  const enquiry = parsed.data;
  const emailText = [
    'New product enquiry from the AeroDiyas website',
    '',
    `Product: ${products[enquiry.product]}`,
    `Model: ${enquiry.model || 'Not provided'}`,
    `Name: ${enquiry.name}`,
    `Company: ${enquiry.company || 'Not provided'}`,
    `Email: ${enquiry.email}`,
    `Phone: ${enquiry.phone || 'Not provided'}`,
    '',
    'Enquiry:',
    enquiry.message
  ].join('\n');

  try {
    await transporter.sendMail({
      from: smtpFrom,
      to: 'aerodiyas@gmail.com',
      replyTo: enquiry.email,
      subject: `Product enquiry: ${products[enquiry.product]}`,
      text: emailText
    });
  } catch (error) {
    const errorCode = error && typeof error === 'object' && 'code' in error ? error.code : 'unknown';
    console.error('Product enquiry email delivery failed:', errorCode);
    return res.status(502).json({ error: 'We could not deliver your enquiry. Please try again or contact AeroDiyas directly.' });
  }

  return res.status(201).json({ message: 'Your product enquiry has been sent to AeroDiyas.' });
});

app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'API endpoint not found.' });
});

app.use(express.static(path.join(__dirname, 'dist')));

app.use((error, _req, res, _next) => {
  if (error && error.type === 'entity.too.large') {
    return res.status(413).json({ error: 'The request is too large.' });
  }
  if (error && error.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON request.' });
  }
  console.error('Request processing failed:', error instanceof Error ? error.message : 'unknown error');
  return res.status(500).json({ error: 'The request could not be processed.' });
});

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PORT must be a valid TCP port.');
}

app.listen(port, () => {
  console.log(`AeroDiyas web server listening on port ${port}.`);
});
