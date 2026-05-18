const MOCK_REVIEWS = [
  {
    id: 'mock-1',
    name: 'Aarav Sharma',
    rating: 5,
    reviewText: 'Absolutely incredible! They built my MCA final project in 6 days. The presentation PPT and documentation were spotless, got full marks from the external examiner.',
    date: new Date(Date.now() - 86400000 * 2).toISOString()
  },
  {
    id: 'mock-2',
    name: 'Sneha Patel',
    rating: 5,
    reviewText: 'S-Rank quality! The full-stack app was perfectly responsive and fully documented according to IEEE standards. Highly recommended for B.Sc CS final years.',
    date: new Date(Date.now() - 86400000 * 5).toISOString()
  },
  {
    id: 'mock-3',
    name: 'Rohan Verma',
    rating: 5,
    reviewText: 'They delivered a fully deployed Deep Learning model with 97% accuracy and custom dashboard. Explanations were super clear, cleared the viva with ease.',
    date: new Date(Date.now() - 86400000 * 10).toISOString()
  }
];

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

  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_ANON_KEY;
  const hasSupabase = supabaseUrl && supabaseKey;

  if (req.method === 'GET') {
    try {
      if (!hasSupabase) {
        console.warn('Supabase not configured. Serving mock data.');
        return res.status(200).json(MOCK_REVIEWS);
      }

      // Fetch from Supabase via lightweight native REST API (Zero packages needed!)
      const response = await fetch(`${supabaseUrl}/rest/v1/reviews?select=*&order=id.desc`, {
        headers: {
          'apikey': supabaseKey,
          'Authorization': `Bearer ${supabaseKey}`
        }
      });

      if (!response.ok) {
        throw new Error(`Supabase returned status ${response.status}`);
      }

      const reviews = await response.json();
      
      // Map lowercase columns from Postgres back to camelCase for the frontend
      const formattedReviews = (reviews || []).map(r => ({
        id: r.id,
        name: r.name,
        rating: r.rating,
        reviewText: r.reviewtext || r.reviewText || '',
        date: r.date
      }));

      return res.status(200).json(formattedReviews.length ? formattedReviews : MOCK_REVIEWS);
    } catch (error) {
      console.error('Failed to fetch from Supabase. Falling back to mock data:', error);
      return res.status(200).json(MOCK_REVIEWS);
    }
  }

  if (req.method === 'POST') {
    try {
      const { name, rating, reviewText } = req.body;
      
      if (!name || !rating || !reviewText) {
        return res.status(400).json({ error: 'Missing required fields' });
      }

      // PostgREST/Postgres is case-insensitive, so reviewText got created as reviewtext in SQL.
      // We map camelCase to lowercase when sending to Supabase.
      const supabasePayload = {
        name,
        rating: parseInt(rating),
        reviewtext: reviewText,
        date: new Date().toISOString()
      };

      if (!hasSupabase) {
        console.warn('Supabase not configured. Simulating post submission.');
        return res.status(201).json({ success: true, review: { ...supabasePayload, reviewText }, note: 'Simulated' });
      }

      // Insert to Supabase via native REST API
      const response = await fetch(`${supabaseUrl}/rest/v1/reviews`, {
        method: 'POST',
        headers: {
          'apikey': supabaseKey,
          'Authorization': `Bearer ${supabaseKey}`,
          'Content-Type': 'application/json',
          'Prefer': 'return=representation'
        },
        body: JSON.stringify(supabasePayload)
      });

      if (!response.ok) {
        const errText = await response.text();
        throw new Error(`Supabase insert failed: ${errText}`);
      }

      const insertedData = await response.json();
      const insertedRow = insertedData[0] || {};
      
      // Format returned row back to camelCase for frontend
      const formattedRow = {
        id: insertedRow.id,
        name: insertedRow.name,
        rating: insertedRow.rating,
        reviewText: insertedRow.reviewtext || insertedRow.reviewText || reviewText,
        date: insertedRow.date
      };

      return res.status(201).json({ success: true, review: formattedRow });
    } catch (error) {
      console.error('Failed to add review to Supabase:', error);
      return res.status(500).json({ error: 'Failed to add review', details: error.message });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
