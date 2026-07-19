// Merchant Portal Screens - Phase 4
import { useMerchantAnalytics, useMerchantRedemptions } from "../hooks/useMerchantData";

// Design tokens (same as App.jsx)
const C = { ink:"#1A1740", night:"#2D2A6E", dusk:"#4C46A8", amber:"#F59E0B", amberSoft:"#FEF3C7", emerald:"#10B981", emeraldSoft:"#D1FAE5", surface:"#F8F7FF", card:"#FFFFFF", slate:"#64748B", muted:"#E2E1F0", error:"#EF4444", errorSoft:"#FEE2E2", sim:"#7C3AED", simSoft:"#EDE9FE", white:"#FFFFFF" };
const card = { backgroundColor:C.card, borderRadius:16, padding:16, marginBottom:12 };
const primaryBtn = { backgroundColor:C.amber, color:C.ink, fontWeight:700, fontSize:15, padding:"12px 20px", borderRadius:999, border:"none", cursor:"pointer", width:"100%", fontFamily:"inherit" };

// Mock analytics data for demo
const MERCHANT_ANALYTICS_MOCK = {
  business_id: 'demo-business',
  total_redemptions: 247,
  total_amount_given: 1240.50,
  active_campaigns: 5,
  views_this_week: 1203,
  redeems_this_week: 45,
  conversion_rate: 3.7,
  roi_estimate: 2.4,
  top_performing_coupon: 'BOGO Coffee',
  customer_count: 156
};

function StatCard({ label, value, icon }) {
  return (
    <div style={{...card, textAlign: "center"}}>
      <div style={{fontSize: 32, marginBottom: 8}}>{icon}</div>
      <div style={{fontSize: 24, fontWeight: 700, color: C.ink, marginBottom: 4}}>{value}</div>
      <div style={{fontSize: 13, color: C.slate, fontWeight: 500}}>{label}</div>
    </div>
  );
}

export function MerchantAnalyticsScreen({ businessId, dispatch }) {
  const { analytics, loading } = useMerchantAnalytics(businessId);
  const { redemptions } = useMerchantRedemptions(businessId, 'week');

  const data = analytics || MERCHANT_ANALYTICS_MOCK;
  const redemptionsByDay = redemptions && redemptions.length > 0
    ? redemptions.reduce((acc, r) => {
        const day = new Date(r.created_at).toLocaleDateString();
        acc[day] = (acc[day] || 0) + 1;
        return acc;
      }, {})
    : {};

  return (
    <div style={{ padding: 16, paddingBottom: 100 }}>
      <h2 style={{fontSize: 24, fontWeight: 700, color: C.ink, marginBottom: 20}}>Analytics Dashboard</h2>

      {/* Key Metrics Row 1 */}
      <div style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16}}>
        <StatCard label="Total Redemptions" value={data.total_redemptions} icon="🎯" />
        <StatCard label="Amount Given" value={`$${data.total_amount_given?.toFixed(2) || '0.00'}`} icon="💰" />
      </div>

      {/* Key Metrics Row 2 */}
      <div style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16}}>
        <StatCard label="This Week" value={data.redeems_this_week} icon="📈" />
        <StatCard label="Conversion Rate" value={`${data.conversion_rate?.toFixed(1) || '0.0'}%`} icon="📊" />
      </div>

      {/* Performance Metrics */}
      <div style={{...card}}>
        <h3 style={{fontSize: 16, fontWeight: 700, color: C.ink, marginBottom: 12}}>Performance</h3>
        <div style={{display: "flex", justifyContent: "space-between", marginBottom: 12}}>
          <div>
            <div style={{fontSize: 12, color: C.slate, fontWeight: 500}}>Active Campaigns</div>
            <div style={{fontSize: 20, fontWeight: 700, color: C.amber}}>{data.active_campaigns}</div>
          </div>
          <div>
            <div style={{fontSize: 12, color: C.slate, fontWeight: 500}}>Customer Count</div>
            <div style={{fontSize: 20, fontWeight: 700, color: C.amber}}>{data.customer_count}</div>
          </div>
          <div>
            <div style={{fontSize: 12, color: C.slate, fontWeight: 500}}>ROI</div>
            <div style={{fontSize: 20, fontWeight: 700, color: C.amber}}>×{data.roi_estimate?.toFixed(1) || '0.0'}</div>
          </div>
        </div>
      </div>

      {/* Top Performing Coupon */}
      <div style={{...card}}>
        <h3 style={{fontSize: 16, fontWeight: 700, color: C.ink, marginBottom: 12}}>Top Performer</h3>
        <div style={{display: "flex", alignItems: "center", justifyContent: "space-between"}}>
          <div>
            <div style={{fontSize: 14, fontWeight: 600, color: C.ink}}>{data.top_performing_coupon}</div>
            <div style={{fontSize: 12, color: C.slate, marginTop: 4}}>Most redeemed offer</div>
          </div>
          <div style={{fontSize: 28}}>🏆</div>
        </div>
      </div>

      {/* Views This Week */}
      <div style={{...card}}>
        <h3 style={{fontSize: 16, fontWeight: 700, color: C.ink, marginBottom: 12}}>This Week Views</h3>
        <div style={{fontSize: 28, fontWeight: 700, color: C.amber}}>{data.views_this_week}</div>
        <div style={{fontSize: 12, color: C.slate, marginTop: 4}}>Profile views</div>
      </div>

      {loading && (
        <div style={{textAlign: "center", padding: 20, color: C.slate}}>Loading analytics...</div>
      )}
    </div>
  );
}

