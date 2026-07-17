# DealZone — Stage 2: Design System
> The visual contract for Stages 3–6. Every screen, atom, and molecule in the prototype references these tokens by name — never raw hex. Companion deliverable: `design/sample-sheet.html` (rendered specimen of everything below).
> Date: July 2026

---

## 1. Principles

1. **Boarding pass, not printout.** High contrast, confident color blocks, mono type for anything machine-readable (codes, timers, scores). The QR redemption screen is the signature moment; everything else supports it.
2. **Trust is visual.** Verified = emerald, always. Urgency (Live, Ends Today, Only N Left) gets warm colors but never fakes scarcity — badges derive from real mock-data state.
3. **Simulations disclose themselves.** Anything simulated wears the `SimLabel` chip. Prototype metrics wear the "Prototype Data" micro-label. These are design-system components, not afterthoughts.
4. **Tokens only.** Components reference `t.ink`, `t.accent`, `t.verified` — never `#1E1B4B`. One constants object powers the whole artifact.

---

## 2. Color Tokens

### 2.1 Brand core — Indigo ("ink")

The Stage 1 anchor `#1E1B4B` is the 900 step. Indigo is the *identity* color: primary text, primary buttons, the full-bleed QR screen, bottom-nav active state.

| Token | Hex | Use |
|---|---|---|
| `ink950` | `#141130` | QR screen gradient floor, deepest shadow tint |
| `ink900` | `#1E1B4B` | **Brand anchor.** Primary text, primary buttons, QR screen bg, nav active |
| `ink800` | `#2A2566` | Button hover/pressed, QR screen gradient ceiling |
| `ink700` | `#3A3480` | Secondary emphasis text on light surfaces |
| `ink500` | `#5B54A8` | Muted interactive (inactive nav icon), link-ish accents |
| `ink300` | `#A9A5CE` | Disabled text on light, hairlines on indigo |
| `ink100` | `#E5E3F5` | Selected-state fills, tag active bg |
| `ink50`  | `#F2F1FA` | Tinted section bg (e.g. reward-member rows) |

### 2.2 Accent — Electric amber

Action and urgency. CTAs on indigo, the QR pulse ring, Tuesday Deal Drop, savings.

| Token | Hex | Use |
|---|---|---|
| `accent` | `#F59E0B` | **Brand accent.** Pulse ring, primary CTA on dark, discount labels, stars |
| `accentStrong` | `#B45309` | Amber *text* on light surfaces (AA-safe), Ends Today badge text |
| `accentSoft` | `#FEF3C7` | Amber badge/chip backgrounds, Deal Drop banner tint |
| `accentGlow` | `rgba(245,158,11,0.45)` | QR pulse-ring shadow color |

> Contrast rule: `accent` on `ink900` (CTAs, ring) and as large display fills only. Amber **text** on white must use `accentStrong`.

### 2.3 Trust — Emerald

| Token | Hex | Use |
|---|---|---|
| `verified` | `#047857` | Verified badge text/icon, verified review checkmark |
| `verifiedBright` | `#10B981` | Progress-complete fill, success icon on dark |
| `verifiedSoft` | `#D1FAE5` | Verified badge bg, success toast tint |

### 2.4 Surfaces — Warm slate

| Token | Hex | Use |
|---|---|---|
| `paper` | `#F5F4F0` | App background (warm slate) |
| `surface` | `#FFFFFF` | Cards, sheets, nav bars |
| `sunken` | `#EDECE6` | Inset wells: code fields, progress tracks, search bar |
| `line` | `#E3E1D8` | Card borders, dividers |
| `lineStrong` | `#CFCCBF` | Input borders, focused dividers |

### 2.5 Text on light surfaces

| Token | Hex | Use |
|---|---|---|
| `text` | `#1E1B4B` (= ink900) | Headings, primary copy |
| `textSoft` | `#5A577A` | Secondary copy, descriptions |
| `textMuted` | `#8B889F` | Timestamps, meta, placeholder |
| `onDark` | `#FFFFFF` | Text on indigo |
| `onDarkSoft` | `#C7C4E2` | Secondary text on indigo |

### 2.6 Semantic & status

