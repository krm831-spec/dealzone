import { useCallback, useReducer } from 'react';

export interface Notification {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  message: string;
  duration?: number;
  action?: {
    label: string;
    onClick: () => void;
  };
  timestamp: number;
}

type NotificationAction =
  | { type: 'ADD'; notification: Notification }
  | { type: 'REMOVE'; id: string }
  | { type: 'CLEAR' };

const notificationReducer = (state: Notification[], action: NotificationAction): Notification[] => {
  switch (action.type) {
    case 'ADD':
      return [...state, action.notification];
    case 'REMOVE':
      return state.filter((n) => n.id !== action.id);
    case 'CLEAR':
      return [];
    default:
      return state;
  }
};

/**
 * Hook to manage in-app notifications
 * Usage: const { notifications, notify, removeNotification } = useNotification();
 */
export function useNotification() {
  const [notifications, dispatch] = useReducer(notificationReducer, []);

  const notify = useCallback(
    (
      message: string,
      type: 'success' | 'error' | 'info' | 'warning' = 'info',
      duration: number = 4000,
      action?: { label: string; onClick: () => void }
    ) => {
      const id = `notif_${Date.now()}_${Math.random()}`;
      const notification: Notification = {
        id,
        type,
        message,
        duration,
        action,
        timestamp: Date.now(),
      };

      dispatch({ type: 'ADD', notification });

      // Auto-remove after duration
      if (duration > 0) {
        setTimeout(() => {
          dispatch({ type: 'REMOVE', id });
        }, duration);
      }

      return id;
    },
    []
  );

  const removeNotification = useCallback((id: string) => {
    dispatch({ type: 'REMOVE', id });
  }, []);

  const clearAll = useCallback(() => {
    dispatch({ type: 'CLEAR' });
  }, []);

  return {
    notifications,
    notify,
    removeNotification,
    clearAll,
  };
}

/**
 * Shorthand notification helpers
 */
export const notificationHelpers = {
  success: (notify: any, message: string) => notify(message, 'success', 3000),
  error: (notify: any, message: string) => notify(message, 'error', 5000),
  info: (notify: any, message: string) => notify(message, 'info', 4000),
  warning: (notify: any, message: string) => notify(message, 'warning', 4000),
};
