import express from 'express';
import * as catalog from '../repositories/catalog.js';
import { searchBooks } from '../services/external.js';

const router = express.Router();
router.get('/books', async (req, res) => res.json(await catalog.findBooks()));
router.get('/genres', async (req, res) => res.json(await catalog.findGenres()));
router.get('/external', async (req, res) => res.json(await searchBooks(req.query.query)));
export default router;
