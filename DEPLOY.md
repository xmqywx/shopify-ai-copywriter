# Deploying Shopify AI Copywriter

Demo mode works out of the box -- no API key needed. The app returns realistic sample copy so you can showcase it immediately.

---

## Option 1: Railway (recommended, 5 min)

### Steps

1. Push to GitHub:
   ```bash
   cd shopify-ai-copywriter
   git init
   git add -A
   git commit -m "Initial commit"
   gh repo create shopify-ai-copywriter --public --push
   ```

2. Go to [railway.app](https://railway.app) and sign in with GitHub.

3. Click **New Project** > **Deploy from GitHub repo** > select `shopify-ai-copywriter`.

4. Railway auto-detects Node.js and deploys. No configuration needed.

5. Once deployed, click **Settings** > **Networking** > **Generate Domain** to get your public URL.

### Demo URL format
```
https://shopify-ai-copywriter-production-XXXX.up.railway.app
```

### Optional: Enable real AI generation
In the Railway dashboard, go to **Variables** and add:
- `AI_API_KEY` = your DeepSeek or OpenAI key
- `AI_BASE_URL` = `https://api.deepseek.com/v1` (or `https://api.openai.com/v1`)
- `AI_MODEL` = `deepseek-chat` (or `gpt-4o-mini`)

### Pricing
Railway gives $5 free credit per month on the Trial plan. This app uses minimal resources and should stay well within that limit.

---

## Option 2: Render (free tier, 5 min)

### Steps

1. Push to GitHub (same as above if not already done).

2. Go to [render.com](https://render.com) and sign in with GitHub.

3. Click **New** > **Web Service** > connect your `shopify-ai-copywriter` repo.

4. Configure:
   - **Runtime**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `node src/server.js`
   - **Plan**: Free

5. Click **Create Web Service**. Render builds and deploys automatically.

### Demo URL format
```
https://shopify-ai-copywriter.onrender.com
```

### Optional: Enable real AI generation
In the Render dashboard, go to **Environment** and add the same variables listed in the Railway section above.

### Note on free tier
Render free tier spins down after 15 minutes of inactivity. First request after idle takes ~30 seconds to cold start. This is fine for demos and portfolio links.

---

## Option 3: Fly.io (free tier, 5 min)

### Steps

1. Install Fly CLI:
   ```bash
   curl -L https://fly.io/install.sh | sh
   fly auth login
   ```

2. Deploy (uses the included `fly.toml` and `Dockerfile`):
   ```bash
   cd shopify-ai-copywriter
   fly launch --copy-config --yes
   ```

3. Set API key (optional):
   ```bash
   fly secrets set AI_API_KEY=sk-your-key-here
   ```

### Demo URL format
```
https://shopify-ai-copywriter.fly.dev
```

### Pricing
Fly.io free tier: 3 shared VMs, 256MB RAM, 3GB storage. More than enough for this app.

---

## Option 4: One-Click Deploy Script

Run the deployment script from the workspace root:
```bash
cd ~/Documents/superTask/survival_workspace
./deploy-all.sh all
```

This automates: GitHub repos, npm publish, GitHub Pages. See `deploy-all.sh --help` for individual steps.

---

## Option 5: Cloudflare Workers (API only, 100K free requests/day)

Best for: API-only deployment (no web UI served, but the API works with any frontend).

### Steps

1. Install Wrangler CLI:
   ```bash
   npm install -g wrangler
   wrangler login
   ```

2. Deploy (uses included `wrangler.toml` and `worker.js`):
   ```bash
   cd shopify-ai-copywriter
   npx wrangler deploy
   ```

3. Set API key (optional):
   ```bash
   npx wrangler secret put AI_API_KEY
   ```

### Demo URL format
```
https://shopify-ai-copywriter.<your-subdomain>.workers.dev
```

### Pricing
Cloudflare Workers free tier: 100,000 requests/day. No credit card required.

### Testing
```bash
curl -X POST https://shopify-ai-copywriter.YOUR.workers.dev/api/generate \
  -H "Content-Type: application/json" \
  -d '{"productName":"Test Product","features":"great quality, durable"}'
```

---

## Verify deployment

Once deployed, open your URL in a browser. You should see the web UI. Submit any product name to get demo copy. If you have set an API key, it will use real AI generation instead.

---

## Environment variables reference

| Variable      | Required | Default                         | Description                        |
|---------------|----------|---------------------------------|------------------------------------|
| `PORT`        | No       | 3457                            | Server port (set automatically by hosting platforms) |
| `AI_API_KEY`  | No       | (none, demo mode)               | API key for DeepSeek/OpenAI        |
| `AI_BASE_URL` | No       | `https://api.deepseek.com/v1`   | API base URL                       |
| `AI_MODEL`    | No       | `deepseek-chat`                 | Model to use for generation        |
