import { useState } from 'react';
import { usePunchCards, useEarnedRewards } from '../hooks/usePunchCards';

const C = { ink: '#1A1740', night: '#2D2A6E', dusk: '#4C46A8', amber: '#F59E0B', amberSoft: '#FEF3C7', emerald: '#10B981', emeraldSoft: '#D1FAE5', surface: '#F8F7FF', card: '#FFFFFF', slate: '#64748B', muted: '#E2E1F0', error: '#EF4444', errorSoft: '#FEE2E2' };

const metricCard = { backgroundColor: C.card, borderRadius: 12, padding: 16, marginBottom: 12, border: `1px solid ${C.muted}` };
const primaryBtn = { backgroundColor: C.amber, color: C.ink, fontWeight: 700, fontSize: 15, padding: '12px 20px', borderRadius: 999, border: 'none', cursor: 'pointer', width: '100%', fontFamily: 'inherit' };

/**
 * Main Rewards Screen - Shows punch cards and earned rewards
 */
export function RewardsScreen({ state, dispatch }) {
  const userId = state.user?.id || state.user?.email;
  const { punchCards } = usePunchCards(userId);
  const { rewards } = useEarnedRewards(userId);

  const activeRewards = rewards.filter(r => r.status === 'available');
  const completedCards = punchCards.filter(c => c.isCompleted);
  const inProgressCards = punchCards.filter(c => !c.isCompleted);

  return (
    <div style={{ paddingBottom: 100 }}>
      {/* Header */}
      <div style={{ backgroundColor: C.night, padding: '16px', position: 'sticky', top: 0, zIndex: 30 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ fontSize: 24, fontWeight: 800, color: C.card, margin: 0, fontFamily: "'DM Sans',sans-serif" }}>🎁 Rewards</h2>
        </div>
      </div>

      <div style={{ padding: 16 }}>
        {/* Stats Overview */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12, marginBottom: 20 }}>
          <div style={{ ...metricCard, marginBottom: 0 }}>
            <div style={{ fontSize: 28, fontWeight: 800, color: C.emerald, fontFamily: "'DM Sans',sans-serif" }}>
              {inProgressCards.length}
            </div>
            <div style={{ fontSize: 12, color: C.slate, marginTop: 4 }}>In Progress</div>
          </div>
          <div style={{ ...metricCard, marginBottom: 0 }}>
            <div style={{ fontSize: 28, fontWeight: 800, color: C.amber, fontFamily: "'DM Sans',sans-serif" }}>
              {activeRewards.length}
            </div>
            <div style={{ fontSize: 12, color: C.slate, marginTop: 4 }}>Ready to Redeem</div>
          </div>
        </div>

        {/* Earned Rewards - Ready to Redeem */}
        {activeRewards.length > 0 && (
          <div style={{ marginBottom: 24 }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: C.night, marginBottom: 12 }}>✨ Ready to Redeem</h3>
            {activeRewards.map(reward => (
              <div key={reward.id} style={{ ...metricCard, marginBottom: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, color: C.night, marginBottom: 4, fontSize: 14 }}>
                      {reward.description}
                    </div>
                    <div style={{ fontSize: 12, color: C.slate }}>
                      Expires {new Date(reward.expiresAt).toLocaleDateString()}
                    </div>
                  </div>
                  <div style={{ fontSize: 20 }}>🎉</div>
                </div>
                <button
                  onClick={() => dispatch({ type: 'REDEEM_REWARD', rewardId: reward.id })}
                  style={{ ...primaryBtn, fontSize: 14, padding: '10px 16px' }}
                >
                  Show Code
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Punch Cards - In Progress */}
        <div style={{ marginBottom: 24 }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, color: C.night, marginBottom: 12 }}>
            {inProgressCards.length > 0 ? '🎟️ Loyalty Cards' : 'No Active Loyalty Cards'}
          </h3>
          {inProgressCards.length > 0 ? (
            inProgressCards.map(card => (
              <div
                key={card.id}
                onClick={() => dispatch({ type: 'VIEW_PUNCH_CARD', punchCardId: card.id })}
                style={{
                  ...metricCard,
                  marginBottom: 10,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
              >
                <div style={{ marginBottom: 12 }}>
                  <div style={{ fontWeight: 700, color: C.night, marginBottom: 4, fontSize: 15 }}>
                    {card.rewardDescription}
                  </div>
                  <div style={{ fontSize: 12, color: C.slate }}>
                    {card.currentProgress} of {card.threshold} punches
                  </div>
                </div>
                {/* Progress Bar */}
                <div style={{ height: 8, backgroundColor: C.muted, borderRadius: 999, overflow: 'hidden' }}>
                  <div
                    style={{
                      height: '100%',
                      width: `${(card.currentProgress / card.threshold) * 100}%`,
                      background: `linear-gradient(90deg, ${C.dusk}, ${C.amber})`,
                      borderRadius: 999,
                      transition: 'width 0.3s ease',
                    }}
                  />
                </div>
                {/* Info */}
                <div style={{ fontSize: 11, color: C.slate, marginTop: 8, display: 'flex', justifyContent: 'space-between' }}>
                  <span>{card.threshold - card.currentProgress} punch{card.threshold - card.currentProgress === 1 ? '' : 'es'} away</span>
                  <span>→</span>
                </div>
              </div>
            ))
          ) : (
            <div style={{ ...metricCard, textAlign: 'center', color: C.slate }}>
              Start redeeming coupons to earn punches!
            </div>
          )}
        </div>

        {/* Completed Cards */}
        {completedCards.length > 0 && (
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: C.night, marginBottom: 12 }}>✅ Completed Cards</h3>
            {completedCards.map(card => (
              <div key={card.id} style={{ ...metricCard, marginBottom: 10, opacity: 0.7 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontWeight: 700, color: C.night, fontSize: 14 }}>
                      {card.rewardDescription}
                    </div>
                    <div style={{ fontSize: 12, color: C.slate, marginTop: 4 }}>
                      Earned {new Date(card.earnedDate).toLocaleDateString()}
                    </div>
                  </div>
                  <div style={{ fontSize: 24 }}>🏆</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Punch Card Detail Screen
 */
export function PunchCardDetailScreen({ punchCardId, state, dispatch }) {
  const userId = state.user?.id || state.user?.email;
  const { punchCards } = usePunchCards(userId);
  const card = punchCards.find(c => c.id === punchCardId);

  if (!card) return null;

  const progressPercent = (card.currentProgress / card.threshold) * 100;
  const punchesLeft = card.threshold - card.currentProgress;

  return (
    <div style={{ paddingBottom: 80 }}>
      {/* Header */}
      <div style={{ backgroundColor: C.night, padding: '12px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, zIndex: 30 }}>
        <button onClick={() => dispatch({ type: 'GO_BACK' })} style={{ background: 'none', border: 'none', color: C.card, fontSize: 20, cursor: 'pointer' }}>
          ←
        </button>
        <h3 style={{ color: C.card, fontWeight: 700, fontSize: 15, margin: 0 }}>Loyalty Card</h3>
        <div style={{ width: 20 }} />
      </div>

      <div style={{ padding: 16 }}>
        {/* Visual Progress */}
        <div style={{ ...metricCard, marginBottom: 20, textAlign: 'center' }}>
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 60, fontWeight: 800, color: C.amber, fontFamily: "'DM Sans',sans-serif" }}>
              {card.currentProgress}
            </div>
            <div style={{ fontSize: 14, color: C.slate, marginTop: 4 }}>
              of {card.threshold} punches
            </div>
          </div>

          {/* Progress Ring */}
          <svg width={200} height={200} viewBox="0 0 200 200" style={{ marginBottom: 16 }}>
            {/* Background circle */}
            <circle cx={100} cy={100} r={90} fill="none" stroke={C.muted} strokeWidth={8} />
            {/* Progress circle */}
            <circle
              cx={100}
              cy={100}
              r={90}
              fill="none"
              stroke={C.amber}
              strokeWidth={8}
              strokeDasharray={`${(2 * Math.PI * 90 * progressPercent) / 100} ${2 * Math.PI * 90}`}
              strokeLinecap="round"
              transform="rotate(-90 100 100)"
              style={{ transition: 'stroke-dasharray 0.5s ease' }}
            />
            {/* Center text */}
            <text x={100} y={105} textAnchor="middle" fontSize={32} fontWeight={800} fill={C.night} fontFamily="'DM Sans',sans-serif">
              {Math.round(progressPercent)}%
            </text>
          </svg>

          {card.currentProgress >= card.threshold ? (
            <div style={{ backgroundColor: C.emeraldSoft, color: C.emerald, padding: 12, borderRadius: 8, fontWeight: 700, fontSize: 14 }}>
              🎉 Reward Earned!
            </div>
          ) : (
            <div style={{ color: C.slate, fontSize: 14, fontWeight: 600 }}>
              {punchesLeft} punch{punchesLeft === 1 ? '' : 'es'} to reward
            </div>
          )}
        </div>

        {/* Reward Info */}
        <div style={{ ...metricCard, marginBottom: 20 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: C.slate, textTransform: 'uppercase', marginBottom: 8 }}>
            Your Reward
          </div>
          <div style={{ fontSize: 18, fontWeight: 800, color: C.night, marginBottom: 12, fontFamily: "'DM Sans',sans-serif" }}>
            {card.rewardDescription}
          </div>
          <button style={{ ...primaryBtn }}>
            Learn More
          </button>
        </div>

        {/* How It Works */}
        <div style={{ ...metricCard, marginBottom: 20 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: C.slate, textTransform: 'uppercase', marginBottom: 12 }}>
            How Punches Work
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[
              { emoji: '🛍️', title: 'Redeem a deal', desc: 'Use a coupon at this business' },
              { emoji: '🎟️', title: 'Get a punch', desc: 'One punch per redemption' },
              { emoji: '🏆', title: 'Earn reward', desc: `Complete ${card.threshold} punches for a free reward` },
            ].map((step, i) => (
              <div key={i} style={{ display: 'flex', gap: 12 }}>
                <div style={{ fontSize: 24 }}>{step.emoji}</div>
                <div>
                  <div style={{ fontWeight: 700, color: C.night, fontSize: 13 }}>{step.title}</div>
                  <div style={{ fontSize: 12, color: C.slate }}>{step.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Punches */}
        {card.lastPunchedAt && (
          <div style={{ ...metricCard }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: C.slate, textTransform: 'uppercase', marginBottom: 8 }}>
              Last Punch
            </div>
            <div style={{ fontSize: 14, color: C.night }}>
              {new Date(card.lastPunchedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Reward Redemption Screen - Show barcode/code
 */
export function RedeemRewardScreen({ rewardId, dispatch }) {
  const [redeemed, setRedeemed] = useState(false);

  // Generate a visual barcode from the code
  function generateBarcodeVisual(code) {
    const chars = code.split('');
    return (
      <svg width="280" height="100" viewBox="0 0 280 100" xmlns="http://www.w3.org/2000/svg">
        <rect width="280" height="100" fill="white" />
        {chars.map((char, i) => {
          const barWidth = 3;
          const x = 20 + i * barWidth;
          const height = 60 + (char.charCodeAt(0) % 30);
          return <rect key={i} x={x} y={20} width={barWidth} height={height} fill={C.ink} />;
        })}
        <text x="140" y="90" textAnchor="middle" fontSize="14" fontWeight="600" fill={C.ink} fontFamily="monospace">
          {code}
        </text>
      </svg>
    );
  }

  return (
    <div style={{ paddingBottom: 80 }}>
      {/* Header */}
      <div style={{ backgroundColor: C.night, padding: '12px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, zIndex: 30 }}>
        <button onClick={() => dispatch({ type: 'GO_BACK' })} style={{ background: 'none', border: 'none', color: C.card, fontSize: 20, cursor: 'pointer' }}>
          ←
        </button>
        <h3 style={{ color: C.card, fontWeight: 700, fontSize: 15, margin: 0 }}>Redeem Reward</h3>
        <div style={{ width: 20 }} />
      </div>

      <div style={{ padding: 16 }}>
        {!redeemed ? (
          <>
            {/* Reward Code */}
            <div style={{ ...metricCard, marginBottom: 20, textAlign: 'center' }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: C.slate, textTransform: 'uppercase', marginBottom: 12 }}>
                Show this code to the business
              </div>
              {generateBarcodeVisual(rewardId)}
              <div style={{ fontSize: 13, fontWeight: 700, color: C.night, marginTop: 12, fontFamily: 'monospace', letterSpacing: 2 }}>
                {rewardId}
              </div>
            </div>

            {/* Instructions */}
            <div style={{ ...metricCard, marginBottom: 20, backgroundColor: C.amberSoft }}>
              <div style={{ fontSize: 13, color: '#78350F', fontWeight: 600, marginBottom: 8 }}>
                📍 How to redeem
              </div>
              <div style={{ fontSize: 13, color: '#78350F', lineHeight: 1.5 }}>
                1. Show this code to the staff
                <br />
                2. They'll scan or verify it
                <br />
                3. Enjoy your reward!
              </div>
            </div>

            {/* Actions */}
            <button
              onClick={() => setRedeemed(true)}
              style={{ ...primaryBtn, marginBottom: 10 }}
            >
              I've Redeemed It
            </button>
            <button
              onClick={() => dispatch({ type: 'GO_BACK' })}
              style={{ ...primaryBtn, backgroundColor: C.muted, color: C.ink }}
            >
              Back
            </button>
          </>
        ) : (
          <div style={{ textAlign: 'center', paddingTop: 60 }}>
            <div style={{ fontSize: 72, marginBottom: 16 }}>✅</div>
            <div style={{ fontSize: 24, fontWeight: 800, color: C.emerald, marginBottom: 8, fontFamily: "'DM Sans',sans-serif" }}>
              Reward Redeemed!
            </div>
            <div style={{ fontSize: 14, color: C.slate, marginBottom: 32 }}>
              Thanks for your loyalty!
            </div>
            <button
              onClick={() => dispatch({ type: 'GO_BACK' })}
              style={{ ...primaryBtn }}
            >
              Back to Rewards
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
