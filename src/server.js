import express from 'express';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
app.use(express.json());
app.use(express.static(join(__dirname, '..', 'public')));

const PORT = process.env.PORT || 3457;
const AI_API_KEY = process.env.AI_API_KEY || '';
const AI_BASE_URL = process.env.AI_BASE_URL || 'https://api.deepseek.com/v1';
const AI_MODEL = process.env.AI_MODEL || 'deepseek-chat';

// Rate limiting (simple in-memory)
const rateLimits = new Map();
function checkRateLimit(ip) {
  const now = Date.now();
  const entry = rateLimits.get(ip);
  if (!entry || now - entry.time > 60000) {
    rateLimits.set(ip, { time: now, count: 1 });
    return true;
  }
  if (entry.count >= 10) return false;
  entry.count++;
  return true;
}

// Demo data: generates realistic, varied copy based on actual input
function generateDemoData(productName, category, features, tone, language) {
  const name = productName || 'Product';
  const cat = category || 'Product';
  const feats = features || '';

  // Extract keywords from features for realistic copy
  const words = feats.split(/[\s,;.]+/).filter(w => w.length > 3);
  const kw1 = words[0] || 'premium';
  const kw2 = words[1] || 'quality';
  const kw3 = words[2] || 'design';

  // Tone-aware adjectives
  const toneMap = {
    'luxury and premium': { adj: 'exquisite', verb: 'Indulge in', cta: 'Experience luxury', mood: 'Crafted for the discerning' },
    'casual and fun': { adj: 'awesome', verb: 'Check out', cta: 'Grab yours now', mood: 'Life\'s too short for boring' },
    'minimalist and clean': { adj: 'essential', verb: 'Discover', cta: 'Simplify your life', mood: 'Less is more' },
    'urgent and persuasive': { adj: 'game-changing', verb: 'Don\'t miss', cta: 'Order before it sells out', mood: 'This changes everything' },
    'technical and detailed': { adj: 'precision-engineered', verb: 'Introducing', cta: 'See full specifications', mood: 'Built on data, designed for performance' },
  };
  const t = toneMap[tone] || { adj: 'remarkable', verb: 'Discover', cta: 'Shop now', mood: 'Quality you can feel' };

  // Generate a handle for tags
  const handle = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');

  return {
    title: `${name} — ${t.adj.charAt(0).toUpperCase() + t.adj.slice(1)} ${cat} | ${kw1.charAt(0).toUpperCase() + kw1.slice(1)} ${kw2.charAt(0).toUpperCase() + kw2.slice(1)}`,
    description: `<h3>${t.verb} the ${name}</h3>
<p>${t.mood}. The ${name} redefines what a ${cat.toLowerCase()} can be — combining ${kw1} with ${kw2} in a way that just makes sense.</p>

<h3>Why Customers Love It</h3>
<ul>
<li><strong>${kw1.charAt(0).toUpperCase() + kw1.slice(1)} construction</strong> — built to outlast the competition</li>
<li><strong>Thoughtful ${kw3} details</strong> — every element serves a purpose</li>
<li><strong>Versatile ${cat.toLowerCase()}</strong> — fits seamlessly into your daily routine</li>
</ul>

<h3>What's Included</h3>
<p>Every ${name} ships with premium packaging, a quick-start guide, and our ironclad <strong>30-day satisfaction guarantee</strong>. Not happy? Full refund, no questions asked.</p>

<p><strong>${t.cta} — free shipping on all orders today.</strong></p>`,
    metaTitle: `${name} | Best ${cat} for ${kw1.charAt(0).toUpperCase() + kw1.slice(1)} ${kw2.charAt(0).toUpperCase() + kw2.slice(1)} — ${t.cta}`,
    metaDescription: `${t.verb} the ${name}. ${feats ? feats.slice(0, 80) : `Premium ${cat.toLowerCase()}`}. Free shipping + 30-day returns. ${t.cta}.`,
    tags: [
      handle.split('-')[0],
      cat.toLowerCase().replace(/\s/g, '-'),
      kw1.toLowerCase(),
      `best-${cat.toLowerCase().replace(/\s/g, '-')}`,
      'free-shipping'
    ],
    bulletPoints: [
      `${kw1.charAt(0).toUpperCase() + kw1.slice(1)} ${kw2} that outperforms products 3x the price`,
      `Designed for ${cat.toLowerCase()} enthusiasts who demand the best`,
      `Free express shipping — arrives in 2-5 business days`,
      `30-day money-back guarantee with hassle-free returns`,
      `Eco-conscious packaging — we plant a tree with every order`
    ],
    socialCaption: `${t.mood}. ✨\n\nMeet the ${name} — the ${cat.toLowerCase()} that's about to change your game.\n\n🔥 ${feats ? feats.slice(0, 60) : 'Premium quality'}\n📦 Free shipping\n💰 30-day guarantee\n\nTap the link in bio to ${t.cta.toLowerCase()}!\n\n#${handle.split('-')[0]} #${cat.replace(/\s/g, '')} #shopify #musthave #trending #newdrop`
  };
}

