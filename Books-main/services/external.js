import 'dotenv/config';
import { failure } from '../middleware/errors.js';

const base = process.env.OPEN_LIBRARY_URL || 'https://openlibrary.org';

export async function searchBooks(query) {
  if (typeof query !== 'string' || !query.trim()) throw failure(400, 'Query is required');
  const params = new URLSearchParams({ q: query.trim(), limit: '5', fields: 'title,author_name,first_publish_year' });
  let data;
  try {
    const res = await fetch(`${base}/search.json?${params}`, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error(`Open Library status ${res.status}`);
    data = await res.json();
    if (!Array.isArray(data.docs)) throw new Error('Unexpected response');
  } catch (err) {
    console.error('External API error:', err.message);
    throw Object.assign(failure(502, 'Open Library is unavailable'), { expose: true });
  }
  if (!data.docs.length) throw failure(404, 'No books found');
  return data.docs.map((d) => ({
    title: d.title,
    author: d.author_name?.[0] ?? 'Unknown',
    year: d.first_publish_year ?? null,
  }));
}
