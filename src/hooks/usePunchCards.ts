import { useEffect, useState } from 'react';
import { supabase } from '../services/api';

export interface PunchCard {
  id: string;
  programId: string;
  businessId: string;
  currentProgress: number;
  isCompleted: boolean;
  rewardDescription: string;
  threshold: number;
  lastPunchedAt?: string;
  earnedDate?: string;
}

export interface EarnedReward {
  id: string;
  businessId: string;
  source: 'redemption' | 'feedback' | 'bonus';
  rewardType: 'bonus_punch' | 'return_coupon' | 'discount';
  description: string;
  redemptionCode: string;
  issuedAt: string;
  expiresAt: string;
  redeemedAt: string | null;
  status: 'available' | 'redeemed' | 'expired';
}

export interface RewardProgram {
  id: string;
  businessId: string;
  name: string;
  punchesRequired: number;
  rewardDescription: string;
  rewardValue: string;
  isActive: boolean;
  createdAt: string;
}

// Mock data generators
function generateMockPunchCards(): PunchCard[] {
  return [
    {
      id: 'pc-bab',
      programId: 'prog-bab',
      businessId: 'bab',
      currentProgress: 8,
      isCompleted: false,
      rewardDescription: 'Free 12oz drink',
      threshold: 10,
      lastPunchedAt: '2026-07-19',
      earnedDate: '2026-07-01',
    },
    {
      id: 'pc-lss',
      programId: 'prog-lss',
      businessId: 'lss',
      currentProgress: 3,
      isCompleted: false,
      rewardDescription: 'Free personal pizza',
      threshold: 5,
      lastPunchedAt: '2026-07-18',
      earnedDate: '2026-07-05',
    },
    {
      id: 'pc-vk',
      programId: 'prog-vk',
      businessId: 'vk',
      currentProgress: 5,
      isCompleted: true,
      rewardDescription: 'Free grain bowl (up to $14)',
      threshold: 5,
      lastPunchedAt: '2026-07-15',
      earnedDate: '2026-06-20',
    },
  ];
}

function generateMockEarnedRewards(): EarnedReward[] {
  return [
    {
      id: 'ereward-vk-001',
      businessId: 'vk',
      source: 'redemption',
      rewardType: 'bonus_punch',
      description: '🎉 Reward earned! Free grain bowl',
      redemptionCode: 'EARN-VK-001',
      issuedAt: '2026-07-15',
      expiresAt: '2026-09-15',
      redeemedAt: null,
      status: 'available',
    },
    {
      id: 'ereward-bab-001',
      businessId: 'bab',
      source: 'feedback',
      rewardType: 'bonus_punch',
      description: '+1 Bonus punch · For great review',
      redemptionCode: 'EARN-BAB-001',
      issuedAt: '2026-07-14',
      expiresAt: '2026-08-30',
      redeemedAt: null,
      status: 'available',
    },
    {
      id: 'ereward-lss-001',
      businessId: 'lss',
      source: 'feedback',
      rewardType: 'return_coupon',
      description: '$2 off your next visit',
      redemptionCode: 'EARN-LSS-002',
      issuedAt: '2026-07-10',
      expiresAt: '2026-08-28',
      redeemedAt: null,
      status: 'available',
    },
  ];
}

/**
 * Fetch all punch cards for a customer
 */
export function usePunchCards(userId: string | null) {
  const [punchCards, setPunchCards] = useState<PunchCard[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!userId) {
      setPunchCards(generateMockPunchCards());
      return;
    }

    const fetchPunchCards = async () => {
      setLoading(true);
      try {
        if (!supabase) {
          setPunchCards(generateMockPunchCards());
          return;
        }

        const { data, error: err } = await supabase
          .from('punch_cards')
          .select('*')
          .eq('user_id', userId);

        if (err) throw err;

        if (data && data.length > 0) {
          setPunchCards(data);
          setError(null);
        } else {
          setPunchCards(generateMockPunchCards());
        }
      } catch (err) {
        console.warn('Failed to fetch punch cards:', err);
        setPunchCards(generateMockPunchCards());
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };

    fetchPunchCards();
  }, [userId]);

  return { punchCards, loading, error };
}

/**
 * Fetch earned rewards for a customer
 */
export function useEarnedRewards(userId: string | null) {
  const [rewards, setRewards] = useState<EarnedReward[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!userId) {
      setRewards(generateMockEarnedRewards());
      return;
    }

    const fetchRewards = async () => {
      setLoading(true);
      try {
        if (!supabase) {
          setRewards(generateMockEarnedRewards());
          return;
        }

        const { data, error: err } = await supabase
          .from('earned_rewards')
          .select('*')
          .eq('user_id', userId)
          .order('issuedAt', { ascending: false });

        if (err) throw err;

        if (data && data.length > 0) {
          setRewards(data);
        } else {
          setRewards(generateMockEarnedRewards());
        }
      } catch (err) {
        console.warn('Failed to fetch earned rewards:', err);
        setRewards(generateMockEarnedRewards());
      } finally {
        setLoading(false);
      }
    };

    fetchRewards();
  }, [userId]);

  return { rewards, loading };
}

/**
 * Fetch punch programs for a specific business
 */
export function useRewardPrograms(businessId: string) {
  const [programs, setPrograms] = useState<RewardProgram[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!businessId) return;

    const fetchPrograms = async () => {
      setLoading(true);
      try {
        if (!supabase) {
          setPrograms([
            {
              id: 'prog-bab',
              businessId: 'bab',
              name: 'Barrel & Bean Loyalty',
              punchesRequired: 10,
              rewardDescription: 'Free 12oz drink',
              rewardValue: '$4.50',
              isActive: true,
              createdAt: '2026-01-01',
            },
          ]);
          return;
        }

        const { data, error: err } = await supabase
          .from('reward_programs')
          .select('*')
          .eq('business_id', businessId)
          .eq('is_active', true);

        if (err) throw err;
        setPrograms(data || []);
      } catch (err) {
        console.warn('Failed to fetch reward programs:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPrograms();
  }, [businessId]);

  return { programs, loading };
}

/**
 * Add punch to a card and check if reward earned
 */
export async function addPunchToCard(
  punchCardId: string,
  userId: string
): Promise<{ success: boolean; rewardEarned?: boolean; reward?: EarnedReward }> {
  try {
    if (!supabase) {
      return { success: true, rewardEarned: false };
    }

    const { data, error: err } = await supabase
      .from('punch_cards')
      .update({ current_progress: supabase.raw('current_progress + 1'), last_punched_at: new Date().toISOString() })
      .eq('id', punchCardId)
      .eq('user_id', userId)
      .select()
      .single();

    if (err) throw err;

    const rewardEarned = data.current_progress >= data.threshold;

    return { success: true, rewardEarned };
  } catch (err) {
    console.error('Failed to add punch:', err);
    return { success: false };
  }
}

/**
 * Mark reward as redeemed
 */
export async function redeemReward(rewardId: string, userId: string): Promise<boolean> {
  try {
    if (!supabase) return true;

    const { error: err } = await supabase
      .from('earned_rewards')
      .update({ redeemed_at: new Date().toISOString(), status: 'redeemed' })
      .eq('id', rewardId)
      .eq('user_id', userId);

    if (err) throw err;
    return true;
  } catch (err) {
    console.error('Failed to redeem reward:', err);
    return false;
  }
}
