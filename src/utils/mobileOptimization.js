// Mobile optimization utilities for touch-friendly UI

const C = { ink: "#1A1740", night: "#2D2A6E", dusk: "#4C46A8", amber: "#F59E0B", amberSoft: "#FEF3C7", emerald: "#10B981", emeraldSoft: "#D1FAE5", surface: "#F8F7FF", card: "#FFFFFF", slate: "#64748B", muted: "#E2E1F0", error: "#EF4444", errorSoft: "#FEE2E2" };

// Mobile-optimized button styles with larger touch targets (min 44px tap area)
export const mobileButton = {
  base: {
    minHeight: "44px",
    minWidth: "44px",
    padding: "12px 16px",
    fontSize: "15px",
    fontWeight: "600",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    fontFamily: "inherit",
    transition: "all 0.2s ease",
    WebkitTapHighlightColor: "transparent",
  },
  primary: {
    backgroundColor: C.amber,
    color: C.ink,
    fontWeight: "700",
  },
  secondary: {
    backgroundColor: "transparent",
    color: C.dusk,
    border: `2px solid ${C.dusk}`,
    fontWeight: "600",
  },
};

// Mobile-optimized input styles
export const mobileInput = {
  base: {
    width: "100%",
    padding: "14px 16px",
    fontSize: "16px", // 16px prevents zoom on iOS
    border: `2px solid ${C.muted}`,
    borderRadius: "8px",
    fontFamily: "inherit",
    boxSizing: "border-box",
    transition: "border-color 0.2s ease",
  },
  focus: {
    borderColor: C.dusk,
    outline: "none",
  },
};

// Responsive container for forms
export const mobileContainer = {
  padding: "16px",
  paddingBottom: "24px",
  maxWidth: "430px",
  margin: "0 auto",
};

// Touch-friendly spacing for stacked elements
export const mobileFormGap = "14px";

// Utility to merge mobile optimized styles
export function applyMobileButton(base, variant = "primary") {
  return { ...mobileButton.base, ...mobileButton[variant], ...base };
}

export function applyMobileInput(base = {}) {
  return { ...mobileInput.base, ...base };
}

// Detect if device is mobile
export function isMobileDevice() {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

// Get optimal font size for mobile (prevents iOS zoom on input focus)
export const MOBILE_INPUT_FONT_SIZE = "16px";

// Safe viewport meta configuration
export const mobileViewportMeta = {
  viewport: "width=device-width, initial-scale=1.0, user-scalable=no, viewport-fit=cover",
  minHeight: "100vh",
};

// Bottom sheet / modal safe area for notches
export const safeAreaBottom = "max(0px, env(safe-area-inset-bottom))";
export const safeAreaTop = "max(0px, env(safe-area-inset-top))";