| Token | Hex | Use |
|---|---|---|
| `live` | `#E5484D` | Live/flash offer badge, live dot |
| `liveSoft` | `#FDE8E8` | Live badge bg |
| `danger` | `#DC2626` | Destructive buttons, error toasts, timer final-30s |
| `expired` | `#9A97A8` | Expired/closed content — cool gray, applied with 60% content opacity |
| `open` | `#22C55E` | StatusDot open |
| `closingSoon` | `#F59E0B` (= accent) | StatusDot closing soon |
| `closed` | `#EF4444` | StatusDot closed |
| `info` | `#3A3480` (= ink700) | Info toast/banner |

### 2.7 Avatar placeholder palette (decision #8)

Emoji-on-tint circles; tint assigned per business by index, cycling: `ink100`, `accentSoft`, `verifiedSoft`, `liveSoft`, `sunken`. Initials (fallback when no emoji) render in `ink700` at weight 800.

---

## 3. Typography

System stacks only — the artifact viewer blocks external font hosts. Stacks approximate the Stage 1 commitment (Sora / Inter / JetBrains Mono):

```js
const font = {
  display: `ui-rounded, 'SF Pro Rounded', 'Hiragino Maru Gothic ProN', system-ui, -apple-system, 'Segoe UI', sans-serif`,
  body:    `system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', sans-serif`,
  mono:    `ui-monospace, 'SF Mono', SFMono-Regular, Menlo, Consolas, monospace`,
}
```

### Type scale

| Token | Font | Size/Line | Weight | Use |
|---|---|---|---|---|
| `displayXL` | display | 34/38 | 800 | Discount hero ("25% OFF"), savings total |
| `display` | display | 26/32 | 800 | Screen heroes, Redemption Success amount |
| `title` | display | 20/26 | 700 | Screen titles, card group headers |
| `heading` | display | 17/22 | 700 | Card titles, business names |
| `body` | body | 15/22 | 400 | Copy, descriptions, reviews |
| `bodyStrong` | body | 15/22 | 600 | Emphasis inline, button labels |
| `caption` | body | 13/18 | 500 | Meta rows, terms, form hints |
| `micro` | body | 11/14 | 700, +0.06em tracking, UPPERCASE | Badges, section eyebrows, "PROTOTYPE DATA" |
| `monoTimer` | mono | 30/34 | 700, tabular-nums | Countdown timers |
| `monoCode` | mono | 20/26 | 600, +0.25em tracking | BackupCode, PIN entry |
| `monoData` | mono | 12/16 | 600 | Deal Pulse numbers, stat values |

Numerals in timers, codes, and stats always set `font-variant-numeric: tabular-nums` so digits don't jitter while counting.

---

## 4. Shape, Space, Elevation

### Spacing — 4px scale
`4, 8, 12, 16, 20, 24, 32, 40`. Screen gutter: **16**. Card padding: **16**. Section gap: **24**. List-item gap: **12**.

### Radius

| Token | px | Use |
|---|---|---|
| `rPill` | 999 | Badges, tags, chips, StatusDot labels, buttons |
| `rControl` | 12 | Inputs, code fields, small buttons, mini-bars |
| `rCard` | 16 | Cards (Coupon, Punch, Suggestion, Review) |
| `rSheet` | 24 | ModalSheet top corners, DealDropBanner |
| `rQR` | 20 | QR white tile on the redemption screen |

### Elevation (shadow tint is always indigo, never black)

| Token | Value | Use |
|---|---|---|
| `e1` | `0 1px 2px rgba(30,27,75,.05), 0 2px 8px rgba(30,27,75,.06)` | Resting cards |
| `e2` | `0 4px 12px rgba(30,27,75,.10), 0 2px 4px rgba(30,27,75,.06)` | Raised: active card, sticky CTA bar |
| `e3` | `0 -8px 40px rgba(30,27,75,.18)` | ModalSheet, bottom drawers |
| `eRing` | `0 0 0 8px var(accentGlow)` | QR pulse ring (animated spread 8→20px) |

### Layout frame
`MobileShell`: max-width **430px**, centered, `paper` bg, min-height 100dvh. Bottom nav 64px + safe-area. TopHeader 56px. PageContainer pads 16px sides, 24px bottom + nav clearance.

---

## 5. Motion

| Token | Spec | Use |
|---|---|---|
| `pulseRing` | 2s ease-in-out infinite: ring shadow spreads 8px→20px while `accentGlow` alpha .45→0 | QR active state |
| `sheetIn` | 280ms `cubic-bezier(.32,.72,0,1)`, translateY(100%)→0, scrim fade 200ms | ModalSheet open |
| `press` | 120ms ease-out, scale(.97) | All buttons/cards on :active |
| `toast` | in 200ms ease-out slide-down, hold 4s, out 200ms | ToastStack |
| `punchPop` | 320ms spring-ish `cubic-bezier(.34,1.56,.64,1)`, scale 0→1 | New punch dot filling |
| `barFill` | 600ms ease-out width transition | ProgressBar / DealPulse mini-bars on mount |
| `timerAlert` | at ≤30s remaining: timer color `onDark`→`accent`; at ≤10s: →`live` + 1s opacity blink | CountdownTimer on QR screen |

`@media (prefers-reduced-motion: reduce)`: pulseRing becomes a static 12px ring, punchPop/barFill render final state instantly, sheet/toast use opacity-only fades.

---

## 6. Atom Specs

Each atom lists **anatomy → tokens → states**. Sizes in px; all touch targets ≥ 44px even when the visual is smaller.

### Badge
Pill, `micro` type, 4px 10px padding (leading icon/dot +4px gap), `rPill`.

| Variant | BG | Text | Extra |
|---|---|---|---|
| Verified | `verifiedSoft` | `verified` | ✓ glyph before label |
| New / New This Tuesday | `ink100` | `ink700` | — |
| Live | `liveSoft` | `live` | 6px dot in `live`, 1.2s opacity pulse |
| Ends Today | `accentSoft` | `accentStrong` | — |
| Only N Left | `accentSoft` | `accentStrong` | N interpolated, `bodyStrong` numeral |
| Reward Member | `ink900` | `accent` | ★ glyph before label |
| SimLabel | transparent | `textMuted` | 1px dashed `lineStrong` border; label "SIMULATED" — see SimLabel atom |

### Button
`rPill`, `bodyStrong` label, heights: lg 52 / md 44 / sm 36. Full-width lg is the default screen CTA.

| Variant | BG | Text | Border | Notes |
|---|---|---|---|---|
| Primary | `ink900` | `onDark` | — | Hover/press `ink800`; on-dark screens invert: bg `accent`, text `ink900` |
| Secondary | `surface` | `ink900` | 1.5px `lineStrong` | Press bg `ink50` |
| Ghost | transparent | `ink700` | — | Press bg `ink50` |
| Destructive | `surface` | `danger` | 1.5px `danger` @40% | Confirm-step actions only |
| Icon-only | `surface` | `ink900` | 1px `line` | 44×44 circle |

Disabled (all variants): bg `sunken`, text `textMuted`, no elevation, no press. Focus-visible: 2px `ink500` outline, 2px offset.

### Tag (category pill)
`rPill`, `caption` @600, 6px 12px, bg `sunken`, text `textSoft`. Selected: bg `ink100`, text `ink900`. Optional leading emoji.

### Avatar
Circle 48 (cards) / 64 (detail hero) / 32 (reviews). Tint bg per §2.7, emoji centered at ~60% of diameter, or initials `ink700` @800. 1px `line` ring on white surfaces.

### ProgressBar
Track: `sunken`, 8px tall, `rPill`. Fill: `accent`; at 100%: `verifiedBright`. Animates via `barFill`.
**Punch-dot variant** (punch cards): row of 18px circles, gap 8; unfilled = `sunken` + 1.5px `lineStrong` border; filled = `accent` with white ✓ at 10px; final dot at threshold = `verifiedBright` when complete. New fills animate `punchPop`.

### CountdownTimer
`monoTimer`, format `M:SS`. On QR screen: `onDark`, with `timerAlert` behavior. Inline variant (Tuesday countdown): `monoData` in a `sunken` pill, text `ink700`, label "Next Tuesday in N days" when not Tuesday.

### StatusDot
8px dot + `caption` label: `open`/"Open", `closingSoon`/"Closing Soon", `closed`/"Closed". Label text uses `textSoft`; dot carries the color.

### StarRating
Display: 16px stars, filled `accent`, empty `line`; half-star via clipped overlay; count in `caption` `textMuted` after. Input: 36px stars, 44px touch cells, tap/drag to set; selected announce via `aria-label`.

### QRCode → see §7 (generation algorithm)
Rendered inside a `surface` tile, `rQR`, 20px padding, on the indigo screen. Module color `ink900` on white — never inverted (scannability convention), never amber.

### BackupCode
`monoCode` in a `sunken` well, `rControl`, 12px 20px, centered, format `XXX-XXX`. Label above in `micro` `textMuted`: "BACKUP CODE". On indigo screens: well is `rgba(255,255,255,.12)`, text `onDark`.

### SimLabel
The disclosure chip: dashed 1px `lineStrong` border, `rPill`, 3px 8px, `micro` text `textMuted`, label "SIMULATED" (or "PROTOTYPE CONTROL" for the merchant-scan block). On indigo: dashed `onDarkSoft` @50%, text `onDarkSoft`. Sits top-right of whatever it discloses.

### DealPulseScore
Score numeral in `monoData` @700 + "/100" in `textMuted`, above a 6px `rPill` bar (track `sunken`, fill `accent`; ≥85 fill `verifiedBright`). Always accompanied by the `micro` label "PROTOTYPE DATA". Expanded breakdown = 4 mini-bars (see sample sheet): Active offers 30% · Freshness 30% · Live offers 20% · Avg discount 20%, each `caption` label + `monoData` value + 4px bar.

### SavingsChip
`rPill` pill, bg `verifiedSoft`, ↓-tag glyph + `monoData` @700 amount in `verified`: "$142 saved". Large variant (Profile hero): `displayXL` amount in `verified` on `surface` card.

---

## 7. QR Generation Algorithm (pure SVG — implement verbatim in Stage 3)

Deterministic, dependency-free, visually convincing. **Not scannable, by design** (assumption #3); the "Simulate Merchant Scan" control and BackupCode are the functional paths.

```
GRID = 21×21 modules, plus a 2-module quiet zone on all sides (total viewBox 25×25 units)
FINDERS: 7×7 at top-left, top-right, bottom-left — outer ring filled, 5×5 white, 3×3 filled center
         plus a 1-module white separator strip around each finder's inner edges
