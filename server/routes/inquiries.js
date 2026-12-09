import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const router = express.Router();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const inquiriesPath = path.join(__dirname, '..', 'data', 'inquiries.json');

function ensureFile() {
  if (!fs.existsSync(inquiriesPath)) {
    fs.writeFileSync(inquiriesPath, '[]', 'utf-8');
  }
}

router.get('/', (_req, res) => {
  try {
    ensureFile();
    const items = JSON.parse(fs.readFileSync(inquiriesPath, 'utf-8'));
    res.json({ count: items.length, inquiries: items });
  } catch {
    res.status(500).json({ error: 'Failed to read inquiries' });
  }
});

router.post('/', (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      message,
      privacyAccepted,
      title,
      utm_source,
      utm_medium,
      utm_campaign,
      utm_content,
      utm_url,
      page_url,
    } = req.body || {};

    if (!name || !String(name).trim()) {
      return res.status(400).json({ ok: false, error: 'Name is required' });
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email))) {
      return res.status(400).json({ ok: false, error: 'Valid email is required' });
    }
    if (!phone || !String(phone).trim()) {
      return res.status(400).json({ ok: false, error: 'Phone is required' });
    }

    ensureFile();
    const items = JSON.parse(fs.readFileSync(inquiriesPath, 'utf-8'));
    const entry = {
      id: Date.now().toString(36),
      name: String(name).trim(),
      email: String(email).trim(),
      phone: String(phone).trim(),
      message: message ? String(message).trim() : '',
      privacyAccepted: Boolean(privacyAccepted),
      title: title || 'Inquiry from The Legacey',
      utm: { utm_source, utm_medium, utm_campaign, utm_content, utm_url, page_url },
      createdAt: new Date().toISOString(),
    };
    items.push(entry);
    fs.writeFileSync(inquiriesPath, JSON.stringify(items, null, 2), 'utf-8');

    res.status(201).json({ ok: true, inquiry: entry });
  } catch (err) {
    res.status(500).json({ ok: false, error: 'Failed to save inquiry' });
  }
});

export default router;