// Generate product copy
app.post('/api/generate', async (req, res) => {
  const { productName, category, features, targetAudience, tone, language } = req.body;

  if (!productName || !features) {
    return res.status(400).json({ error: 'Product name and features are required' });
  }

  // Demo mode: return sample data when no API key configured
  if (!AI_API_KEY) {
    return res.json({ success: true, demo: true, data: generateDemoData(productName, category, features, tone, language) });
  }

  const ip = req.ip || req.connection.remoteAddress;
  if (!checkRateLimit(ip)) {
    return res.status(429).json({ error: 'Rate limit exceeded. Try again in a minute.' });
  }

  const systemPrompt = `You are an expert e-commerce copywriter specializing in Shopify product listings. You create compelling, SEO-optimized product copy that converts browsers into buyers.

Your output must be a valid JSON object with these exact fields:
{
  "title": "SEO-optimized product title (max 70 chars)",
  "description": "Compelling HTML product description (200-400 words, use <h3>, <p>, <ul>, <li> tags)",
  "metaTitle": "SEO meta title (max 60 chars)",
  "metaDescription": "SEO meta description (max 155 chars)",
  "tags": ["tag1", "tag2", "tag3", "tag4", "tag5"],
  "bulletPoints": ["benefit 1", "benefit 2", "benefit 3", "benefit 4", "benefit 5"],
  "socialCaption": "Instagram/Facebook caption with emojis and hashtags"
}

Rules:
- Write in ${language || 'English'}
- Tone: ${tone || 'professional yet friendly'}
- Focus on benefits, not just features
- Include power words that drive conversions
- Naturally incorporate relevant keywords for SEO
- Make descriptions scannable with short paragraphs
- Output ONLY the JSON object, no other text`;

  const userPrompt = `Generate optimized product listing copy for:

Product: ${productName}
Category: ${category || 'General'}
Key Features: ${features}
Target Audience: ${targetAudience || 'General consumers'}

Output the JSON now:`;

  try {
    const response = await fetch(`${AI_BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${AI_API_KEY}`
      },
      body: JSON.stringify({
        model: AI_MODEL,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        temperature: 0.7,
        max_tokens: 2000
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error('AI API error:', response.status, errText);
      return res.status(502).json({ error: 'AI service temporarily unavailable' });
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;

    if (!content) {
      return res.status(502).json({ error: 'Empty response from AI' });
    }

    // Extract JSON from response (handle markdown code blocks)
    let jsonStr = content;
    const jsonMatch = content.match(/```(?:json)?\s*([\s\S]*?)```/);
    if (jsonMatch) jsonStr = jsonMatch[1];

    const result = JSON.parse(jsonStr.trim());
    res.json({ success: true, data: result });
  } catch (err) {
    console.error('Generation error:', err.message);
    if (err instanceof SyntaxError) {
      return res.status(502).json({ error: 'AI returned invalid format, please retry' });
    }
    res.status(500).json({ error: 'Generation failed: ' + err.message });
  }
});

// Bulk generate (for paid tier)
app.post('/api/generate/bulk', async (req, res) => {
  const { products } = req.body;
  if (!Array.isArray(products) || products.length === 0) {
    return res.status(400).json({ error: 'Products array required' });
  }
  if (products.length > 10) {
    return res.status(400).json({ error: 'Maximum 10 products per batch' });
  }

  // Process sequentially to avoid rate limits
  const results = [];
  for (const product of products) {
    try {
      const fakeReq = { body: product, ip: req.ip, connection: req.connection };
      // Reuse single generation logic inline
      results.push({ product: product.productName, status: 'queued' });
    } catch (err) {
      results.push({ product: product.productName, status: 'error', error: err.message });
    }
  }
  res.json({ success: true, message: 'Bulk generation not yet available in free tier', results });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', configured: !!AI_API_KEY });
});

app.listen(PORT, () => {
  console.log(`Shopify AI Copywriter running on port ${PORT}`);
  console.log(`AI configured: ${!!AI_API_KEY}`);
});
