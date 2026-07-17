# DealZone — Stage 1: Prototype Architecture (Revised)
> Internal planning document. Revised per Stage 1 review. No code yet.
> Revision date: July 2026
---
## 1. Product Summary
**DealZone** is a local coupon and rewards platform connecting customers to verified nearby deals. Businesses set goals; DealZone suggests, schedules, and tracks promotions. Customers discover deals, redeem via QR, earn punch-card rewards, and leave verified reviews.
**Tagline:** Official local deals, rewards, and trusted experiences—all in one place.
---
## 2. Prototype Hypotheses
The prototype is designed to test exactly two things. Every screen and flow must serve at least one of them.
**Customer Hypothesis**
> Customers will choose a nearby business because DealZone presents a trustworthy and immediately redeemable local offer.
Test signals: Does the user understand the offer immediately? Do trust indicators (Verified badge, expiry, remaining quantity) reduce hesitation? Is the path from discovery to QR redemption under 4 taps?
**Business Hypothesis**
> Owners will approve suggested campaigns when DealZone minimizes setup, clearly shows financial limits, and keeps the merchant in control.
Test signals: Does the owner feel informed, not overwhelmed? Are limits (max discount, max redemptions, max exposure) visible before approval? Is the approval action one tap?
---
## 3. Assumptions & Constraints
| # | Assumption |
|---|---|
| 1 | All data is local mock data — no backend, no real APIs |
| 2 | Location is simulated; user picks a Deal Zone or ZIP manually |
| 3 | QR codes are SVG-based visual simulations; no server validation |
| 4 | Campaign suggestions are pre-scripted objects labeled "Smart Recommendation" or "Suggested Campaign" — never "AI" |
| 5 | Savings totals are computed from mock redemption history in localStorage |
| 6 | Staff scan mode uses a simulated backup-code entry, not a real camera |
| 7 | Authentication is mocked — three personas: Customer, Business Owner, Staff |
| 8 | Tuesday Deal Drop is date-aware but does not require it to be Tuesday to demo |
| 9 | Push notifications are simulated in-app banners only |
| 10 | All metrics (Deal Pulse, views, saves) are labeled "Prototype Data" |
| 11 | No alcohol-related businesses in sample data; no age-restriction UI required |
| 12 | Admin moderation screen is deferred; included only if all primary flows are complete |
| 13 | Single Claude artifact delivery — all components in one file, clearly separated by section comments |
| 14 | No npm packages beyond what the artifact sandbox provides; QR is pure SVG |
---
## 4. Persona Modes
The prototype supports three switchable personas via a top-level context:
```
CustomerMode     → Full customer experience
BusinessMode     → Business dashboard, builder, automation
StaffMode        → Staff scan interface only (PIN-gated)
```
A simple role-switcher lives in the Profile screen (customer) and Settings (business). No real auth.
---
## 5. Revised Screen Map
### Consolidation Principles
Secondary content (saved coupons, history, settings, reward detail) moves into **tabs, drawers, or modal sheets** within their parent screen. Only screens that require full-page navigation to complete a hypothesis-relevant flow get their own entry.
### 5A. Customer Screens (10)
```
C-01  Home                   — Location/search · Best nearby offers · Tuesday Deal Drop
                               · Reward almost complete · Savings summary
                               [Tabs: Feed | Saved | History — within same screen]
C-02  Deal Zone Explorer     — Zone picker · Deal Pulse (with score breakdown) · offer list
                               [Drawer: Zone detail with active offers, businesses, categories]
C-03  Coupon Detail          — Full offer · trust signals · terms · verified reviews
                               [Bottom sheet: Community reviews (2–3 inline, expand to sheet)]
C-04  QR Redemption          — SVG QR · backup code · countdown timer
                               [States: Ready → Active → Expired / Already Redeemed / Success]
C-05  Redemption Success     — Amount saved · savings total updated · review prompt
C-06  Rewards Wallet         — All punch cards · progress bars · earned rewards
                               [Drawer: Punch card detail — history, redeem, double-punch days]
C-07  Submit Review          — Star rating · structured fields · quick tags · photo (simulated)
                               [Inline disclosure: reward is for verified feedback, not positive rating]
C-08  Review Reward          — Reward confirmed · merchant-selected type displayed · added to wallet
C-09  Community              — Verified reviews feed · collections row · recent redemptions
                               [Tab: Reviews | Collections — within same screen]
C-10  Profile & Settings     — Avatar · stats · saved coupons expiring · redemption history
                               [Tabs: Overview | History | Settings — within same screen]
                               [Settings drawer: location mode · notifications · persona switcher]
```
### 5B. Business Screens (8)
```
B-01  Onboarding Wizard      — Goal selection · category · slow periods · discount limits
                               · automation mode preference (3–4 steps, single screen flow)
B-02  Suggested Campaigns    — 3 Smart Recommendations, each showing:
                               goal · offer · limit · max exposure · reason
                               [Actions: Approve · Edit · Skip · Save for Later]
B-03  Business Dashboard     — Today's active offer · redemptions · reward scans
                               · pending approval · suggested next action
                               [Tab: This Week — weekly summary with Apply Recommendation]
B-04  Coupon Builder         — Goal → template → discount → schedule → limits → preview
                               [Right panel / bottom sheet: live CouponCard preview]
                               [Actions: Save Draft · Approve & Schedule · Duplicate]
B-05  Coupon Management      — Active · Scheduled · Paused · Archived tabs
                               [Quick actions per card: Pause · Repeat · Edit · Archive]
B-06  Rewards Program        — Template picker · rule config · double-punch days
                               [Bottom sheet: customer-facing PunchCard preview]
                               [Activate button publishes to customer wallet]
B-07  Staff Scan Mode        — PIN gate · backup code entry · "Simulate Scan" button
                               · result display (valid / expired / already redeemed)
                               · punch earned confirmation
B-08  Reviews & Feedback     — Public verified reviews · private feedback queue
                               [Actions: Reply · Private Recovery Offer · Mark Resolved]
                               [Tab: Public | Private — within same screen]
```
### 5C. Admin Screen (deferred)
```
A-01  Admin Moderation       — Deferred. Included only after all primary flows are verified complete.
```
**Total: 18 primary screens (10 customer + 8 business)**
Tabs, drawers, and modal sheets handle the remaining secondary content without inflating screen count.
---
## 6. Navigation Structure
### Customer — Bottom Nav (5 tabs)
```
[ Home ]  [ Zones ]  [ Rewards ]  [ Community ]  [ Profile ]
  C-01      C-02       C-06          C-09          C-10
```
### Business — Bottom Nav (4 tabs)
```
[ Dashboard ]  [ Offers ]  [ Rewards ]  [ Feedback ]
    B-03          B-05        B-06          B-08
```
Onboarding (B-01, B-02) runs once before the dashboard appears. Coupon Builder (B-04) launches from Dashboard or Offers. Settings live inside Dashboard tab (week summary drawer includes automation mode link).
### Staff — No nav
Staff mode (B-07) is a focused full-screen interface with PIN entry gate. Accessible via Profile → Switch to Staff View.
---
## 7. Primary User Flows
### Flow 1: Discover and Redeem
```
C-01 Home (coupon card visible in Best Nearby Offers)
  → C-03 Coupon Detail (tap card — full offer, trust signals, reviews)
  → C-04 QR Redemption (tap Redeem → Confirm warning → QR active, countdown)
  → [Simulate Merchant Scan modal — see note below]
  → C-05 Redemption Success (amount saved, savings total updated, review prompt)
≤ 4 taps: Home card → Detail → Redeem → Confirm → QR (confirm is the 4th tap; scan is simulated)
```
*Zone Explorer (C-02) is an optional discovery path — browsing by neighborhood — but is never required to reach a coupon or complete a redemption.*
*Tests customer hypothesis: trust → redeemability → outcome.*
### Simulate Merchant Scan — Inline Modal (no persona switch required)
On the QR screen (C-04), a clearly labeled prototype control appears below the QR:
```
┌─────────────────────────────────────────┐
│  [Prototype Control]                    │
│  Simulate Merchant Scan                 │
│  Tap to demo staff validation without   │
│  switching to Business mode.            │
└─────────────────────────────────────────┘
```
Tapping opens a bottom modal showing:
- Staff validation result (Valid ✓ / business name / offer title)
- Simulated staff view: backup code matched, redemption recorded
- Auto-dismisses after 2 seconds → lands on C-05 Redemption Success
The full PIN-gated Staff Scan Mode (B-07) remains available from Profile → Switch to Staff View for merchant-side testing. It is not required during the customer demo flow.
```
C-06 Rewards Wallet (select Barrel & Bean punch card)
  → [Drawer: card detail — 7 of 10, next reward visible]
  → [Tap "Earn a Punch" → Simulate Staff Scan]
  → B-07 Staff Scan Mode (punch added)
  → C-06 Rewards Wallet (progress updated to 8 of 10)
  → [At 10 of 10 → Redeem Reward unlocks]
```
### Flow 3: Verified Review + Follow-Up Reward
```
C-05 Redemption Success
  → [Leave a Review prompt]
  → C-07 Submit Review (structured form, quick tags)
  → C-08 Review Reward (merchant-selected reward type displayed)
  → C-06 Rewards Wallet (new reward visible, correctly typed)
  → C-09 Community (review appears with Verified Visit badge)
```
### Flow 4: Automated Business Campaign
```
B-01 Onboarding Wizard (goal: increase Tuesday afternoon traffic)
  → B-02 Suggested Campaigns (3 Smart Recommendations, limits visible)
  → [Approve Tuesday 2–5 PM offer]
  → B-05 Coupon Management (offer scheduled, visible in feed)
  → [Customer redeems via Flow 1]
  → B-03 Dashboard → This Week tab (redemption count updated)
  → [Apply Recommendation → B-04 Coupon Builder pre-filled]
```
*Tests business hypothesis: minimal setup → visible limits → merchant approval.*
### Flow 5: Business Rewards Setup
```
B-06 Rewards Program (choose "Visit-based" template)
  → [Configure: 10 visits → free drink, double punches Wednesday]
  → [Merchant selects feedback reward: bonus punch on next visit]
  → [Bottom sheet: customer PunchCard preview]
  → [Activate]
  → Program is now discoverable on the business page
Customer side after activation:
  → C-03 Coupon Detail / Business page → "Join Rewards" button visible
  → Customer taps Join Rewards → CustomerPunchCard created at 0 progress
  → C-06 Rewards Wallet (Barrel & Bean card appears at 0/10)
  → [Simulate Earn Punch → progress to 1/10]
Prototype demo shortcut (clearly labeled):
  → "Add Demo Card" button on C-06 Rewards Wallet — labeled [Simulated]
  → Inserts a CustomerPunchCard at mid-progress (7/10) for demo purposes
```
*Activating a program does not automatically insert cards into any customer wallet. Card is created only on explicit Join or first qualifying scan.*
---
## 8. Component Library
### Atoms
```
Badge             — Verified / New / Live / Ends Today / Only N Left / Reward Member
Button            — Primary / Secondary / Ghost / Destructive / Icon-only
Tag               — Category pill (Food, Beauty, Retail, etc.)
Avatar            — Business logo or user photo
ProgressBar       — Punch card fill, savings bar
CountdownTimer    — Redemption QR timer, Tuesday countdown
StatusDot         — Open (green) / Closed (red) / Closing Soon (amber)
StarRating        — Display + interactive input
QRCode            — Visually generated (no real validation)
BackupCode        — 6-character alphanumeric display
SimLabel          — "[Simulated]" disclosure chip
DealPulseScore    — 1–100 bar labeled as prototype metric
SavingsChip       — "$X saved" pill
```
### Molecules
```
CouponCard        — Business logo + title + discount + distance + expiry + badges
BusinessCard      — Logo + name + category + distance + offer count
PunchCard         — Progress dots/bar + next reward + business logo
ReviewCard        — Avatar + stars + verified badge + text + tags + reply
CollectionCard    — Curated list preview
SuggestionCard    — Goal + offer + limit + reason + action buttons
DealDropBanner    — Tuesday featured section with countdown
SummaryBar        — 4-stat strip (deals nearby, rewards, savings, expiring)
StaffScanPanel    — Code input + result display
FeedbackForm      — Stars + fields + tags + photo + structured questions
WeeklyReportCard  — Stats + best offer + recommended action
AutopilotControl  — Toggle + limit sliders + day/hour selectors
```
### Organisms
```
HomeScreen        — Greeting + SummaryBar + DealDropBanner + card sections
DiscoveryFeed     — Filter bar + CouponCard list + load more
DealZonePage      — Header + DealPulse breakdown + categories + BusinessCard grid + offers
CouponDetail      — Hero + full terms + ReviewCard list + action buttons
RewardsWallet     — PunchCard grid + EarnedReward cards section
SavingsSection    — [Embedded in C-10 Profile, not a standalone screen] savings by week/month/year + history
CommunityFeed     — ReviewCard list + CollectionCard row + photo strip
BusinessDashboard — Action items + today stats + campaign status + suggested next step
CouponBuilder     — Multi-step wizard + live CouponCard preview
RewardBuilder     — Template picker + rule config + PunchCard preview
StaffInterface    — PIN gate + StaffScanPanel
AdminPanel        — [Deferred — not built in first prototype pass]
```
### Layout
```
MobileShell       — Max-width 430px, bottom nav, top header
BottomNav         — Customer or Business variant
TopHeader         — Back button / title / action icon
PageContainer     — Scroll area with safe-area padding
ModalSheet        — Bottom drawer for confirm/detail overlays
ToastStack        — Success / error / info banners
```
---
## 9. Mock Data Model
### Business
```typescript
type Business = {
  id: string
  name: string
  logo: string              // emoji or color-coded initial placeholder
  category: BusinessCategory
  dealZoneId: string
  address: string
  distanceMiles: number     // stored as number e.g. 0.3 — formatted as "0.3 mi" in UI
  hours: DayHours[]         // isOpen derived from hours + simulated current time, not stored
  isVerified: boolean
  rating: number
  reviewCount: number
  description: string
}
// Derived in UI:
// const isOpen = deriveIsOpen(business.hours, simulatedNow)
// const distanceLabel = `${business.distanceMiles} mi`
```
### Coupon
```typescript
type Coupon = {
  id: string
  businessId: string
  title: string
  offerType: OfferType   // percent | dollar | bogo | freeItem | fixedPrice | slowHour | firstVisit | returnVisit
  discountValue: string  // "20%" or "$5 off"
  description: string
  category: CouponCategory
  startDate: string
  expiryDate: string
  validDays: DayOfWeek[]
  validHours: { start: string; end: string } | null
  remainingQty: number | null
  totalQty: number | null
  perCustomerLimit: number
  minimumPurchase: number | null
  isStackable: boolean
  terms: string
  isTuesdayDeal: boolean
  isLive: boolean          // true = flash/live offer with limited window
  status: 'active' | 'paused' | 'expired' | 'scheduled'
  // NOT stored: isSaved (derived from AppState.savedCoupons)
  // NOT stored: badges (derived in UI from dates, qty, status, isTuesdayDeal, isLive)
}
// Derived in UI:
// const isSaved = state.savedCoupons.includes(coupon.id)
// const badges = deriveBadges(coupon, simulatedNow)
//   → 'New This Tuesday' if isTuesdayDeal && within this week
//   → 'Live' if isLive && within validHours
//   → 'Ends Today' if expiryDate === today
//   → 'Only N Left' if remainingQty !== null && remainingQty <= 5
//   → 'Verified' always if business.isVerified
```
### Redemption
```typescript
type Redemption = {
  id: string
  couponId: string
  businessId: string
  customerId: string
  redeemedAt: string
  status: 'valid' | 'expired' | 'already_redeemed' | 'outside_hours' | 'limit_reached'
  amountSaved: number
  backupCode: string
  reviewSubmitted: boolean
}
```
### RewardProgram ← NEW: merchant configuration (separate from customer progress)
```typescript
type RewardProgram = {
  id: string
  businessId: string
  programType: 'visit' | 'spend' | 'purchase'
  threshold: number              // visits / dollars / purchases needed
  rewardDescription: string      // "Free 12oz drink of your choice"
  doublePunchDays: DayOfWeek[]
  feedbackRewardType:            // merchant-selected; given regardless of rating
    | 'bonus_punch'              // +1 punch on next visit
    | 'return_coupon'            // e.g. "$2 off next visit"
    | 'free_add_on'              // e.g. "Free cookie with next purchase"
    | 'double_progress'          // next earn event counts double
  feedbackRewardDescription: string
  isActive: boolean
  expiryDays: number | null      // days a customer's progress expires if inactive
}
```
### EarnedReward ← NEW: feedback and promotion rewards (separate from punch progress)
```typescript
type EarnedReward = {
  id: string
  customerId: string
  businessId: string
  source: 'feedback' | 'loyalty' | 'promotion'
  rewardType:
    | 'bonus_punch'      // +1 punch credited to the relevant CustomerPunchCard
    | 'return_coupon'    // a new single-use coupon added to saved coupons
    | 'free_add_on'      // a free item on next visit; shown as a redeemable card
    | 'double_progress'  // next earn event on the punch card counts double
  description: string    // e.g. "Free cookie with your next purchase at Heights Biscuit Co."
  issuedAt: string
  expiresAt: string | null
  status: 'available' | 'redeemed' | 'expired'
}
```
*Feedback rewards resolve to one of the four types above, determined by the merchant's `RewardProgram.feedbackRewardType`. The reward is issued on review submission regardless of rating.*
```typescript
type CustomerPunchCard = {
  id: string
  programId: string              // references RewardProgram
  businessId: string
  currentProgress: number
  isCompleted: boolean
  earnHistory: EarnEvent[]       // { date, type: 'visit'|'double'|'feedback', note }
  rewardRedeemedAt: string | null
}
```
### Review
```typescript
type Review = {
  id: string
  businessId: string
  couponId: string
  redemptionId: string
  authorName: string
  authorAvatar: string
  rating: number
  text: string
  tags: ReviewTag[]
  couponAccepted: boolean
  termsWereClear: boolean
  savingsMatched: boolean
  redemptionWasEasy: boolean
  wouldReturn: boolean
  isVerified: boolean
  photoUrl: string | null
  businessReply: string | null
  submittedAt: string
  helpfulVotes: number
}
```
### DealZone
```typescript
type DealZone = {
  id: string
  name: string
  description: string
  city: string
  // Deal Pulse components — shown transparently in UI, labeled Prototype Data
  activeOfferCount: number       // contributes to pulse
  tuesdayDeals: number           // freshness signal
  liveOfferCount: number         // urgency signal
  avgDiscountValue: number       // value signal (percent)
  newestOfferHoursAgo: number    // freshness signal
  businessCount: number
  featuredCategories: CouponCategory[]
  dealPulseScore: number         // 1–100, derived from above, labeled Prototype Data
  heroEmoji: string
}
```
### CampaignSuggestion (Smart Recommendation — not labeled "AI")
```typescript
type CampaignSuggestion = {
  id: string
  goal: string
  offerDescription: string
  suggestedDiscount: string
  recommendedLimit: number           // e.g. 30 (redemptions)
  maxExposureAmount: number          // e.g. 300 (dollars) — recalculates when limit is edited
  maxExposureDisplay: string         // e.g. "Up to $300 max discount exposure" — derived from above
  reason: string                     // plain-language explanation shown to merchant
  scheduledDay?: string
  scheduledHours?: { start: string; end: string }
  status: 'pending' | 'approved' | 'skipped' | 'saved'
}
// Derived in UI:
// maxExposureDisplay = `Up to $${(avgPurchase * discountPct * recommendedLimit).toFixed(0)} max exposure`
// Recalculates live when merchant edits recommendedLimit in the approval form
```
### AppState (top-level)
```typescript
type AppState = {
  persona: 'customer' | 'business' | 'staff'
  onboardingComplete: boolean
  selectedDealZone: DealZone | null
  locationMode: 'zone' | 'zip' | 'city' | 'skipped'
  savedCoupons: string[]             // coupon IDs — source of truth for isSaved
  redemptions: Redemption[]
  customerPunchCards: CustomerPunchCard[]
  earnedRewards: EarnedReward[]      // feedback + promotion rewards (not always punches)
  joinedPrograms: string[]           // programIds the customer has explicitly joined
  totalSavings: number
  weekSavings: number
  monthSavings: number
  pendingReviewCouponId: string | null
  notifications: AppNotification[]
  businessAutomationMode: 'manual' | 'assisted' | 'autopilot'
  maxDiscountPct: number
  maxRedemptionsPerCampaign: number
  staffPIN: string                   // '1836' for prototype
}
```
---
## 10. Sample Data Roster
### 12 Businesses (fictional, Houston/Tomball/Woodlands/UTSA area)
| # | Name | Category | Deal Zone |
|---|------|----------|-----------|
| 1 | Barrel & Bean Coffee | Coffee | Vintage Park |
| 2 | Tomball Tacos | Mexican | Downtown Tomball |
| 3 | The Pressed Petal | Florist | Vintage Park |
| 4 | Pinewood Juice & Smoothie | Healthy/Drinks | The Woodlands |
| 5 | Studio 1836 Salon | Beauty | Vintage Park |
| 6 | Lone Star Slice | Pizza | UTSA Area |
| 7 | Heights Biscuit Co. | Bakery | Houston Heights |
| 8 | Paw & Groom | Pet | The Woodlands |
| 9 | Verde Kitchen | Healthy | UTSA Area |
| 10 | Tomball Threads | Boutique | Downtown Tomball |
| 11 | Lakeside Sushi | Japanese | The Woodlands |
| 12 | Campus Copies | Print/Ship | UTSA Area |
*Note: Growler's Craft Beer replaced by Pinewood Juice & Smoothie — no age-restriction handling required.*
### 5 Deal Zones
| Name | City | Pulse | Active Offers | Live Offers | Tue Deals | Avg Discount | Newest Offer |
|------|------|-------|--------------|-------------|-----------|--------------|-------------|
| Vintage Park | Houston | 87 | 9 | 2 | 3 | 22% | 4 hrs ago |
| Downtown Tomball | Tomball | 72 | 6 | 1 | 2 | 18% | 9 hrs ago |
| The Woodlands | The Woodlands | 91 | 8 | 3 | 3 | 25% | 1 hr ago |
| UTSA Area | San Antonio | 65 | 7 | 0 | 2 | 15% | 18 hrs ago |
| Houston Heights | Houston | 78 | 4 | 1 | 1 | 20% | 6 hrs ago |
**Deal Pulse UI disclosure (shown inline on C-02):**
> "Deal Pulse score reflects active offer count, freshness, live offers, and average discount value in this zone. Labeled Prototype Data."
Score breakdown shown as four mini-bars in the UI:
- Active offers (out of 10 max) → weight 30%
- Freshness (newest offer recency) → weight 30%
- Live / urgent offers → weight 20%
- Average discount value → weight 20%
### 24 Coupons (sample types)
- 6 Tuesday Deal Drop coupons (one per top zone + 1 nationwide)
- 4 Live / Flash offers (with countdown)
- 3 First-visit offers
- 3 Slow-hour offers
- 4 Standard discount coupons
- 2 BOGO offers
- 2 Reward-member-only offers
### 8 Reward Programs (RewardProgram config) + matching CustomerPunchCard progress
| Business | Type | Threshold | Reward | Feedback Reward |
|----------|------|-----------|--------|-----------------|
| Barrel & Bean | Visit | 10 drinks | Free 12oz drink | Bonus punch |
| Lone Star Slice | Visit | 5 visits | Free personal pizza | Return coupon: $2 off |
| Paw & Groom | Visit | 6 appointments | Free bath & brush | Free add-on: bandana |
| Studio 1836 | Spend | $250 | Free blowout | Double progress next visit |
| Verde Kitchen | Visit | 8 visits | Free entrée | Bonus punch |
| Lakeside Sushi | Visit | 5 visits | Free appetizer | Return coupon: $3 off |
| Heights Biscuit Co. | Purchase | 10 purchases | Free biscuit box | Bonus punch |
| Tomball Threads | Spend | $200 | $25 store credit | Double progress next visit |
*Each business configured its own feedback reward type. Reward is given regardless of review rating — disclosed in the review UI.*
### 20 Reviews
- Minimum 1–2 per business
- Mix of 3★, 4★, 5★ (no fake-perfect set)
- All tagged Verified Visit
- 4 with business replies
- 3 with photos (placeholder images)
- 2 that mention coupon acceptance issues (for realism)
### Community Collections (5)
- Best Tomball Lunch Deals
- Affordable Date Night
- Student Savings Near UTSA
- Family Weekend Offers
- Best Beauty Deals in Vintage Park
---
## 11. State Management Approach
**Single React Context + useReducer** at the app root.
```
AppContext
  ├── AppState (above)
  ├── dispatch(action)
  └── localStorage sync for: savedCoupons, redemptions, customerPunchCards,
                             earnedRewards, joinedPrograms, savings totals
```
No external state library needed at prototype scale.
**Mock data** lives in `/src/data/` (or inline constants in the single artifact):
```
businesses.ts
coupons.ts
dealZones.ts
rewardPrograms.ts       ← merchant config (RewardProgram)
customerPunchCards.ts   ← per-customer progress (CustomerPunchCard)
reviews.ts
collections.ts
suggestions.ts          ← CampaignSuggestion[] labeled "Smart Recommendations"
```
**Computed selectors** (plain functions, not memoized):
- `getNearbyDeals(zoneId)`
- `getTuesdayDeals()`
- `getExpiringToday(savedIds)`
- `getSavingsByPeriod(redemptions)`
- `getPendingReviews(redemptions)`
---
## 12. Simulated Feature List
These features are implemented as front-end simulations. Each is labeled in the UI.
| Feature | Simulation Method |
|---|---|
| Geolocation | User picks Deal Zone manually or enters ZIP |
| QR Code | Pure SVG grid generated from redemption ID string — no npm package |
| QR Validation | Button labeled "Simulate Staff Scan" or backup code entry advances state |
| Redemption timer | `setInterval` countdown from 3:00 |
| Campaign suggestions | Pre-scripted `CampaignSuggestion[]` labeled "Smart Recommendation" or "Suggested Campaign" — word "AI" not used in UI |
| Savings totals | Summed from mock `Redemption[]` in localStorage |
| Push notifications | In-app banner from `AppState.notifications[]` |
| Deal Pulse score | Static value in `DealZone` mock data |
| Business analytics | Hardcoded weekly summary object per business |
| Review reward | On review submit: creates an `EarnedReward` entry matching the merchant's `feedbackRewardType` (bonus_punch / return_coupon / free_add_on / double_progress). If bonus_punch, also increments the relevant `CustomerPunchCard.currentProgress`. |
| Merchant scan (redemption demo) | "Simulate Merchant Scan" modal on QR screen — no persona switch required. Full PIN-gated Staff Mode available separately. |
| Autopilot publishing | State flag; no scheduled background task |
| Evergreen campaigns | Listed in campaign management; no cron execution |
| Tuesday countdown | Computed from current day; shows "Next Tuesday in N days" |
---
## 13. Design Direction Summary
*(Full design tokens defined in Stage 2; this is the direction commitment.)*
**Palette:** Deep indigo primary (`#1E1B4B`), electric amber accent (`#F59E0B`), clean white surfaces, warm slate backgrounds. Verified badges in emerald. Expired/closed in cool gray.
**Type:** Display: `Sora` (modern, rounded, local feel). Body: `Inter`. Data/labels: `JetBrains Mono` for codes and timers.
**Aesthetic:** Card-based, high-contrast discount labels, big business logos, progress bars that feel tactile. Not a coupon newspaper — more like a local discovery app with urgency baked in.
**Signature element:** The QR redemption screen — full-bleed indigo background, pulsing amber ring around the QR, countdown timer in mono. Feels like a boarding pass, not a printout.
---
## 14. Build Sequence (Stages 2–6)
| Stage | Focus | Key Deliverables |
|-------|-------|-----------------|
| 2 | Design System | Token definitions, type scale, badge/button/card/progress/QR styles |
| 3 | Customer Prototype | C-01 through C-10, all 5 primary flows functional |
| 4 | Business Prototype | B-01 through B-08, coupon builder, automation, staff scan |
| 5 | Community Prototype | Reviews, collections, business responses, review reward flow |
| 6 | QA Pass | Navigation audit, broken states, mobile responsiveness, copy review; admin screen if time permits |
**Delivery format:** Single React artifact (`.jsx`, inline Tailwind, no external dependencies beyond what the Claude sandbox provides). No SVG QR library — pure computed SVG. Runs directly in the Claude artifact viewer with zero setup.
---
## 15. Resolved & Remaining Decisions
| # | Decision | Resolution |
|---|----------|------------|
| 1 | Color palette | Indigo + amber — approved in Stage 1 |
| 2 | Tuesday Deal Drop | Always shown; labeled "Next Tuesday in N days" when not Tuesday |
| 3 | Persona switcher | Profile tab → "Switch to Business View" / "Switch to Staff View" |
| 4 | Staff PIN | Hardcoded `1836` |
| 5 | Review reward type | Merchant-selectable per `RewardProgram.feedbackRewardType`; creates `EarnedReward` — **resolved** |
| 6 | Savings tracked | Per-redemption `amountSaved` summed in state |
| 7 | Admin screen | Deferred — `AdminPanel` labeled as such in component list — **resolved** |
| 8 | Image placeholders | Emoji + color-coded initials; no external image URLs |
| 9 | QR code | Pure computed SVG — no npm package — **resolved** |
| 10 | Delivery format | Single artifact — **resolved** |
| 11 | Screen count | 18 primary screens (10 customer + 8 business); secondary content in tabs/drawers — **resolved** |
| 12 | Deal Pulse | 4 transparent sub-components shown as mini-bars, labeled Prototype Data — **resolved** |
| 13 | Alcohol businesses | Replaced with Pinewood Juice & Smoothie — **resolved** |
| 14 | Redemption tap count | Primary path ≤ 4 taps; Zone Explorer is optional — **resolved** |
| 15 | Persona switch during demo | Removed; "Simulate Merchant Scan" modal stays in customer flow — **resolved** |
| 16 | Reward wallet activation | Customer must tap "Join Rewards" or earn first punch; demo shortcut labeled [Simulated] — **resolved** |
| 17 | Campaign exposure display | Stored as `maxExposureAmount: number`; `maxExposureDisplay` derived and updates on edit — **resolved** |
| 18 | `isSaved` / `isOpen` / badges | All derived in UI, not stored on model — **resolved** |
| 19 | `SavingsWallet` organism | Renamed `SavingsSection`; embedded in Profile (C-10), not a standalone screen — **resolved** |
---
*Stage 1 architecture finalized. All seven final corrections applied. Proceeding to Stage 2: Design System.*
