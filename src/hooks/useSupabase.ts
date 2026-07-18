import { useEffect, useState, useCallback } from 'react';
import { supabase } from '../services/api';
import type { Coupon, Business, Review, DealZone } from '../types';

/**
 * Hook to fetch live coupons from Supabase
 * Falls back to mock data if Supabase is not configured
 */
export function useLiveCoupons(fallbackData: Coupon[]) {
  const [coupons, setCoupons] = useState<Coupon[]>(fallbackData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCoupons = async () => {
      // Only attempt API call if Supabase is configured
      if (!import.meta.env.VITE_SUPABASE_URL) {
        setCoupons(fallbackData);
        return;
      }

      setLoading(true);
      try {
        const { data, error: err } = await supabase
          .from('coupons')
          .select('*')
          .eq('is_live', true)
          .eq('status', 'active');

        if (err) throw err;
        setCoupons((data as Coupon[]) || fallbackData);
        setError(null);
      } catch (err) {
        console.warn('Failed to fetch live coupons, using fallback data', err);
        setCoupons(fallbackData);
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };

    fetchCoupons();
  }, [fallbackData]);

  return { coupons, loading, error };
}

/**
 * Hook to fetch all coupons from Supabase
 */
export function useAllCoupons(fallbackData: Coupon[]) {
  const [coupons, setCoupons] = useState<Coupon[]>(fallbackData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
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
          .order('created_at', { ascending: false });

        if (err) throw err;
        setCoupons((data as Coupon[]) || fallbackData);
        setError(null);
      } catch (err) {
        console.warn('Failed to fetch coupons, using fallback data', err);
        setCoupons(fallbackData);
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };

    fetchCoupons();
  }, [fallbackData]);

  return { coupons, loading, error };
}

/**
 * Hook to fetch businesses from Supabase
 */
export function useBusinesses(fallbackData: Business[]) {
  const [businesses, setBusinesses] = useState<Business[]>(fallbackData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!import.meta.env.VITE_SUPABASE_URL) {
      setBusinesses(fallbackData);
      return;
    }

    const fetchBusinesses = async () => {
      setLoading(true);
      try {
        const { data, error: err } = await supabase
          .from('businesses')
          .select('*')
          .order('rating', { ascending: false });

        if (err) throw err;
        setBusinesses((data as Business[]) || fallbackData);
        setError(null);
      } catch (err) {
        console.warn('Failed to fetch businesses, using fallback data', err);
        setBusinesses(fallbackData);
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };

    fetchBusinesses();
  }, [fallbackData]);

  return { businesses, loading, error };
}

/**
 * Hook to fetch reviews from Supabase
 */
export function useReviews(businessId: string | null, fallbackData: Review[]) {
  const [reviews, setReviews] = useState<Review[]>(fallbackData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!businessId || !import.meta.env.VITE_SUPABASE_URL) {
      setReviews(fallbackData);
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
        setReviews((data as Review[]) || fallbackData);
        setError(null);
      } catch (err) {
        console.warn('Failed to fetch reviews, using fallback data', err);
        setReviews(fallbackData);
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, [businessId, fallbackData]);

  return { reviews, loading, error };
}

/**
 * Hook to fetch zones from Supabase
 */
export function useZones(fallbackData: DealZone[]) {
  const [zones, setZones] = useState<DealZone[]>(fallbackData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!import.meta.env.VITE_SUPABASE_URL) {
      setZones(fallbackData);
      return;
    }

    const fetchZones = async () => {
      setLoading(true);
      try {
        const { data, error: err } = await supabase
          .from('zones')
          .select('*')
          .order('popularity', { ascending: false });

        if (err) throw err;
        setZones((data as DealZone[]) || fallbackData);
        setError(null);
      } catch (err) {
        console.warn('Failed to fetch zones, using fallback data', err);
        setZones(fallbackData);
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };

    fetchZones();
  }, [fallbackData]);

  return { zones, loading, error };
}

/**
 * Hook to create a redemption
 */
export function useCreateRedemption() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createRedemption = useCallback(
    async (
      userId: string,
      couponId: string,
      businessId: string,
      amountSaved: number
    ) => {
      setLoading(true);
      setError(null);

      try {
        // Generate unique redemption code
        const code = `DEAL-${Date.now()}-${Math.random().toString(36).substr(2, 5).toUpperCase()}`;

        const { data, error: err } = await supabase
          .from('redemptions')
          .insert({
            user_id: userId,
            coupon_id: couponId,
            business_id: businessId,
            redemption_code: code,
            amount_saved: amountSaved,
            status: 'pending',
          })
          .select()
          .single();

        if (err) throw err;
        setLoading(false);
        return data;
      } catch (err) {
        const message = (err as Error).message;
        setError(message);
        setLoading(false);
        throw err;
      }
    },
    []
  );

  return { createRedemption, loading, error };
}

/**
 * Hook to create a review
 */
export function useCreateReview() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createReview = useCallback(
    async (
      userId: string,
      businessId: string,
      rating: number,
      text: string,
      tags: string[],
      authorName: string,
      authorInitials: string,
      authorColor: string
    ) => {
      setLoading(true);
      setError(null);

      try {
        const { data, error: err } = await supabase
          .from('reviews')
          .insert({
            user_id: userId,
            business_id: businessId,
            rating,
            text,
            tags,
            author_name: authorName,
            author_initials: authorInitials,
            author_color: authorColor,
            is_verified: true,
          })
          .select()
          .single();

        if (err) throw err;
        setLoading(false);
        return data;
      } catch (err) {
        const message = (err as Error).message;
        setError(message);
        setLoading(false);
        throw err;
      }
    },
    []
  );

  return { createReview, loading, error };
}

/**
 * Hook to save/unsave a coupon
 */
export function useSaveCoupon() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const saveCoupon = useCallback(async (userId: string, couponId: string) => {
    setLoading(true);
    setError(null);

    try {
      const { data: user, error: fetchErr } = await supabase
        .from('users')
        .select('saved_coupon_ids')
        .eq('id', userId)
        .single();

      if (fetchErr) throw fetchErr;

      const savedIds = new Set(user?.saved_coupon_ids || []);
      savedIds.add(couponId);

      const { error: updateErr } = await supabase
        .from('users')
        .update({ saved_coupon_ids: Array.from(savedIds) })
        .eq('id', userId);

      if (updateErr) throw updateErr;
      setLoading(false);
    } catch (err) {
      const message = (err as Error).message;
      setError(message);
      setLoading(false);
      throw err;
    }
  }, []);

  const unsaveCoupon = useCallback(
    async (userId: string, couponId: string) => {
      setLoading(true);
      setError(null);

      try {
        const { data: user, error: fetchErr } = await supabase
          .from('users')
          .select('saved_coupon_ids')
          .eq('id', userId)
          .single();

        if (fetchErr) throw fetchErr;

        const savedIds = new Set(user?.saved_coupon_ids || []);
        savedIds.delete(couponId);

        const { error: updateErr } = await supabase
          .from('users')
          .update({ saved_coupon_ids: Array.from(savedIds) })
          .eq('id', userId);

        if (updateErr) throw updateErr;
        setLoading(false);
      } catch (err) {
        const message = (err as Error).message;
        setError(message);
        setLoading(false);
        throw err;
      }
    },
    []
  );

  return { saveCoupon, unsaveCoupon, loading, error };
}
