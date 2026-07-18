# DealZone Backend Quick Start

Get from zero to backend integration in 10 minutes.

## 1. Create Supabase Project (2 min)

```bash
# Visit https://supabase.com
# Click "New Project"
# Enter: dealzone-prod
# Copy Project URL and anon key
```

## 2. Configure Environment (1 min)

```bash
cp .env.example .env.local

# Edit .env.local with values from Supabase Dashboard → Settings → API
VITE_SUPABASE_URL=https://abcdefg.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## 3. Create Database Schema (2 min)

**In Supabase Dashboard → SQL Editor:**

1. Click "New Query"
2. Open `src/services/supabase.sql`
3. Copy ALL contents
4. Paste into Supabase SQL Editor
5. Click "Run"
6. Wait for ✓ success

## 4. Seed Demo Data (2 min)

**Option A - Via script (requires service role key):**
```bash
# Get SUPABASE_SERVICE_ROLE_KEY from Supabase Dashboard → Settings → API
export SUPABASE_SERVICE_ROLE_KEY=your-key-here

npm run seed:dev
```

**Option B - Via Supabase Dashboard (easier):**

1. Copy data from `scripts/seed-db.ts`
2. Go to Supabase → Table Editor → businesses
3. Click "Insert" and paste business rows
4. Repeat for coupons and zones

## 5. Install Dependencies (1 min)

```bash
npm install @supabase/supabase-js
npm install -D tsx
```

## 6. Update App (2 min)

Replace mock data in App.jsx with hooks:

```jsx
// Old
const COUPONS = [...]

// New
import { useLiveCoupons } from './hooks';

function HomeScreen() {
  const { coupons } = useLiveCoupons(COUPONS);
  // coupons now comes from Supabase (or falls back to COUPONS)
}
```

## 7. Test (2 min)

```bash
npm run dev
```

Open http://localhost:5173:
- [ ] Home screen loads
- [ ] Coupons display
- [ ] Search works
- [ ] Saving coupons works
- [ ] No console errors

## Done! 🎉

Your app now syncs with Supabase while falling back to mock data if backend isn't configured.

## Next Steps

- [ ] Implement auth flow (sign up/sign in)
- [ ] Create merchant staff login
- [ ] Add redemption validation
- [ ] Implement review submission
- [ ] Add notifications

## Files Reference

| File | Purpose |
|------|---------|
| `.env.local` | Supabase credentials (never commit) |
| `src/services/supabase.sql` | Database schema |
| `src/services/api.ts` | Supabase client & API functions |
| `src/hooks/useSupabase.ts` | React hooks for data fetching |
| `scripts/seed-db.ts` | Populate database with demo data |
| `BACKEND_SETUP.md` | Detailed setup guide |
| `BACKEND_INTEGRATION.md` | Integration guide for App.jsx |

## Troubleshooting

**"Invalid project url"**
- Check VITE_SUPABASE_URL in .env.local (no trailing slash)
- Restart dev server

**"Seed script fails"**
- Verify SUPABASE_SERVICE_ROLE_KEY is set
- Ensure database schema exists (run SQL first)

**"Hooks return undefined"**
- Check .env.local is present
- Verify network tab shows requests to supabase.co
- Check RLS policies (should allow SELECT)

**"Still seeing mock data"**
- This is normal! Hooks fall back to mock data if Supabase fails
- Check browser console for warnings
- Verify .env.local is loaded (restart dev server)

---

⏱️ Total time: ~10 minutes (first time)
📚 Full guide: See BACKEND_SETUP.md and BACKEND_INTEGRATION.md
