# Shopify AI Copywriter - RapidAPI Listing

---

## 1. API Documentation

### Base URL
```
https://shopify-ai-copywriter.p.rapidapi.com
```

### Authentication
All requests require RapidAPI headers:
```
X-RapidAPI-Key: YOUR_RAPIDAPI_KEY
X-RapidAPI-Host: shopify-ai-copywriter.p.rapidapi.com
```

---

### POST /api/generate

Generate a complete, SEO-optimized product listing from basic product information.

**Request Body** (`application/json`):

| Field           | Type   | Required | Description                                      |
|-----------------|--------|----------|--------------------------------------------------|
| productName     | string | Yes      | Name of the product                              |
| features        | string | Yes      | Key product features (comma-separated or prose)  |
| category        | string | No       | Product category (e.g., Drinkware, Electronics)  |
| targetAudience  | string | No       | Who the product is for                           |
| tone            | string | No       | Writing tone: professional, casual, luxury, playful, technical, minimal. Default: "professional yet friendly" |
| language        | string | No       | Output language. Default: "English"              |

**Response** (`200 OK`):

```json
{
  "success": true,
  "data": {
    "title": "Bamboo Water Bottle - Eco-Friendly 500ml Insulated | Free Shipping",
    "description": "<h3>Stay Hydrated, Stay Sustainable</h3><p>Meet your new favorite water bottle...</p>",
    "metaTitle": "Bamboo Water Bottle | Eco-Friendly Insulated 500ml",
    "metaDescription": "Stay hydrated sustainably with our bamboo water bottle. BPA-free, vacuum insulated. Free shipping.",
    "tags": ["bamboo", "water-bottle", "eco-friendly", "insulated", "bpa-free"],
    "bulletPoints": [
      "Keeps drinks cold 24 hours, hot 12 hours",
      "100% BPA-free Tritan construction",
      "Natural bamboo exterior - sustainable & stylish",
      "Leak-proof lid for on-the-go confidence",
      "Free shipping with 30-day money-back guarantee"
    ],
    "socialCaption": "Sip sustainably with our Bamboo Water Bottle! #ecofriendly #sustainable #shopnow"
  }
}
```

**Error Responses**:

| Status | Body                                                        |
|--------|-------------------------------------------------------------|
| 400    | `{"error": "Product name and features are required"}`       |
| 429    | `{"error": "Rate limit exceeded. Try again in a minute."}`  |
| 502    | `{"error": "AI service temporarily unavailable"}`           |

**Rate Limits**:
- Free tier: 10 requests/minute
- Pro tier: 100 requests/minute

---

### POST /api/generate/bulk

Generate copy for multiple products in one request (Pro and Mega plans only).

**Request Body**:

```json
{
  "products": [
    { "productName": "Product A", "features": "feature 1, feature 2", "category": "Electronics" },
    { "productName": "Product B", "features": "feature 3, feature 4", "category": "Apparel" }
  ]
}
```

Maximum 10 products per batch.

---

### GET /api/health

Returns API health status. No authentication required.

**Response**:
```json
{
  "status": "ok",
  "configured": true
}
```

---

## 2. RapidAPI Listing Copy

### Name
Shopify AI Copywriter

### Category
eCommerce

### Short Description (58 chars)
AI product listing generator for Shopify - SEO optimized

### Long Description

**Shopify AI Copywriter** is a powerful API that transforms basic product information into complete, conversion-optimized Shopify listings in seconds. Simply provide a product name and features, and receive a full suite of eCommerce copy ready to paste into your store.

**What You Get Per Request:**
- **SEO Product Title** - Keyword-rich, under 70 characters, optimized for search rankings
- **HTML Product Description** - Compelling, benefit-focused copy with proper formatting (headings, bullet lists, paragraphs) ready for Shopify's rich text editor
- **Meta Title & Description** - Properly sized SEO metadata for Google search results
- **Product Tags** - 5 relevant tags for store organization and discoverability
- **Benefit Bullet Points** - 5 scannable key selling points
- **Social Media Caption** - Ready-to-post Instagram/Facebook caption with hashtags

**Why Use This API?**
- **Save Hours**: Generate in 3 seconds what takes a copywriter 30-60 minutes
- **Boost SEO**: Every piece of copy is optimized for search engine visibility
- **Increase Conversions**: Benefit-driven copy that turns browsers into buyers
- **Scale Easily**: Process single products or bulk batches of up to 10 at once
- **Multi-Language**: Generate copy in English, Spanish, French, German, Chinese, Japanese, and 20+ more languages
- **Flexible Tone**: Choose from professional, casual, luxury, playful, technical, or minimal writing styles

**Use Cases:**
- Shopify store owners launching new products
- Dropshipping businesses needing quick product descriptions
- eCommerce agencies managing multiple client stores
- Print-on-demand sellers creating hundreds of listings
- Amazon/eBay sellers expanding to Shopify
- Marketing teams A/B testing different product copy

