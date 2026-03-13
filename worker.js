/**
 * Shopify AI Copywriter — Cloudflare Worker
 *
 * Deploy: npx wrangler deploy worker.js
 * Free tier: 100K requests/day
 *
 * Environment variables (set via wrangler secret):
 *   AI_API_KEY - DeepSeek or OpenAI API key (optional, demo mode without)
 *   AI_BASE_URL - API base URL (default: https://api.deepseek.com/v1)
 *   AI_MODEL - Model name (default: deepseek-chat)
 */

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // CORS headers
    const corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: corsHeaders });
    }

    // Health check
    if (url.pathname === '/api/health') {
      return Response.json(
        { status: 'ok', configured: !!env.AI_API_KEY, runtime: 'cloudflare-workers' },
        { headers: corsHeaders }
      );
    }

    // Generate endpoint
    if (url.pathname === '/api/generate' && request.method === 'POST') {
      try {
        const body = await request.json();
        const { productName, category, features, targetAudience, tone, language } = body;

        if (!productName || !features) {
          return Response.json(
            { error: 'Product name and features are required' },
            { status: 400, headers: corsHeaders }
          );
        }

        // Demo mode
        if (!env.AI_API_KEY) {
          return Response.json(
            { success: true, demo: true, data: generateDemo(productName, category, features, tone) },
            { headers: corsHeaders }
          );
        }

        // Real AI generation
        const baseUrl = env.AI_BASE_URL || 'https://api.deepseek.com/v1';
        const model = env.AI_MODEL || 'deepseek-chat';

        const aiResponse = await fetch(`${baseUrl}/chat/completions`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${env.AI_API_KEY}`,
          },
          body: JSON.stringify({
            model,
            messages: [
              {
                role: 'system',
                content: `You are an expert e-commerce copywriter. Output a valid JSON object with: title, description (HTML), metaTitle, metaDescription, tags (array), bulletPoints (array of 5), socialCaption. Write in ${language || 'English'}. Tone: ${tone || 'professional'}. Focus on benefits and SEO. Output ONLY JSON.`
              },
              {
                role: 'user',
                content: `Product: ${productName}\nCategory: ${category || 'General'}\nFeatures: ${features}\nAudience: ${targetAudience || 'General consumers'}`
              }
            ],
            temperature: 0.7,
            max_tokens: 2000,
          }),
        });

        if (!aiResponse.ok) {
          return Response.json(
            { error: 'AI service temporarily unavailable' },
            { status: 502, headers: corsHeaders }
          );
        }

        const aiData = await aiResponse.json();
        let content = aiData.choices?.[0]?.message?.content || '';
        const jsonMatch = content.match(/```(?:json)?\s*([\s\S]*?)```/);
        if (jsonMatch) content = jsonMatch[1];
        const result = JSON.parse(content.trim());

        return Response.json(
          { success: true, data: result },
          { headers: corsHeaders }
        );
      } catch (err) {
        return Response.json(
          { error: 'Generation failed: ' + err.message },
          { status: 500, headers: corsHeaders }
        );
      }
    }

    return Response.json(
      {
        name: 'Shopify AI Copywriter API',
        version: '1.0.0',
        endpoints: {
          'POST /api/generate': 'Generate product copy',
          'GET /api/health': 'Health check',
        },
        demo: 'Send POST to /api/generate with { productName, features } to try demo mode',
      },
      { headers: corsHeaders }
    );
  },
};

function generateDemo(name, category, features, tone) {
  const cat = category || 'Product';
  const feats = features || '';
  const words = feats.split(/[\s,;.]+/).filter(w => w.length > 3);
  const kw1 = words[0] || 'premium';
  const kw2 = words[1] || 'quality';

  const tones = {
    'luxury and premium': { adj: 'Exquisite', cta: 'Experience luxury' },
    'casual and fun': { adj: 'Awesome', cta: 'Grab yours now' },
    'minimalist and clean': { adj: 'Essential', cta: 'Simplify your life' },
    'urgent and persuasive': { adj: 'Game-Changing', cta: 'Order before it sells out' },
    'technical and detailed': { adj: 'Precision-Engineered', cta: 'See full specs' },
  };
  const t = tones[tone] || { adj: 'Remarkable', cta: 'Shop now' };

  return {
    title: `${name} — ${t.adj} ${cat} | ${kw1.charAt(0).toUpperCase() + kw1.slice(1)}`,
    description: `<h3>Discover the ${name}</h3><p>The ${name} redefines what a ${cat.toLowerCase()} can be — combining ${kw1} with ${kw2}.</p><h3>Why Customers Love It</h3><ul><li><strong>${kw1.charAt(0).toUpperCase() + kw1.slice(1)} construction</strong></li><li><strong>Thoughtful design details</strong></li><li><strong>Versatile ${cat.toLowerCase()}</strong></li></ul><p><strong>${t.cta} — free shipping today.</strong></p>`,
    metaTitle: `${name} | Best ${cat} — ${t.cta}`,
    metaDescription: `Discover the ${name}. ${feats.slice(0, 80)}. Free shipping + 30-day returns.`,
    tags: [name.split(' ')[0].toLowerCase(), cat.toLowerCase(), kw1.toLowerCase(), `best-${cat.toLowerCase()}`, 'free-shipping'],
    bulletPoints: [
      `${kw1.charAt(0).toUpperCase() + kw1.slice(1)} ${kw2} that outperforms products 3x the price`,
      `Designed for ${cat.toLowerCase()} enthusiasts who demand the best`,
      'Free express shipping — arrives in 2-5 business days',
      '30-day money-back guarantee with hassle-free returns',
      'Eco-conscious packaging — we plant a tree with every order',
    ],
    socialCaption: `Meet the ${name} — the ${cat.toLowerCase()} that's about to change your game.\n\n${t.cta}! Link in bio.\n\n#${name.split(' ')[0].toLowerCase()} #${cat.toLowerCase()} #shopify #trending`,
  };
}
