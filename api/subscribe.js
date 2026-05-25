module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { name, email } = req.body;
  const EGOI_API_KEY = process.env.EGOI_API_KEY;

  const response = await fetch('https://api.egoiapp.com/lists/1/contacts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Apikey': EGOI_API_KEY },
    body: JSON.stringify({ base: { email, first_name: name } })
  });

  if (response.ok) return res.status(200).json({ success: true });
  const error = await response.text();
  return res.status(500).json({ error });
}
