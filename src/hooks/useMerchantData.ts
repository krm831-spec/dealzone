import { useEffect, useState, useCallback } from 'react';
import { supabase } from '../services/api';
import type { Coupon, Redemption, Review } from '../types';

/**
 * Hook to fetch coupons for a specific merchant business
 */
export function useMerchantCoupons(businessId: string, fallbackData: Coupon[]) {
  const [coupons, setCoupons] = useState<Coupon[]>(fallbackData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!businessId) {
      setCoupons(fallbackData);
      return;
    }

    if (!import.meta.env.VITE_SUPABASE_URL) {
      setCoupons(fallbackData);
      return;
    }

    const fetchCoupons = async () => {
      setLoading(true);
      try {
        const { data, error: err } = await supabase
          .from('coupons')
          .select('*')
          .eq('business_id', businessId)
          .order('created_at', { ascending: false });

        if (err) throw err;
        setCoupons((data as Coupon[]) || fallbackData);
        setError(null);
      } catch (err) {
        console.warn('Failed to fetch merchant coupons, using fallback data', err);
        setCoupons(fallbackData);
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };

    fetchCoupons();
  }, [businessId, fallbackData]);

  return { coupons, loading, error };
}

/**
 * Hook to fetch redemptions for a specific merchant business
 */
export function useMerchantRedemptions(businessId: string, timeRange: 'week' | 'month' = 'week') {
  const [redemptions, setRedemptions] = useState<Redemption[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!businessId) {
      setRedemptions([]);
      return;
    }

    if (!import.meta.env.VITE_SUPABASE_URL) {
      setRedemptions([]);
      return;
    }

    const fetchRedemptions = async () => {
      setLoading(true);
      try {
        const daysAgo = timeRange === 'week' ? 7 : 30;
        const startDate = new Date(Date.now() - daysAgo * 86400000).toISOString();

        const { data, error: err } = await supabase
          .from('redemptions')
          .select('*')
          .eq('business_id', businessId)
          .gte('created_at', startDate)
          .order('created_at', { ascending: false });

        if (err) throw err;
        setRedemptions((data as Redemption[]) || []);
        setError(null);
      } catch (err) {
        console.warn('Failed to fetch merchant redemptions', err);
        setRedemptions([]);
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };

    fetchRedemptions();
  }, [businessId, timeRange]);

  return { redemptions, loading, error };
}

/**
 * Hook to fetch reviews for a specific merchant business
 */
export function useMerchantReviews(businessId: string) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!businessId) {
      setReviews([]);
      return;
    }

    if (!import.meta.env.VITE_SUPABASE_URL) {
      setReviews([]);
      return;
    }

    const fetchReviews = async () => {
      setLoading(true);
      try {
        const { data, error: err } = await supabase
          .from('reviews')
          .select('*')
          .eq('business_id', businessId)
          .order('created_at', { ascending: false });

        if (err) throw err;
        setReviews((data as Review[]) || []);
        setError(null);
      } catch (err) {
        console.warn('Failed to fetch merchant reviews', err);
        setReviews([]);
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, [businessId]);

  return { reviews, loading, error };
}

/**
 * Hook to validate a redemption code for a merchant business
 */
export function useValidateRedemptionCode() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validateCode = useCallback(
    async (businessId: string, code: string) => {
      setLoading(true);
      setError(null);

      try {
        const { data, error: err } = await supabase
          .from('redemptions')
          .select('*')
          .eq('business_id', businessId)
          .eq('redemption_code', code)
          .single();

        if (err) {
          if (err.code === 'PGRST116') {
            setError('Redemption code not found');
            return null;
          }
          throw err;
        }

        setLoading(false);
        return data as Redemption;
      } catch (err) {
        const message = (err as Error).message;
        setError(message);
        setLoading(false);
        throw err;
      }
    },
    []
  );

  return { validateCode, loading, error };
}

/**
 * Hook to fetch merchant analytics data
 */
export function useMerchantAnalytics(businessId: string) {
  const [analytics, setAnalytics] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!businessId) {
      setAnalytics(null);
      return;
    }

    if (!import.meta.env.VITE_SUPABASE_URL) {
      setAnalytics(null);
      return;
    }

    const fetchAnalytics = async () => {
      setLoading(true);
      try {
        const { data, error: err } = await supabase
          .from('merchant_analytics')
          .select('*')
          .eq('business_id', businessId)
          .single();

        if (err) {
          console.warn('Merchant analytics not found, returning null', err);
          setAnalytics(null);
          return;
        }

        setAnalytics(data);
        setError(null);
      } catch (err) {
        console.warn('Failed to fetch merchant analytics', err);
        setAnalytics(null);
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, [businessId]);

  return { analytics, loading, error };
}
