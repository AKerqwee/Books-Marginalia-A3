import { pool } from '../config/db.js';

export async function findBooks() {
  const { rows } = await pool.query(`SELECT b.id, b.title, b.author, b.year, g.name AS genre
    FROM books b JOIN genres g ON g.id = b.genre_id ORDER BY b.title`);
  return rows;
}

export async function findGenres() {
  const { rows } = await pool.query('SELECT id, name FROM genres ORDER BY name');
  return rows;
}