**Powered by Advanced AI**: Uses state-of-the-art language models to generate copy that sounds human-written, follows eCommerce best practices, and incorporates proven conversion techniques like power words, urgency triggers, and benefit-first formatting.

**Easy Integration**: Simple REST API with JSON request/response. Works with any programming language, no-code tools (Zapier, Make, n8n), or directly from your Shopify app.

Start generating professional product listings today with our generous free tier - no credit card required.

---

### Pricing Tiers

| Plan     | Price       | Requests       | Rate Limit       | Features                              |
|----------|-------------|----------------|------------------|---------------------------------------|
| **Free** | $0/mo       | 10/day         | 10/min           | Single product generation, all tones & languages |
| **Basic**| $9.99/mo    | 500/mo         | 30/min           | Single + bulk generation, priority support |
| **Pro**  | $29.99/mo   | 5,000/mo       | 100/min          | Bulk (10/batch), all features, priority queue |
| **Mega** | $99.99/mo   | Unlimited      | 200/min          | Unlimited generation, dedicated support, SLA |

---

### Example Request

**cURL:**
```bash
curl -X POST "https://shopify-ai-copywriter.p.rapidapi.com/api/generate" \
  -H "Content-Type: application/json" \
  -H "X-RapidAPI-Key: YOUR_API_KEY" \
  -H "X-RapidAPI-Host: shopify-ai-copywriter.p.rapidapi.com" \
  -d '{
    "productName": "Wireless Noise-Canceling Headphones",
    "category": "Electronics",
    "features": "40hr battery, ANC, Bluetooth 5.3, foldable, memory foam ear cushions, built-in mic",
    "targetAudience": "Remote workers and commuters",
    "tone": "professional",
    "language": "English"
  }'
```

**JavaScript (fetch):**
```javascript
const response = await fetch('https://shopify-ai-copywriter.p.rapidapi.com/api/generate', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'X-RapidAPI-Key': 'YOUR_API_KEY',
    'X-RapidAPI-Host': 'shopify-ai-copywriter.p.rapidapi.com'
  },
  body: JSON.stringify({
    productName: 'Wireless Noise-Canceling Headphones',
    category: 'Electronics',
    features: '40hr battery, ANC, Bluetooth 5.3, foldable, memory foam ear cushions',
    targetAudience: 'Remote workers and commuters',
    tone: 'professional',
    language: 'English'
  })
});

const data = await response.json();
console.log(data.data.title);       // SEO title
console.log(data.data.description); // HTML description
console.log(data.data.tags);        // Product tags
```

**Python:**
```python
import requests

url = "https://shopify-ai-copywriter.p.rapidapi.com/api/generate"
headers = {
    "Content-Type": "application/json",
    "X-RapidAPI-Key": "YOUR_API_KEY",
    "X-RapidAPI-Host": "shopify-ai-copywriter.p.rapidapi.com"
}
payload = {
    "productName": "Wireless Noise-Canceling Headphones",
    "category": "Electronics",
    "features": "40hr battery, ANC, Bluetooth 5.3, foldable, memory foam ear cushions",
    "targetAudience": "Remote workers and commuters",
    "tone": "professional",
    "language": "English"
}

response = requests.post(url, json=payload, headers=headers)
data = response.json()
print(data["data"]["title"])
```

**Example Response:**
```json
{
  "success": true,
  "data": {
    "title": "Wireless Noise-Canceling Headphones - 40hr ANC Bluetooth 5.3",
    "description": "<h3>Focus Without Distractions</h3><p>Experience crystal-clear audio with our Wireless Noise-Canceling Headphones. Featuring advanced Active Noise Cancellation and Bluetooth 5.3, these headphones deliver premium sound whether you're on a call, commuting, or deep in work.</p><h3>Built for All-Day Comfort</h3><ul><li>Memory foam ear cushions that feel like clouds</li><li>Foldable design for easy portability</li><li>40-hour battery life - charge once, listen all week</li></ul><p>Upgrade your audio experience today. <strong>Free shipping & 30-day returns.</strong></p>",
    "metaTitle": "Wireless ANC Headphones | 40hr Battery, Bluetooth 5.3",
    "metaDescription": "Premium wireless noise-canceling headphones with 40hr battery and Bluetooth 5.3. Memory foam comfort, foldable design. Free shipping.",
    "tags": ["headphones", "noise-canceling", "wireless", "bluetooth", "anc"],
    "bulletPoints": [
      "40-hour battery life - work a full week on one charge",
      "Advanced Active Noise Cancellation blocks distractions",
      "Bluetooth 5.3 for seamless, stable connectivity",
      "Memory foam ear cushions for all-day comfort",
      "Foldable design fits in any bag or backpack"
    ],
    "socialCaption": "Your new WFH essential is here! 40hrs of noise-free bliss with our ANC headphones. Link in bio! #headphones #wfh #noisecanceling #techdeals #newdrop"
  }
}
```

