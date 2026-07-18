# DealZone Stage 1 Progress

## Completed in this update

- Replaced simulated sign-up and sign-in timers with Supabase Auth calls.
- Removed automatic demo access when Supabase environment variables are configured.
- Restored existing Supabase sessions when the app loads.
- Added live authentication-state listening and real Supabase sign-out.
- Connected verification-email resend to Supabase.
- Added user-facing authentication errors and loading completion.
- Added a safe `.env.example` without secrets.
- Preserved the visual prototype as an explicit fallback when Supabase is not configured.
- Prevented previously saved demo sessions from bypassing Supabase authentication.

## Next Stage 1 work

1. Apply and correct the Supabase schema and RLS policies.
2. Replace hardcoded businesses, coupons, zones, and reviews with live queries.
3. Persist favorites and redemptions per authenticated user.
4. Add account recovery and verified redirect URLs.
5. Split the large `App.jsx` into screen and component modules.
6. Add automated authentication and data-access tests.

## Required environment variables

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

The service-role key is only for the local/server-side seed script and must never be exposed to browser code.
