# Blind Vaults - Backend & Deployment Guide

## 🎉 Backend Setup Complete!

Your Blind Vaults project now has a full backend with Vercel serverless functions, PostgreSQL database integration, and JWT authentication. Here's how to deploy it.

---

## **Phase 1: Set Up PostgreSQL Database**

### Option A: Neon (Recommended - Free Tier)

1. Go to [https://neon.tech](https://neon.tech)
2. Sign up with your GitHub account or email
3. Create a new project
4. Copy the **Connection String (Pooled)** - it looks like:
   ```
   postgresql://username:password@ep-xxx.us-east-2.aws.neon.tech/blind_vaults?sslmode=require
   ```

### Option B: Vercel Postgres

1. Go to [https://vercel.com/dashboard](https://vercel.com/dashboard)
2. Click on "Postgres" under "Storage"
3. Create a new database and copy the **Postgres Connection String**

### Option C: Local PostgreSQL (for dev testing)

```bash
# Install PostgreSQL locally, then create:
createdb blind_vaults
psql -U postgres -d blind_vaults
```

---

## **Phase 2: Configure Environment Variables**

### Local Development Setup

1. Update `.env.local` in the project root:
   ```env
   DATABASE_URL="postgresql://user:password@host/blind_vaults?sslmode=require"
   DIRECT_URL="postgresql://user:password@host/blind_vaults?sslmode=require"
   JWT_SECRET="your-64-character-random-hex-string-here"
   VITE_API_URL=""
   ```

   **To generate JWT_SECRET:**
   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

2. **Run database migrations** (creates tables):
   ```bash
   npm run db:push
   ```

3. **Seed sample data**:
   ```bash
   npm run db:seed
   ```

4. **Test locally**:
   ```bash
   npm run dev
   ```
   Visit `http://localhost:5173`

---

## **Phase 3: Deploy to Vercel**

### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

### Step 2: Connect to Vercel

```bash
vercel login
```

This will open your browser to authenticate.

### Step 3: Deploy Project

```bash
vercel
```

During deployment, Vercel will ask:

- **Project name?** → `blind-vaults`
- **Which scope?** → Select your account
- **Detected settings?** → Press Enter (auto-detected from vercel.json)

### Step 4: Set Environment Variables on Vercel

After deployment completes, go to your Vercel dashboard and add these environment variables:

1. Go to your project → **Settings** → **Environment Variables**
2. Add these variables:

   ```
   DATABASE_URL=postgresql://...your-neon-or-vercel-postgres-url...
   DIRECT_URL=postgresql://...same-as-above...
   JWT_SECRET=your-64-char-hex-string
   ```

3. **Redeploy** to apply environment variables:
   ```bash
   vercel deploy --prod
   ```

### Step 5: Push Database Schema to Production

```bash
npx prisma db push --skip-generate
```

This creates the database schema on Neon/Vercel Postgres.

### Step 6: Seed Production Database

```bash
DATABASE_URL="your-prod-db-url" npm run db:seed
```

---

## **API Endpoints Overview**

All endpoints are deployed as serverless functions at: `https://your-vercel-url.vercel.app/api/*`

### Public Endpoints (No Auth Required)
- `GET /api/tokens` - Get all tokens
- `GET /api/pools` - Get all pools with details
- `GET /api/stats` - Get protocol statistics
- `GET /api/pools/[id]` - Get specific pool details

### Authentication Endpoints
- `POST /api/auth/nonce` - Get nonce for signing
  ```json
  { "walletAddress": "0x..." }
  ```
- `POST /api/auth/verify` - Verify signature & get JWT token
  ```json
  { "walletAddress": "0x...", "signature": "0x...", "nonce": "..." }
  ```

### Protected Endpoints (Require JWT Token)
- `GET /api/swaps?walletAddress=0x...` - Get user's swap history
- `POST /api/swaps` - Create new swap
  ```json
  {
    "fromTokenId": "...",
    "toTokenId": "...",
    "fromAmount": 1.5,
    "toAmount": 5250
  }
  ```
- `GET /api/positions` - Get user's LP positions (requires auth header)

---

## **Frontend Integration**

The frontend is already wired to use the API! Here's how it works:

### Authentication Flow
1. User clicks "Connect Wallet"
2. Frontend calls `POST /api/auth/nonce` → gets nonce
3. User signs nonce with wallet
4. Frontend calls `POST /api/auth/verify` → gets JWT token
5. Token stored in localStorage as `auth_token`

### Using the API in Components
```typescript
import { useApi } from "@/hooks/useApi";
import { useAuth } from "@/hooks/useAuth";
import { fetchStats, fetchUserPositions } from "@/lib/api";

export function MyComponent() {
  const { walletAddress } = useAuth();
  const { data: stats } = useApi(() => fetchStats());
  const { data: positions } = useApi(
    () => fetchUserPositions(),
    [],
    { skip: !walletAddress }
  );

  return <div>// Display live data</div>;
}
```

---

## **Development Workflow**

### Local Testing with API
```bash
npm run dev
```

Then in browser:
- Open DevTools → Network tab to see API calls
- Open DevTools → Application tab to view JWT token in localStorage

### Database Management
```bash
# View data in Prisma Studio
npm run db:studio

# Create new migration
npm run db:migrate

# Reset database (WARNING: Deletes all data)
npx prisma migrate reset
```

---

## **Production Deployment Checklist**

Before going live:

- [ ] Database created (Neon or Vercel Postgres)
- [ ] Environment variables set on Vercel
- [ ] Database migrations applied (`npm run db:push`)
- [ ] Sample data seeded (optional)
- [ ] JWT_SECRET generated and set (not "dev-secret-key")
- [ ] Frontend can connect to `/api` endpoints
- [ ] Wallet auth flow tested end-to-end
- [ ] Error handling tested (network failures, invalid signatures)

---

## **Troubleshooting**

### "Cannot find module '@prisma/client'"
```bash
npm install
npx prisma generate
```

### "DATABASE_URL is not set"
- Check Vercel dashboard → Settings → Environment Variables
- Make sure you redeployed after adding env vars

### "CORS errors" when frontend calls API
- Already handled! All API routes have CORS headers
- Check browser console for specific error

### "401 Unauthorized" on protected routes
- Token may have expired (7 days)
- Clear localStorage and re-authenticate
- Check token is being sent in `Authorization: Bearer` header

### Database connection timeout
- Check DATABASE_URL is correct
- Verify firewall/network allows connection
- Try DIRECT_URL instead in some cases (for migrations)

---

## **Next Steps**

1. **Connect Git** (recommended for production):
   ```bash
   git remote add origin https://github.com/your-username/blind-vaults.git
   git branch -M main
   git push -u origin main
   ```

2. **Enable Vercel Git Integration**:
   - Go to Vercel dashboard
   - Click project settings
   - Connect GitHub repo
   - Enable auto-deployments on push

3. **Monitor Logs**:
   - Vercel dashboard → Deployments → Select deployment → Logs tab
   - Watch for any function errors

4. **Scale Features**:
   - Add real wallet signature verification with ethers.js
   - Implement actual swap execution on blockchain
   - Add WebSocket for real-time price updates

---

## **API Response Format**

All successful API responses follow this format:
```json
{
  "success": true,
  "data": {
    // Response data here
  }
}
```

Error responses:
```json
{
  "success": false,
  "error": "Human-readable error message"
}
```

---

## **Support & Documentation**

- **Prisma Docs**: https://www.prisma.io/docs/
- **Vercel Functions**: https://vercel.com/docs/functions/introduction
- **Neon Docs**: https://neon.tech/docs/introduction
- **Next.js/React**: https://react.dev

---

## ** Key Files Reference**

```
blind-vaults/
├── api/                          # Serverless API functions
│ ├── auth/
│ │ ├── nonce.ts                 # Get nonce for signing
│ │ └── verify.ts                # Verify signature & auth
│ ├── pools.ts                   # Pool endpoints
│ ├── tokens.ts                  # Token endpoints
│ ├── stats.ts                   # Protocol stats
│ ├── swaps.ts                   # Swap history & creation
│ ├── positions.ts               # LP positions
│ ├── _lib/
│ │ ├── prisma.ts               # Prisma client singleton
│ │ ├── auth.ts                 # JWT & signature utils
│ │ └── middleware.ts           # CORS & auth middleware
│ └── pools/
│   └── [id].ts                 # Dynamic pool details route
├── prisma/
│ ├── schema.prisma             # Database schema
│ ├── seed.ts                   # Seeding script
│ └── prisma.config.ts          # Prisma v7 config
├── src/
│ ├── lib/api.ts                # Frontend API client
│ ├── context/AuthContext.tsx   # Authentication context
│ ├── hooks/
│ │ ├── useAuth.ts             # Auth hook
│ │ └── useApi.ts              # Data fetching hook
│ └── components/PoolStats.tsx  # Uses live API data
├── vercel.json                 # Vercel routing config
├── .env.local                  # Local env vars (dev)
├── .env.example                # Template for env vars
└── package.json                # Scripts & dependencies
```

---

**Happy shipping! 🚀**