DATA:    every other module = next bit from a seeded PRNG
```

```js
// 1. FNV-1a 32-bit hash of the redemption id → seed
function fnv1a(str) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h >>> 0;
}
// 2. mulberry32 PRNG seeded by the hash → bit stream
function mulberry32(seed) {
  return function () {
    seed = (seed + 0x6d2b79f5) >>> 0;
    let t = seed;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
// 3. Fill: for r,c in 21×21 — if inside a finder/separator zone, use the fixed
//    pattern; else module = rand() < 0.5. Emit one <rect> per dark module
//    (x=c+2, y=r+2, w=1, h=1) into <svg viewBox="0 0 25 25">, fill = ink900,
//    white <rect> backdrop behind all.
```

Same id → identical SVG, always (verification requirement). Render at 224×224 CSS px inside the `rQR` tile; `shape-rendering: crispEdges`.

---

## 8. Key Molecule Specs

### CouponCard
`surface`, `rCard`, `e1`, 16px padding. Row layout: Avatar 48 left; middle = business name (`caption` `textMuted`) + offer title (`heading`, 2-line clamp) + meta row (`caption`: distance · expiry · StatusDot); right rail = **discount block** (`displayXL` value in `ink900`, "OFF" in `micro` below — the high-contrast label from the design direction). Badge row above title, max 3 visible. Saved state: bookmark icon top-right, filled `accent`. Pressed: `press` motion. Expired: whole card content at 60% opacity + `expired`-gray discount block, "Expired" replaces meta.

### PunchCard
`surface`, `rCard`, `e1`. Header row: Avatar 48 + business name (`heading`) + Reward Member badge when applicable. Punch-dot ProgressBar row. Footer: "N of M" in `monoData` + next-reward line (`caption` `textSoft`: "2 more → Free 12oz drink"). Complete state: 2px `verifiedBright` border, footer swaps to a sm Primary button "Redeem Reward". Double-punch day note: `micro` chip in `accentSoft`/"2× PUNCH WEDNESDAYS".

### SuggestionCard (Smart Recommendation)
`surface`, `rCard`, `e2` (raised — it wants a decision). Eyebrow: `micro` `ink500` "SMART RECOMMENDATION". Goal line (`heading`), offer description (`body`), then the **limits strip** — a `sunken` `rControl` inset listing three rows in `caption`+`monoData`: max discount · redemption limit · "Up to $N max exposure" (`accentStrong`, @700 — the merchant-control hypothesis hinges on this being unmissable). Reason (`caption` `textSoft`, italic). Action row: Primary "Approve" (full-width) over Ghost row "Edit · Skip · Save for Later".

### DealDropBanner
Full-bleed-in-gutter card, `rSheet`, indigo gradient `ink800`→`ink900`, `onDark` text. Eyebrow `micro` in `accent`: "TUESDAY DEAL DROP". Title `title` `onDark`. Inline CountdownTimer pill (or "Next Tuesday in N days"). Horizontal scroll row of compact CouponCards (white, `e2`) peeking at the right edge.

### SummaryBar
4-stat strip on `surface`, `rCard`, `e1`, equal columns split by `line` hairlines. Each: `monoData` @700 value (18px) over `micro` `textMuted` label — DEALS NEARBY · REWARDS · SAVED · EXPIRING. The SAVED value renders in `verified`.

### Signature screen — C-04 QR Redemption (composition spec)
Full-bleed vertical gradient `ink800`→`ink950`. TopHeader transparent, `onDark`. Business name + offer title centered (`heading`/`caption` in `onDark`/`onDarkSoft`). QR tile (`surface`, `rQR`, `e2`) with **pulse ring** (`eRing` + `pulseRing` motion) centered. CountdownTimer `monoTimer` below (`timerAlert` behavior). BackupCode well (on-dark variant). Then the PROTOTYPE CONTROL block: dashed SimLabel-bordered card, `rgba(255,255,255,.06)` bg — "Simulate Merchant Scan" + explainer `caption` `onDarkSoft`. States: Ready (ring static) → Active (ring pulsing, timer running) → Expired / Already Redeemed (tile desaturated to `expired`, overlay label) → Success (ring turns `verifiedBright`, then navigates to C-05).

---

## 9. Single-Artifact Conventions (Stages 3–6)

Tokens ship as one constants object; styling is inline-Tailwind-plus-style-objects (no external CSS, no font imports):

```jsx
// ============================================================
// SECTION 1: DESIGN TOKENS (this document, §2–§5)
// ============================================================
const t = { ink900:'#1E1B4B', accent:'#F59E0B', /* …every token above… */ }
const font = { /* §3 stacks */ }
```

Required section-comment order for the final `.jsx` (assumption #13):
`1 TOKENS · 2 UTILS & QR · 3 MOCK DATA · 4 STATE (context/reducer) · 5 ATOMS · 6 MOLECULES · 7 CUSTOMER SCREENS · 8 BUSINESS SCREENS · 9 STAFF · 10 SHELL/NAV/APP`.

Keyframes (`pulseRing`, `punchPop`, toast, sheet) are injected once via a single `<style>` tag rendered by `MobileShell`; everything else is inline styles referencing `t`.

---

## 10. Accessibility floor

- Text contrast ≥ 4.5:1 on its surface (`accentStrong` not `accent` for amber text on light; `onDarkSoft` reserved for ≥13px secondary text on indigo).
- Badges never carry meaning by color alone — every badge has a text label; StatusDot always paired with its word.
- Touch targets ≥ 44×44. Focus-visible ring on all interactive elements (§6 Button).
- `prefers-reduced-motion` honored per §5.
- Timers/counts use `aria-live="polite"` at state changes only (30s, 10s, expiry), not every tick.

---

*Stage 2 spec complete. Visual specimen: `design/sample-sheet.html`. On approval, Stage 3 (Customer Prototype) implements against these tokens verbatim.*