import { useMerchantCoupons } from "../hooks/useMerchantData";
import { useState } from "react";

const MERCHANT_COUPONS_MOCK = [
  { id: 'm1', businessId: 'demo', title: '20% OFF Coffee', offerType: 'percent', discountValue: '20% OFF', status: 'active', isLive: true, validDays: ['Mon','Tue','Wed','Thu','Fri'], expiryDate: '2026-07-31', views: 342, redeems: 28, roi: 2.1 },
  { id: 'm2', businessId: 'demo', title: 'BOGO Pastry', offerType: 'bogo', discountValue: 'BOGO', status: 'active', isLive: false, validDays: ['Sat','Sun'], expiryDate: '2026-08-15', views: 156, redeems: 12, roi: 1.8 },
  { id: 'm3', businessId: 'demo', title: 'Free Upgrade', offerType: 'freeItem', discountValue: 'FREE', status: 'paused', isLive: false, validDays: ['Wed'], expiryDate: '2026-07-25', views: 89, redeems: 0, roi: 0 },
];

function CouponListItem({ coupon }) {
  const statusColors = {
    active: { bg: C.emeraldSoft, color: '#065F46' },
    paused: { bg: C.amberSoft, color: '#78350F' },
    expired: { bg: C.errorSoft, color: '#991B1B' },
  };
  const statusStyle = statusColors[coupon.status] || statusColors.active;

  return (
    <div style={{...card, cursor: 'pointer', transition: 'all 0.2s'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: 12}}>
        <div style={{flex: 1}}>
          <div style={{fontSize: 15, fontWeight: 700, color: C.ink, marginBottom: 4}}>{coupon.title}</div>
          <div style={{fontSize: 13, color: C.slate}}>{coupon.offerType === 'percent' ? 'Discount' : coupon.offerType === 'bogo' ? 'Buy One Get One' : 'Free Item'}</div>
        </div>
        <div style={{fontSize: 20, fontWeight: 700, color: C.amber}}>{coupon.discountValue}</div>
      </div>

      <div style={{display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap'}}>
        <span style={{...badgeStyle('STATUS'), backgroundColor: statusStyle.bg, color: statusStyle.color, border: `1px solid ${statusStyle.color}33`}}>{coupon.status}</span>
        {coupon.isLive && <span style={{...badgeStyle('LIVE'), backgroundColor: '#FEE2E2', color: '#991B1B'}}>🔴 LIVE</span>}
      </div>

      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, fontSize: 12}}>
        <div><div style={{color: C.slate, marginBottom: 2}}>Views</div><div style={{fontWeight: 700, color: C.ink}}>{coupon.views}</div></div>
        <div><div style={{color: C.slate, marginBottom: 2}}>Redeems</div><div style={{fontWeight: 700, color: C.ink}}>{coupon.redeems}</div></div>
        <div><div style={{color: C.slate, marginBottom: 2}}>ROI</div><div style={{fontWeight: 700, color: C.ink}}>×{coupon.roi}</div></div>
      </div>

      <div style={{display: 'flex', gap: 8, marginTop: 12}}>
        <button style={{...secondaryBtn, flex: 1, fontSize: 12}}>Edit</button>
        <button style={{...secondaryBtn, flex: 1, fontSize: 12}}>Pause</button>
      </div>
    </div>
  );
}

