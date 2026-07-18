# DealZone Design System — Stage 4

Professional design direction based on mockups. All screens should follow these principles.

## Color Palette

- **Primary Navy**: #1E1B4B (backgrounds, text)
- **Accent Orange**: #F59E0B (CTAs, highlights, badges)
- **Success Green**: #10B981 (verified badges, positive states)
- **Neutral White**: #FFFFFF (cards, text backgrounds)
- **Muted Gray**: #64748B (secondary text, dividers)
- **Background**: #F8F7FF (light surfaces)

## Typography

- **Display**: DM Sans (700, 800 weights) for headings
- **Body**: Inter (400, 500, 600) for content
- **Mono**: JetBrains Mono (600) for codes, prices

## Component Styles

### Buttons
- **Primary (CTA)**: Orange background, navy text, rounded-full, 14px+ height
- **Secondary**: Navy border, navy text, transparent background
- **Small**: For inline actions (save, share)

### Cards
- **Business Card**: White card, border-radius 12px, shadow on hover, includes:
  - Avatar (initials + color)
  - Business name + category
  - Distance, verified badge
  - Live offer badge (if applicable)
  - Rating stars + review count
  - Discount/offer text in orange
  - Conditions (times, valid days) in gray
  - Action buttons (Save, Redeem)

### Badges
- **LIVE**: Orange background, navy text, bold
- **Verified**: Green checkmark + text
- **Discount**: Orange text, bold (20% OFF, BOGO, etc.)
- **Premium**: For high-value offers

### Stats Card
- Grid layout: 3 columns
- Icon + value + label
- White background, subtle shadow
- Example: 2,450 Points | 5 Hot Deals | $48 Saved

### Detail Screens
- Large hero image at top
- Discount price in large orange text
- Key info with icons (duration, rating, features)
- About section (description)
- Reviews section (star breakdown)
- CTA button (Redeem / Book)

## Layout Patterns

### Home Screen
1. Header: Location selector + Notification bell
2. Personalized greeting + subtitle
3. Search bar with filter icon
4. Stats card (points, deals, savings)
5. "Featured Nearby" section with carousel/grid
6. Business cards with offers
7. Bottom navigation (5 tabs)

### Detail Screens
1. Back/Share buttons at top
2. Large image/visual
3. Business header + rating
4. Offer details in orange
5. About/Description section
6. Reviews breakdown
7. CTA button (full-width)
8. Assurance text (secure, free, etc.)

### Navigation
- 5-tab bottom nav: Home, Explore (Zones), Rewards, Favorites (Saved), Profile
- Icons + labels
- Active tab highlighted in orange

## Spacing
- Use 4px grid: 4, 8, 12, 16, 20, 24, 32, 40px
- Cards: 16px padding
- Sections: 20-24px vertical spacing
- Mobile-first, max-width 430px

## States

### Offer States
- **Live**: Orange LIVE badge, countdown timer
- **Ends Soon**: Red warning
- **Expired**: Grayed out, disabled button
- **Sold Out**: Gray, disabled

### Business States
- **Verified**: Green checkmark
- **Unverified**: Gray icon
- **Open**: Green status indicator + close time
- **Closed**: Gray status indicator

## Animations
- Smooth transitions (0.2-0.3s)
- Scale on button hover (105%)
- Fade on modal open
- Slide for navigation transitions

---

**Reference**: Mockups show professional product design with high-quality imagery, clear hierarchy, and consistent component usage. All existing screens should migrate to these patterns.