---

## 3. Deployment Instructions for RapidAPI

### Step 1: Deploy to Railway (Recommended Free Tier)

1. Push the project to a GitHub repository:
   ```bash
   cd shopify-ai-copywriter
   git init
   git add -A
   git commit -m "Initial commit"
   gh repo create shopify-ai-copywriter --private --push
   ```

2. Go to [railway.app](https://railway.app) and sign in with GitHub.

3. Click **"New Project"** > **"Deploy from GitHub Repo"** > select `shopify-ai-copywriter`.

4. Railway auto-detects Node.js. Set environment variables in the Railway dashboard:
   ```
   AI_API_KEY=sk-your-api-key
   AI_BASE_URL=https://api.deepseek.com/v1
   AI_MODEL=deepseek-chat
   PORT=3457
   ```

5. Railway assigns a public URL like `https://shopify-ai-copywriter-production.up.railway.app`.

6. Verify deployment:
   ```bash
   curl https://YOUR-RAILWAY-URL.up.railway.app/api/health
   # Should return: {"status":"ok","configured":true}
   ```

### Alternative: Deploy to Render (Free Tier)

1. Go to [render.com](https://render.com) and connect your GitHub repo.
2. Create a **Web Service** with:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Environment**: Node
3. Add the same environment variables as above.
4. Render provides a URL like `https://shopify-ai-copywriter.onrender.com`.

> **Note**: Render free tier spins down after 15 minutes of inactivity. Railway's free tier ($5 credit/month) stays warm. For production, Railway is recommended.

---

### Step 2: Connect to RapidAPI Hub

1. Go to [rapidapi.com/provider](https://rapidapi.com/provider) and sign in (or create a provider account).

2. Click **"Add New API"** > **"REST API"**.

3. Fill in the listing details from Section 2 above (name, category, descriptions).

4. Under **"Base URL"**, enter your Railway/Render deployment URL:
   ```
   https://shopify-ai-copywriter-production.up.railway.app
   ```

5. **Add Endpoints** using the OpenAPI spec:
   - Go to the API definition tab and import `openapi.yaml` (included in this repo), or manually add:
     - `POST /api/generate`
     - `POST /api/generate/bulk`
     - `GET /api/health`

6. Configure **Pricing Plans** as defined in Section 2 (Free, Basic, Pro, Mega).

---

### Step 3: Set Up API Key Forwarding

RapidAPI handles authentication for you, but you need to verify incoming requests are from RapidAPI.

Add this middleware to `src/server.js` (before the route handlers):

```javascript
// RapidAPI proxy authentication
function rapidApiAuth(req, res, next) {
  const rapidApiProxy = req.headers['x-rapidapi-proxy-secret'];
  const expectedSecret = process.env.RAPIDAPI_PROXY_SECRET;

  // Allow direct access in development
  if (!expectedSecret) return next();

  if (rapidApiProxy !== expectedSecret) {
    return res.status(403).json({ error: 'Unauthorized - use RapidAPI to access this API' });
  }
  next();
}

app.use('/api/generate', rapidApiAuth);
```

Then set the `RAPIDAPI_PROXY_SECRET` environment variable in Railway:

1. In your RapidAPI provider dashboard, go to **Settings** > **Proxy Secret**.
2. Copy the secret value.
3. In Railway, add the environment variable:
   ```
   RAPIDAPI_PROXY_SECRET=your-rapidapi-proxy-secret
   ```

This ensures only requests routed through RapidAPI can hit your API, preventing unauthorized direct access.

---

### Step 4: Testing Checklist

- [ ] `/api/health` returns `{"status":"ok","configured":true}`
- [ ] `POST /api/generate` with valid body returns generated copy
- [ ] `POST /api/generate` without `productName` returns 400
- [ ] Rate limiting works (11th request within 1 minute returns 429)
- [ ] RapidAPI test console shows correct responses
- [ ] Pricing plans are configured and visible on listing page
- [ ] API description and examples render correctly on RapidAPI

---

### Cost Estimation

| Component        | Free Tier Cost    | Notes                          |
|------------------|-------------------|--------------------------------|
| Railway hosting  | $0-5/mo           | $5 free credit, ~$2 for light use |
| DeepSeek API     | ~$0.001/request   | ~$5 for 5000 requests          |
| RapidAPI         | Free to list      | RapidAPI takes 20% of revenue  |
| **Total**        | **~$5-10/mo**     | Covered by Basic plan revenue  |

**Break-even**: 1 Basic subscriber ($9.99/mo) covers hosting + AI costs.
**Profit at scale**: 100 Pro subscribers = ~$2,400/mo after RapidAPI's cut.