function badgeStyle(type) {
  const map={'STATUS':{bg:C.amberSoft,color:"#78350F",border:"#FDE68A"},'LIVE':{bg:C.errorSoft,color:"#991B1B",border:"#FCA5A5"}};
  const t=map[type]||map.STATUS;
  return {backgroundColor:t.bg,color:t.color,border:`1px solid ${t.border}`,borderRadius:6,padding:"2px 8px",fontSize:11,fontWeight:600,display:"inline-flex",alignItems:"center",gap:4,whiteSpace:"nowrap"};
}

const secondaryBtn = { backgroundColor:"transparent", color:C.dusk, fontWeight:600, fontSize:14, padding:"8px 12px", borderRadius:999, border:`1px solid ${C.dusk}`, cursor:"pointer", width:"100%", fontFamily:"inherit" };

export function MerchantCouponsScreen({ businessId, dispatch }) {
  const { coupons, loading } = useMerchantCoupons(businessId, MERCHANT_COUPONS_MOCK);
  const [showCreateModal, setShowCreateModal] = useState(false);

  return (
    <div style={{ padding: 16, paddingBottom: 100 }}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20}}>
        <h2 style={{fontSize: 24, fontWeight: 700, color: C.ink}}>Coupon Manager</h2>
        <button onClick={() => setShowCreateModal(true)} style={{...primaryBtn, width: 'auto', padding: '10px 16px', fontSize: 14}}>+ New</button>
      </div>

      {loading ? (
        <div style={{textAlign: 'center', padding: 20, color: C.slate}}>Loading coupons...</div>
      ) : coupons.length === 0 ? (
        <div style={{...card, textAlign: 'center', color: C.slate}}>
          <div style={{fontSize: 32, marginBottom: 8}}>📭</div>
          <div>No coupons yet. Create one to get started!</div>
        </div>
      ) : (
        coupons.map(coupon => <CouponListItem key={coupon.id} coupon={coupon}/>)
      )}

      {showCreateModal && (
        <div style={{position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(26,23,64,0.5)', display: 'flex', alignItems: 'flex-end', zIndex: 50}}>
          <div style={{width: '100%', backgroundColor: C.white, borderRadius: '16px 16px 0 0', padding: 20, maxHeight: '80vh', overflow: 'auto'}}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20}}>
              <h3 style={{fontSize: 20, fontWeight: 700, color: C.ink}}>Create New Coupon</h3>
              <button onClick={() => setShowCreateModal(false)} style={{background: 'none', border: 'none', fontSize: 24, cursor: 'pointer'}}>✕</button>
            </div>
            <p style={{color: C.slate}}>Modal for creating new coupon. Coming in next phase...</p>
            <button onClick={() => setShowCreateModal(false)} style={{...primaryBtn, marginTop: 20}}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}

import { useState } from "react";
import { useValidateRedemptionCode } from "../hooks/useMerchantData";

export function MerchantValidatorScreen({ businessId, dispatch }) {
  const [code, setCode] = useState('');
  const [validatedRedemption, setValidatedRedemption] = useState(null);
  const [validationError, setValidationError] = useState(null);
  const { validateCode, loading } = useValidateRedemptionCode();
  const [recentValidations, setRecentValidations] = useState([
    { code: 'DEAL-1721234567890-ABC1', customer: 'Sarah M.', coupon: '20% OFF Coffee', time: '5 min ago', status: 'validated' },
    { code: 'DEAL-1721234567891-XYZ2', customer: 'Marcus T.', coupon: 'BOGO Pastry', time: '12 min ago', status: 'validated' },
    { code: 'DEAL-1721234567892-DEF3', customer: 'Priya K.', coupon: 'Free Upgrade', time: '28 min ago', status: 'redeemed' },
  ]);

  const handleValidateCode = async () => {
    if (!code.trim()) {
      setValidationError('Enter a code to validate');
      return;
    }

    try {
      const result = await validateCode(businessId, code);
      if (result) {
        setValidatedRedemption(result);
        setValidationError(null);

        // Add to recent validations
        setRecentValidations([
          { code: result.redemption_code, customer: 'Customer', coupon: 'Offer', time: 'Just now', status: result.status },
          ...recentValidations.slice(0, 9)
        ]);

        setCode('');
        setTimeout(() => setValidatedRedemption(null), 5000);
      }
    } catch (err) {
      setValidationError('Code not found or invalid');
      setValidatedRedemption(null);
    }
  };

  return (
    <div style={{ padding: 16, paddingBottom: 100 }}>
      <h2 style={{fontSize: 24, fontWeight: 700, color: C.ink, marginBottom: 20}}>Validate Redemptions</h2>

      {/* Validation Input */}
      <div style={{...card, marginBottom: 20}}>
        <label style={{display: 'block', fontSize: 13, fontWeight: 600, color: C.slate, marginBottom: 8}}>Enter Redemption Code</label>
        <div style={{display: 'flex', gap: 8}}>
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleValidateCode()}
            placeholder="DEAL-..."
            style={{flex: 1, padding: '12px 16px', borderRadius: 999, border: `1px solid ${C.muted}`, fontSize: 14, fontFamily: 'inherit'}}
          />
          <button
            onClick={handleValidateCode}
            disabled={loading}
            style={{...primaryBtn, width: 'auto', padding: '12px 20px', opacity: loading ? 0.6 : 1}}
          >
            {loading ? 'Validating...' : 'Validate'}
          </button>
        </div>

        {validationError && (
          <div style={{marginTop: 12, padding: 12, backgroundColor: C.errorSoft, color: '#991B1B', borderRadius: 8, fontSize: 13}}>
            {validationError}
          </div>
        )}
      </div>

      {/* Validation Result */}
      {validatedRedemption && (
        <div style={{...card, backgroundColor: C.emeraldSoft, border: `2px solid ${C.emerald}`, marginBottom: 20}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12}}>
            <div style={{fontSize: 32}}>✓</div>
            <div>
              <div style={{fontSize: 16, fontWeight: 700, color: C.emerald}}>Valid Redemption</div>
              <div style={{fontSize: 12, color: '#065F46'}}>Code verified successfully</div>
            </div>
          </div>
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, fontSize: 12}}>
            <div><div style={{color: '#065F46', marginBottom: 2}}>Status</div><div style={{fontWeight: 700, color: C.emerald}}>{validatedRedemption.status}</div></div>
            <div><div style={{color: '#065F46', marginBottom: 2}}>Amount</div><div style={{fontWeight: 700, color: C.emerald}}>${validatedRedemption.amount_saved || '0.00'}</div></div>
          </div>
        </div>
      )}

      {/* Quick Stats */}
      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20}}>
        <div style={{...card}}>
          <div style={{fontSize: 12, color: C.slate, fontWeight: 500, marginBottom: 4}}>Validations Today</div>
          <div style={{fontSize: 24, fontWeight: 700, color: C.amber}}>47</div>
        </div>
        <div style={{...card}}>
          <div style={{fontSize: 12, color: C.slate, fontWeight: 500, marginBottom: 4}}>Success Rate</div>
          <div style={{fontSize: 24, fontWeight: 700, color: C.emerald}}>98.9%</div>
        </div>
      </div>

      {/* Recent Validations */}
      <h3 style={{fontSize: 15, fontWeight: 700, color: C.ink, marginBottom: 12}}>Recent Activity</h3>
      {recentValidations.map((item, i) => (
        <div key={i} style={{...card, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <div>
            <div style={{fontSize: 13, fontWeight: 600, color: C.ink}}>{item.code.substring(0, 20)}...</div>
            <div style={{fontSize: 12, color: C.slate, marginTop: 2}}>{item.customer} · {item.coupon}</div>
          </div>
          <div style={{textAlign: 'right'}}>
            <div style={{fontSize: 11, color: C.slate}}>{item.time}</div>
            <div style={{fontSize: 11, fontWeight: 600, color: item.status === 'validated' ? C.emerald : C.amber, marginTop: 2}}>
              {item.status === 'validated' ? '✓ Validated' : '✓ Redeemed'}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

import { useMerchantReviews } from "../hooks/useMerchantData";
import { useState } from "react";

const MERCHANT_REVIEWS_MOCK = [
  { id: 'r1', authorName: 'Sarah M.', rating: 5, text: 'Great coffee and fast service! The mocha was amazing. Coupon worked perfectly.', tags: ['Easy redemption','Friendly staff'], time: '2 days ago', businessReply: null },
  { id: 'r2', authorName: 'Marcus T.', rating: 4, text: 'Love this spot. The 20% off made it even better. Only wish the line wasn\'t so long on Fridays.', tags: ['Great value','Terms were clear'], time: '5 days ago', businessReply: 'Thanks Marcus! We\'re adding a second register on Fridays starting next month.' },
  { id: 'r3', authorName: 'Priya K.', rating: 3, text: 'Coffee was good but the cashier didn\'t know about the DealZone offer at first.', tags: ['Coupon issue','Great value'], time: '1 week ago', businessReply: 'Thanks for the honest feedback! We\'ve trained all staff on DealZone scanning.' },
];

function ReviewCard({ review, onReply }) {
  const ratingEmoji = ['😞', '😕', '😐', '🙂', '😄'][review.rating - 1];

  return (
    <div style={{...card}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: 12}}>
        <div>
          <div style={{display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4}}>
            <span style={{fontSize: 24}}>{ratingEmoji}</span>
            <div>
              <div style={{fontSize: 14, fontWeight: 700, color: C.ink}}>{review.authorName}</div>
              <div style={{fontSize: 11, color: C.slate}}>{review.time}</div>
            </div>
          </div>
        </div>
        <div style={{display: 'flex', gap: 2}}>
          {[...Array(review.rating)].map((_, i) => <span key={i} style={{fontSize: 14}}>⭐</span>)}
        </div>
      </div>

      <div style={{fontSize: 13, color: C.ink, lineHeight: '1.5', marginBottom: 12}}>{review.text}</div>

      {review.tags && review.tags.length > 0 && (
        <div style={{display: 'flex', gap: 6, marginBottom: 12, flexWrap: 'wrap'}}>
          {review.tags.map((tag, i) => (
            <span key={i} style={{fontSize: 11, backgroundColor: C.muted, color: C.slate, padding: '4px 8px', borderRadius: 4, fontWeight: 500}}>
              {tag}
            </span>
          ))}
        </div>
      )}

      {review.businessReply && (
        <div style={{backgroundColor: C.amberSoft, padding: 12, borderRadius: 8, marginBottom: 12, borderLeft: `3px solid ${C.amber}`}}>
          <div style={{fontSize: 11, fontWeight: 700, color: C.amber, marginBottom: 4}}>Your Reply</div>
          <div style={{fontSize: 12, color: '#78350F', lineHeight: '1.4'}}>{review.businessReply}</div>
        </div>
      )}

      {!review.businessReply && (
        <button onClick={() => onReply(review.id)} style={{...secondaryBtn, fontSize: 12}}>
          💬 Reply
        </button>
      )}
    </div>
  );
}

export function MerchantReviewsScreen({ businessId, dispatch }) {
  const { reviews, loading } = useMerchantReviews(businessId);
  const [replyingToId, setReplyingToId] = useState(null);
  const [replyText, setReplyText] = useState('');
  const [sortBy, setSortBy] = useState('recent');

  const displayReviews = reviews && reviews.length > 0 ? reviews : MERCHANT_REVIEWS_MOCK;
  const sortedReviews = displayReviews.sort((a, b) => {
    if (sortBy === 'recent') return 0; // Already sorted by default
    if (sortBy === 'rating-high') return b.rating - a.rating;
    if (sortBy === 'rating-low') return a.rating - b.rating;
    return 0;
  });

  const avgRating = displayReviews.length > 0
    ? (displayReviews.reduce((sum, r) => sum + r.rating, 0) / displayReviews.length).toFixed(1)
    : '0.0';

  return (
    <div style={{ padding: 16, paddingBottom: 100 }}>
      <h2 style={{fontSize: 24, fontWeight: 700, color: C.ink, marginBottom: 20}}>Reviews</h2>

      {/* Stats */}
      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20}}>
        <div style={{...card}}>
          <div style={{fontSize: 12, color: C.slate, fontWeight: 500, marginBottom: 4}}>Average Rating</div>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 8}}>
            <div style={{fontSize: 24, fontWeight: 700, color: C.amber}}>{avgRating}</div>
            <div style={{fontSize: 12, color: C.slate}}>⭐</div>
          </div>
        </div>
        <div style={{...card}}>
          <div style={{fontSize: 12, color: C.slate, fontWeight: 500, marginBottom: 4}}>Total Reviews</div>
          <div style={{fontSize: 24, fontWeight: 700, color: C.ink}}>{displayReviews.length}</div>
        </div>
      </div>

      {/* Sort Filter */}
      <div style={{marginBottom: 16}}>
        <label style={{fontSize: 12, fontWeight: 600, color: C.slate}}>Sort by:</label>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          style={{width: '100%', padding: '8px 12px', marginTop: 6, borderRadius: 8, border: `1px solid ${C.muted}`, fontSize: 13, fontFamily: 'inherit'}}
        >
          <option value="recent">Most Recent</option>
          <option value="rating-high">Highest Rated</option>
          <option value="rating-low">Lowest Rated</option>
        </select>
      </div>

      {/* Reviews List */}
      {loading ? (
        <div style={{textAlign: 'center', padding: 20, color: C.slate}}>Loading reviews...</div>
      ) : sortedReviews.length === 0 ? (
        <div style={{...card, textAlign: 'center', color: C.slate}}>
          <div style={{fontSize: 32, marginBottom: 8}}>📭</div>
          <div>No reviews yet. Keep up the great work!</div>
        </div>
      ) : (
        sortedReviews.map(review => (
          <div key={review.id}>
            <ReviewCard review={review} onReply={() => setReplyingToId(review.id)} />
          </div>
        ))
      )}

      {/* Reply Modal */}
      {replyingToId && (
        <div style={{position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(26,23,64,0.5)', display: 'flex', alignItems: 'flex-end', zIndex: 50}}>
          <div style={{width: '100%', backgroundColor: C.white, borderRadius: '16px 16px 0 0', padding: 20, maxHeight: '80vh', overflow: 'auto'}}>
            <h3 style={{fontSize: 18, fontWeight: 700, color: C.ink, marginBottom: 16}}>Reply to Review</h3>
            <textarea
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              placeholder="Write your reply..."
              style={{width: '100%', minHeight: 120, padding: 12, borderRadius: 8, border: `1px solid ${C.muted}`, fontSize: 14, fontFamily: 'inherit', marginBottom: 12, resize: 'vertical'}}
            />
            <div style={{display: 'flex', gap: 8}}>
              <button onClick={() => {setReplyingToId(null); setReplyText('');}} style={{...secondaryBtn, flex: 1}}>Cancel</button>
              <button onClick={() => {setReplyingToId(null); setReplyText('');}} style={{...primaryBtn, flex: 1}}>Send Reply</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

import { useState } from "react";
import { signOut } from "../services/api";

export function MerchantSettingsScreen({ businessId, state, dispatch }) {
  const [editMode, setEditMode] = useState(false);
  const [businessName, setBusinessName] = useState(state.merchantProfile?.name || 'Your Business');
  const [businessEmail, setBusinessEmail] = useState(state.user?.email || 'business@example.com');

  const handleLogout = async () => {
    try {
      await signOut();
      dispatch({ type: "SIGN_OUT" });
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  return (
    <div style={{ padding: 16, paddingBottom: 100 }}>
      <h2 style={{fontSize: 24, fontWeight: 700, color: C.ink, marginBottom: 20}}>Business Settings</h2>

      {/* Business Info Section */}
      <div style={{...card, marginBottom: 20}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16}}>
          <h3 style={{fontSize: 16, fontWeight: 700, color: C.ink}}>Business Information</h3>
          {!editMode && <button onClick={() => setEditMode(true)} style={{...secondaryBtn, width: 'auto', fontSize: 12, padding: '6px 12px'}}>Edit</button>}
        </div>

        {editMode ? (
          <div>
            <div style={{marginBottom: 16}}>
              <label style={{display: 'block', fontSize: 12, fontWeight: 600, color: C.slate, marginBottom: 6}}>Business Name</label>
              <input
                type="text"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                style={{width: '100%', padding: '10px 12px', borderRadius: 8, border: `1px solid ${C.muted}`, fontSize: 14, fontFamily: 'inherit'}}
              />
            </div>

            <div style={{marginBottom: 16}}>
              <label style={{display: 'block', fontSize: 12, fontWeight: 600, color: C.slate, marginBottom: 6}}>Email</label>
              <input
                type="email"
                value={businessEmail}
                onChange={(e) => setBusinessEmail(e.target.value)}
                style={{width: '100%', padding: '10px 12px', borderRadius: 8, border: `1px solid ${C.muted}`, fontSize: 14, fontFamily: 'inherit'}}
              />
            </div>

            <div style={{display: 'flex', gap: 8}}>
              <button onClick={() => setEditMode(false)} style={{...secondaryBtn, flex: 1}}>Cancel</button>
              <button onClick={() => setEditMode(false)} style={{...primaryBtn, flex: 1}}>Save Changes</button>
            </div>
          </div>
        ) : (
          <div>
            <div style={{marginBottom: 12}}>
              <div style={{fontSize: 12, color: C.slate, fontWeight: 500, marginBottom: 4}}>Business Name</div>
              <div style={{fontSize: 15, fontWeight: 600, color: C.ink}}>{businessName}</div>
            </div>
            <div>
              <div style={{fontSize: 12, color: C.slate, fontWeight: 500, marginBottom: 4}}>Email</div>
              <div style={{fontSize: 15, fontWeight: 600, color: C.ink}}>{businessEmail}</div>
            </div>
          </div>
        )}
      </div>

      {/* Account Section */}
      <div style={{...card, marginBottom: 20}}>
        <h3 style={{fontSize: 16, fontWeight: 700, color: C.ink, marginBottom: 16}}>Account</h3>

        <div style={{marginBottom: 12}}>
          <div style={{fontSize: 12, color: C.slate, fontWeight: 500, marginBottom: 4}}>Merchant Tier</div>
          <div style={{fontSize: 14, fontWeight: 600, color: C.amber}}>✨ Premium Partner</div>
        </div>

        <div style={{marginBottom: 12}}>
          <div style={{fontSize: 12, color: C.slate, fontWeight: 500, marginBottom: 4}}>Member Since</div>
          <div style={{fontSize: 14, fontWeight: 600, color: C.ink}}>March 2024</div>
        </div>

        <div style={{marginBottom: 16, padding: 12, backgroundColor: C.amberSoft, borderRadius: 8}}>
          <div style={{fontSize: 12, color: '#78350F', fontWeight: 600}}>Account Status: Active ✓</div>
        </div>

        <button style={{...primaryBtn}}>Change Password</button>
      </div>

      {/* Help & Support */}
      <div style={{...card, marginBottom: 20}}>
        <h3 style={{fontSize: 16, fontWeight: 700, color: C.ink, marginBottom: 16}}>Help & Support</h3>

        <button style={{...secondaryBtn, marginBottom: 8}}>📖 View Documentation</button>
        <button style={{...secondaryBtn, marginBottom: 8}}>💬 Contact Support</button>
        <button style={{...secondaryBtn}}>📞 Schedule a Call</button>
      </div>

      {/* Danger Zone */}
      <div style={{...card, borderTop: `2px solid ${C.error}`, borderTopRightRadius: 0, borderTopLeftRadius: 0}}>
        <h3 style={{fontSize: 16, fontWeight: 700, color: C.error, marginBottom: 12}}>Danger Zone</h3>

        <div style={{marginBottom: 12}}>
          <p style={{fontSize: 12, color: C.slate, marginBottom: 12}}>Signing out will log you out of the merchant portal. You can sign back in anytime.</p>
          <button onClick={handleLogout} style={{...secondaryBtn, color: C.error, borderColor: C.error}}>
            🚪 Sign Out
          </button>
        </div>
      </div>

      {/* App Version */}
      <div style={{textAlign: 'center', paddingTop: 20, color: C.slate, fontSize: 11}}>
        <p>DealZone Merchant Portal v1.0.0</p>
      </div>
    </div>
  );
}
