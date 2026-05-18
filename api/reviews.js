import { kv } from '@vercel/kv';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  const REVIEWS_KEY = 'projectminds:reviews';

  if (req.method === 'GET') {
    try {
      const reviews = await kv.lrange(REVIEWS_KEY, 0, -1);
      return res.status(200).json(reviews || []);
    } catch (error) {
      console.error('Failed to fetch reviews:', error);
      return res.status(500).json({ error: 'Failed to fetch reviews', details: error.message });
    }
  }

  if (req.method === 'POST') {
    try {
      const { name, rating, reviewText, date } = req.body;
      
      if (!name || !rating || !reviewText) {
        return res.status(400).json({ error: 'Missing required fields' });
      }

      const newReview = {
        id: Date.now().toString(),
        name,
        rating: parseInt(rating),
        reviewText,
        date: date || new Date().toISOString()
      };

      await kv.lpush(REVIEWS_KEY, JSON.stringify(newReview));
      await kv.ltrim(REVIEWS_KEY, 0, 49);

      return res.status(201).json({ success: true, review: newReview });
    } catch (error) {
      console.error('Failed to add review:', error);
      return res.status(500).json({ error: 'Failed to add review', details: error.message });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
