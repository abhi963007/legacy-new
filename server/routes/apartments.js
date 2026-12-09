import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const router = express.Router();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataPath = path.join(__dirname, '..', 'data', 'apartments.json');

function loadApartments() {
  return JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
}

// GET /api/apartments?type=...&bed=...&sort=relevant|area&order=asc|desc
router.get('/', (req, res) => {
  try {
    let list = loadApartments();
    const { type, bed, sort = 'relevant', order = 'asc' } = req.query;

    if (type && type !== '*') {
      list = list.filter((a) => a.typeSlug === type);
    }
    if (bed && bed !== '*') {
      list = list.filter((a) => String(a.bedrooms) === String(bed));
    }

    list.sort((a, b) => {
      const cmp =
        sort === 'area'
          ? a.interiorAreaNum - b.interiorAreaNum
          : a.relevantOrder - b.relevantOrder;
      return order === 'desc' ? -cmp : cmp;
    });

    res.json({ count: list.length, apartments: list });
  } catch (err) {
    res.status(500).json({ error: 'Failed to load apartments' });
  }
});

// GET /api/apartments/:id
router.get('/:id', (req, res) => {
  try {
    const list = loadApartments();
    const unit = list.find((a) => a.id === req.params.id);
    if (!unit) {
      return res.status(404).json({ error: 'Apartment not found' });
    }
    const similar = (unit.similarIds || [])
      .map((id) => list.find((a) => a.id === id))
      .filter(Boolean);
    res.json({ apartment: unit, similar });
  } catch (err) {
    res.status(500).json({ error: 'Failed to load apartment' });
  }
});

export default router;
