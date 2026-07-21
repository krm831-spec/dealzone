/**
 * MobileResponsiveCard - Mobile-optimized card component
 * Automatically adjusts for mobile screens with better spacing and touch targets
 */

const C = { ink: '#1A1740', night: '#2D2A6E', dusk: '#4C46A8', amber: '#F59E0B', amberSoft: '#FEF3C7', emerald: '#10B981', emeraldSoft: '#D1FAE5', surface: '#F8F7FF', card: '#FFFFFF', slate: '#64748B', muted: '#E2E1F0', error: '#EF4444', errorSoft: '#FEE2E2' };

export function MobileResponsiveCard({ children, variant = 'default', onClick, interactive = false }) {
  const baseStyle = {
    backgroundColor: C.card,
    borderRadius: 12,
    padding: '16px',
    marginBottom: 12,
    border: `1px solid ${C.muted}`,
    transition: 'all 0.2s ease',
  };

  const interactiveStyle = interactive ? {
    cursor: 'pointer',
    WebkitTapHighlightColor: 'transparent',
    ':active': {
      transform: 'scale(0.98)',
      opacity: 0.9,
    },
  } : {};

  const variantStyles = {
    default: { ...baseStyle },
    elevated: { ...baseStyle, boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)' },
    outlined: { ...baseStyle, border: `2px solid ${C.dusk}` },
    flat: { ...baseStyle, backgroundColor: C.surface, border: 'none' },
  };

  return (
    <div
      onClick={onClick}
      role={interactive ? 'button' : 'region'}
      tabIndex={interactive ? 0 : -1}
      onKeyDown={interactive ? (e) => e.key === 'Enter' && onClick?.() : undefined}
      style={{
        ...variantStyles[variant],
        ...interactiveStyle,
        minHeight: interactive ? '44px' : 'auto',
      }}
    >
      {children}
    </div>
  );
}

/**
 * MobileResponsiveButton - Mobile-optimized button
 * Guarantees min 44x44px touch target
 */
export function MobileResponsiveButton({ children, onClick, variant = 'primary', disabled = false, size = 'default' }) {
  const baseStyle = {
    minHeight: '44px',
    minWidth: '44px',
    padding: size === 'small' ? '8px 12px' : '12px 16px',
    fontSize: size === 'small' ? '14px' : '15px',
    fontWeight: '600',
    borderRadius: '8px',
    border: 'none',
    cursor: disabled ? 'not-allowed' : 'pointer',
    fontFamily: 'inherit',
    transition: 'all 0.2s ease',
    WebkitTapHighlightColor: 'transparent',
    opacity: disabled ? 0.6 : 1,
  };

  const variants = {
    primary: {
      ...baseStyle,
      backgroundColor: C.amber,
      color: C.ink,
      fontWeight: '700',
    },
    secondary: {
      ...baseStyle,
      backgroundColor: 'transparent',
      color: C.dusk,
      border: `2px solid ${C.dusk}`,
    },
    success: {
      ...baseStyle,
      backgroundColor: C.emerald,
      color: C.card,
      fontWeight: '700',
    },
    danger: {
      ...baseStyle,
      backgroundColor: C.error,
      color: C.card,
      fontWeight: '700',
    },
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={variants[variant] || variants.primary}
    >
      {children}
    </button>
  );
}

/**
 * MobileResponsiveInput - Mobile-optimized input
 * 16px font size prevents iOS zoom, proper touch sizing
 */
export function MobileResponsiveInput({ label, value, onChange, placeholder, type = 'text', error = null, disabled = false }) {
  return (
    <div style={{ marginBottom: '14px' }}>
      {label && (
        <label style={{
          display: 'block',
          fontSize: '13px',
          fontWeight: '600',
          color: C.night,
          marginBottom: '8px',
        }}>
          {label}
        </label>
      )}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        style={{
          width: '100%',
          padding: '14px 16px',
          fontSize: '16px',
          border: `2px solid ${error ? C.error : C.muted}`,
          borderRadius: '8px',
          fontFamily: 'inherit',
          boxSizing: 'border-box',
          transition: 'border-color 0.2s ease',
          minHeight: '44px',
          opacity: disabled ? 0.6 : 1,
          cursor: disabled ? 'not-allowed' : 'text',
        }}
      />
      {error && (
        <div style={{
          fontSize: '12px',
          color: C.error,
          marginTop: '6px',
          fontWeight: '500',
        }}>
          {error}
        </div>
      )}
    </div>
  );
}

/**
 * MobileResponsiveStack - Flexbox stack with mobile-optimized spacing
 */
export function MobileResponsiveStack({ children, gap = '14px', direction = 'column' }) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: direction,
      gap: gap,
    }}>
      {children}
    </div>
  );
}
