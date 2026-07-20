import { useEffect } from 'react';

/**
 * Hook for mobile performance optimizations
 * Disables animations on low-power devices, optimizes scroll performance
 */
export function useMobilePerformance() {
  useEffect(() => {
    // Check for reduced motion preference (accessibility + battery saving)
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      document.documentElement.style.setProperty('--transition-speed', '0s');
    } else {
      document.documentElement.style.setProperty('--transition-speed', '0.2s');
    }

    // Passive event listeners for better scroll performance
    const passiveEventListenerOpts = { passive: true };

    // Check for low-end device (optional)
    const checkLowEndDevice = () => {
      const cores = navigator.hardwareConcurrency || 1;
      const ram = (navigator.deviceMemory || 4);
      return cores <= 2 || ram <= 2;
    };

    const isLowEndDevice = checkLowEndDevice();
    if (isLowEndDevice) {
      document.documentElement.classList.add('low-power-mode');
    }

    // Optimize touch events
    document.addEventListener('touchmove', () => {}, passiveEventListenerOpts);

    return () => {
      // Cleanup
    };
  }, []);

  return {
    supportsReducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  };
}

/**
 * Debounce hook for scroll and resize events on mobile
 */
export function useMobileDebounce(callback: () => void, delayMs: number = 150) {
  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    const handleEvent = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(callback, delayMs);
    };

    window.addEventListener('scroll', handleEvent, { passive: true });
    window.addEventListener('resize', handleEvent, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleEvent);
      window.removeEventListener('resize', handleEvent);
      clearTimeout(timeoutId);
    };
  }, [callback, delayMs]);
}

/**
 * Hook to detect viewport dimensions for responsive behavior
 */
export function useViewportSize() {
  const isMobile = () => window.innerWidth < 600;
  const isSmall = () => window.innerWidth < 430;
  const isLargePhone = () => window.innerWidth >= 430 && window.innerWidth < 768;

  return {
    isMobile: isMobile(),
    isSmall: isSmall(),
    isLargePhone: isLargePhone(),
    width: typeof window !== 'undefined' ? window.innerWidth : 0,
    height: typeof window !== 'undefined' ? window.innerHeight : 0,
  };
}
