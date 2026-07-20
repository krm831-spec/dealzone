# Mobile Optimizations Guide

## Overview
DealZone is optimized for mobile-first experiences with touch-friendly interactions, performance improvements, and safe area support.

## Notification System

### Using Notifications
The notification system is integrated into the main App component and can be used anywhere via the `notify` function passed through dispatch or context.

```javascript
// In App.jsx handlers:
notify('Success message!', 'success', 3000);
notify('Error occurred', 'error', 4000);
notify('Info notification', 'info', 3000);
notify('Warning!', 'warning', 4000);
```

### Notification Types
- **success**: Green notification with checkmark icon (emerald theme)
- **error**: Red notification with X icon (error theme)
- **info**: Blue notification with info icon
- **warning**: Amber notification with warning icon (⚠)

### Features
- Auto-dismiss after configurable duration (default: 3-5 seconds)
- Optional action button for interactive notifications
- Stack multiple notifications in order
- Slide-in animation (0.3s ease-out)
- Close button for manual dismissal
- Fixed positioning at top of screen
- Mobile-responsive width (max-width: 500px)

### Example with Action Button
```javascript
notify('Save changes?', 'info', 5000, {
  label: 'Save',
  onClick: () => handleSave()
});
```

## Mobile Performance

### Implemented Optimizations

#### 1. Touch-Friendly Buttons & Inputs
- Minimum tap target: 44x44px (WCAG AAA standard)
- Input font size: 16px (prevents iOS zoom on focus)
- Proper padding: 14px 16px for inputs, 12px 16px for buttons

#### 2. Safe Area Support
- Bottom navigation accounts for device notches and safe areas
- Uses CSS `env(safe-area-inset-bottom)` for iPhone X+ compatibility
- Works across all mobile devices with curved displays

#### 3. Scroll & Animation Performance
- Passive event listeners for scroll events
- Reduced motion detection for accessibility
- Debounced resize/scroll handlers
- Optional low-power mode for older devices

#### 4. Responsive Layouts
- Mobile-first design (430px max width)
- Touch-optimized spacing between interactive elements
- Improved form layouts for small screens

### Performance Hooks

#### `useMobilePerformance()`
Detects device capabilities and applies optimizations.

```javascript
import { useMobilePerformance } from './hooks/useMobilePerformance';

const { supportsReducedMotion } = useMobilePerformance();
```

#### `useMobileDebounce(callback, delayMs)`
Debounces scroll/resize events for better performance.

```javascript
useMobileDebounce(() => {
  // Handle scroll/resize
}, 150);
```

#### `useViewportSize()`
Provides viewport dimensions for responsive rendering.

```javascript
const { isMobile, isSmall, width, height } = useViewportSize();
```

## Styling Utilities

### Mobile Button Styles
```javascript
import { applyMobileButton } from './utils/mobileOptimization';

const buttonStyle = applyMobileButton({}, 'primary');
// Returns merged styles with optimal mobile tap targets
```

### Mobile Input Styles
```javascript
import { applyMobileInput } from './utils/mobileOptimization';

const inputStyle = applyMobileInput({
  borderColor: '#custom-color'
});
```

## CSS Global Improvements

Added to App.jsx global styles:
- Input/textarea/select font-size: 16px
- Outline: none on focus (handled by border color)
- WebkitTapHighlightColor: transparent for iOS
- Passive scroll listeners for performance

## Navigation

### Bottom Navigation Safe Areas
- Supports iPhone notch (safe-area-inset-bottom)
- Proper spacing for gesture navigation
- Fixed positioning with safe area padding

### Merchant & Customer Tabs
- Touch-friendly tab sizing
- Clear active state indicators
- Smooth transitions

## Form Optimization

### Input Fields
- Minimum height: 44px for touch
- Font size: 16px (prevents iOS zoom)
- Clear labels and placeholders
- Error states with color feedback
- Adequate spacing between fields (14px)

### Buttons
- Full width on mobile for easy tapping
- Minimum height: 44px
- Clear visual feedback (hover/active states)
- Disabled state with reduced opacity

## Testing Mobile Features

### Testing Notifications
1. Save a coupon → "Saved!" notification
2. Redeem a coupon → "You saved $X!" notification
3. Submit a review → "Thanks for your review!" notification
4. Trigger an error → Error notification appears

### Testing Touch Targets
- Inspect DevTools: All interactive elements ≥44px
- Test on iOS: Inputs should not trigger zoom on focus
- Check bottom nav: Should account for notch on iPhone X+

### Testing Performance
- Open DevTools Performance tab
- Scroll through app: Smooth 60fps scroll
- Resize window: Debounced resize events (no jank)

## Browser Support

✅ iOS Safari 12+
✅ Chrome Mobile 60+
✅ Firefox Mobile 60+
✅ Samsung Internet 8+
✅ Opera Mobile 45+

## Future Improvements

- [ ] Swipe-to-dismiss for notifications
- [ ] Haptic feedback on tap (iOS)
- [ ] Offline capability with service workers
- [ ] Image lazy loading for coupon cards
- [ ] Virtual scrolling for large lists
- [ ] Gesture-based navigation (swipe)
- [ ] Progressive Web App capabilities
