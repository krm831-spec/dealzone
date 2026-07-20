import { useState } from 'react';

const C = { ink: '#1A1740', night: '#2D2A6E', dusk: '#4C46A8', amber: '#F59E0B', amberSoft: '#FEF3C7', emerald: '#10B981', emeraldSoft: '#D1FAE5', surface: '#F8F7FF', card: '#FFFFFF', slate: '#64748B', muted: '#E2E1F0', error: '#EF4444', errorSoft: '#FEE2E2' };

/**
 * NotificationCenter - Displays a stack of notifications
 * Usage: <NotificationCenter notifications={notifications} onRemove={removeNotification} />
 */
export function NotificationCenter({ notifications = [], onRemove = () => {} }) {
  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        pointerEvents: 'none',
        zIndex: 1000,
        padding: '12px',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        maxWidth: '100%',
      }}
    >
      {notifications.map((notif) => (
        <Notification key={notif.id} notification={notif} onClose={() => onRemove(notif.id)} />
      ))}
    </div>
  );
}

/**
 * Individual Notification
 */
function Notification({ notification, onClose }) {
  const { type, message, action } = notification;

  const typeStyles = {
    success: {
      bg: C.emeraldSoft,
      border: C.emerald,
      text: '#065F46',
      icon: '✓',
    },
    error: {
      bg: C.errorSoft,
      border: C.error,
      text: '#7F1D1D',
      icon: '✕',
    },
    info: {
      bg: '#DBEAFE',
      border: '#0EA5E9',
      text: '#0C4A6E',
      icon: 'ℹ',
    },
    warning: {
      bg: '#FEF3C7',
      border: '#F59E0B',
      text: '#78350F',
      icon: '⚠',
    },
  };

  const style = typeStyles[type] || typeStyles.info;

  return (
    <div
      style={{
        pointerEvents: 'all',
        backgroundColor: style.bg,
        border: `1px solid ${style.border}`,
        borderRadius: 8,
        padding: '12px 16px',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        marginLeft: 'auto',
        marginRight: 'auto',
        maxWidth: 'min(100%, 500px)',
        width: '100%',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
        animation: 'slideIn 0.3s ease-out',
      }}
    >
      <style>{`
        @keyframes slideIn {
          from {
            transform: translateY(-20px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        @keyframes slideOut {
          from {
            transform: translateY(0);
            opacity: 1;
          }
          to {
            transform: translateY(-20px);
            opacity: 0;
          }
        }
      `}</style>

      <span style={{ fontSize: 18, flexShrink: 0 }}>{style.icon}</span>

      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: style.text, lineHeight: 1.4, wordBreak: 'break-word' }}>
          {message}
        </div>
      </div>

      {action && (
        <button
          onClick={() => {
            action.onClick();
            onClose();
          }}
          style={{
            background: 'none',
            border: 'none',
            color: style.text,
            fontWeight: 600,
            fontSize: 12,
            cursor: 'pointer',
            padding: '4px 8px',
            borderRadius: 4,
            whiteSpace: 'nowrap',
            flexShrink: 0,
          }}
        >
          {action.label}
        </button>
      )}

      <button
        onClick={onClose}
        style={{
          background: 'none',
          border: 'none',
          color: style.text,
          fontSize: 20,
          cursor: 'pointer',
          padding: 0,
          flexShrink: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 24,
          height: 24,
        }}
      >
        ✕
      </button>
    </div>
  );
}
