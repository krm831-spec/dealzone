// Admin Portal Screens - Phase 8
import { useState } from "react";
import { signOut } from "../services/api";

// Design tokens (same as App.jsx)
const C = { ink:"#1A1740", night:"#2D2A6E", dusk:"#4C46A8", amber:"#F59E0B", amberSoft:"#FEF3C7", emerald:"#10B981", emeraldSoft:"#D1FAE5", surface:"#F8F7FF", card:"#FFFFFF", slate:"#64748B", muted:"#E2E1F0", error:"#EF4444", errorSoft:"#FEE2E2", sim:"#7C3AED", simSoft:"#EDE9FE", white:"#FFFFFF" };
const card = { backgroundColor:C.card, borderRadius:16, padding:16, marginBottom:12 };
const primaryBtn = { backgroundColor:C.amber, color:C.ink, fontWeight:700, fontSize:15, padding:"12px 20px", borderRadius:999, border:"none", cursor:"pointer", width:"100%", fontFamily:"inherit" };
const secondaryBtn = { backgroundColor:"transparent", color:C.dusk, fontWeight:600, fontSize:14, padding:"8px 12px", borderRadius:999, border:`1px solid ${C.dusk}`, cursor:"pointer", width:"100%", fontFamily:"inherit" };

// Admin mock data
const ADMIN_USERS_MOCK = [
  { id: 'u1', email: 'sarah@dealzone.local', name: 'Sarah Martinez', role: 'customer', joinDate: '2026-03-15', status: 'active', verified: true, savedCount: 12 },
  { id: 'u2', email: 'marcus@dealzone.local', name: 'Marcus Thompson', role: 'customer', joinDate: '2026-04-22', status: 'active', verified: true, savedCount: 8 },
  { id: 'u3', email: 'priya@dealzone.local', name: 'Priya Kapoor', role: 'customer', joinDate: '2026-05-10', status: 'banned', verified: true, savedCount: 5 },
  { id: 'u4', email: 'owner1@bakery.local', name: 'Alex Johnson', role: 'merchant', joinDate: '2026-02-05', status: 'active', verified: true, savedCount: 0 },
  { id: 'u5', email: 'owner2@gym.local', name: 'Jordan Chen', role: 'merchant', joinDate: '2026-03-18', status: 'active', verified: true, savedCount: 0 },
];

const ADMIN_BUSINESSES_MOCK = [
  { id: 'b1', name: 'Barrel & Bean Coffee', owner: 'Alex Johnson', category: 'Coffee', verified: true, rating: 4.8, reviews: 342, status: 'active' },
  { id: 'b2', name: 'Verde Kitchen', owner: 'Jordan Chen', category: 'Healthy', verified: true, rating: 4.6, reviews: 124, status: 'active' },
  { id: 'b3', name: 'Style & Cut Salon', owner: 'Morgan Lee', category: 'Beauty', verified: false, rating: 3.5, reviews: 67, status: 'pending' },
  { id: 'b4', name: 'FitnessPro Gym', owner: 'Casey Wong', category: 'Fitness', verified: true, rating: 3.2, reviews: 42, status: 'active' },
];

const ADMIN_ANALYTICS_MOCK = {
  totalUsers: 2847,
  activeUsers: 1203,
  totalRedemptions: 8956,
  totalRevenue: 47230,
  weeklyTrend: [
    { day: 'Mon', redemptions: 1245, revenue: 6230 },
    { day: 'Tue', redemptions: 1890, revenue: 9450 },
    { day: 'Wed', redemptions: 1456, revenue: 7280 },
    { day: 'Thu', redemptions: 1678, revenue: 8390 },
    { day: 'Fri', redemptions: 2234, revenue: 11170 },
    { day: 'Sat', redemptions: 1895, redemptions: 9475 },
    { day: 'Sun', redemptions: 1038, revenue: 5195 }
  ]
};

// ────── ADMIN DASHBOARD ──────────────────────────────────────

function StatCard({ label, value, icon, color = C.dusk }) {
  return (
    <div style={{...card, textAlign: 'center'}}>
      <div style={{fontSize: 32, marginBottom: 8}}>{icon}</div>
      <div style={{fontSize: 24, fontWeight: 700, color, marginBottom: 4}}>{value}</div>
      <div style={{fontSize: 13, color: C.slate, fontWeight: 500}}>{label}</div>
    </div>
  );
}

export function AdminDashboardScreen({ dispatch }) {
  const analytics = ADMIN_ANALYTICS_MOCK;

  return (
    <div style={{ padding: 16, paddingBottom: 100 }}>
      <h2 style={{fontSize: 24, fontWeight: 700, color: C.ink, marginBottom: 20}}>Platform Dashboard</h2>

      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20}}>
        <StatCard label="Total Users" value={analytics.totalUsers} icon="👥" color={C.dusk} />
        <StatCard label="Active Today" value={analytics.activeUsers} icon="🟢" color={C.emerald} />
        <StatCard label="Redemptions" value={analytics.totalRedemptions} icon="💰" color={C.amber} />
        <StatCard label="Total Revenue" value={`$${analytics.totalRevenue}k`} icon="📈" color={C.emerald} />
      </div>

      <div style={{...card, marginBottom: 20}}>
        <h3 style={{fontSize: 15, fontWeight: 700, color: C.ink, marginBottom: 12}}>Weekly Trends</h3>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 8}}>
          {analytics.weeklyTrend.map(day => (
            <div key={day.day} style={{textAlign: 'center', padding: '8px 4px'}}>
              <div style={{fontSize: 12, fontWeight: 600, color: C.ink, marginBottom: 4}}>{day.day}</div>
              <div style={{fontSize: 20, fontWeight: 700, color: C.amber}}>{day.redemptions}</div>
              <div style={{fontSize: 11, color: C.slate}}>redeems</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{...card}}>
        <h3 style={{fontSize: 15, fontWeight: 700, color: C.ink, marginBottom: 12}}>System Status</h3>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8}}>
          <span style={{color: C.slate}}>Uptime</span>
          <span style={{color: C.emerald, fontWeight: 600}}>99.98% ✓</span>
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <span style={{color: C.slate}}>Last Sync</span>
          <span style={{color: C.slate, fontSize: 13}}>5 min ago</span>
        </div>
      </div>
    </div>
  );
}

// ────── ADMIN USERS ──────────────────────────────────────

export function AdminUsersScreen({ dispatch }) {
  const [users] = useState(ADMIN_USERS_MOCK);
  const [selectedUser, setSelectedUser] = useState(null);
  const [filterRole, setFilterRole] = useState('all');

  const filteredUsers = filterRole === 'all' ? users : users.filter(u => u.role === filterRole);

  return (
    <div style={{ padding: 16, paddingBottom: 100 }}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20}}>
        <h2 style={{fontSize: 24, fontWeight: 700, color: C.ink}}>Users</h2>
        <select value={filterRole} onChange={(e) => setFilterRole(e.target.value)} style={{padding: '8px 12px', borderRadius: 8, border: `1px solid ${C.muted}`, fontSize: 13, fontFamily: 'inherit'}}>
          <option value="all">All Users</option>
          <option value="customer">Customers</option>
          <option value="merchant">Merchants</option>
          <option value="admin">Admins</option>
        </select>
      </div>

      <div style={{marginBottom: 12, display: 'flex', gap: 6}}>
        <div style={{...card, flex: 1, textAlign: 'center'}}>
          <div style={{fontSize: 12, color: C.slate}}>Total</div>
          <div style={{fontSize: 20, fontWeight: 700, color: C.ink}}>{filteredUsers.length}</div>
        </div>
        <div style={{...card, flex: 1, textAlign: 'center'}}>
          <div style={{fontSize: 12, color: C.slate}}>Active</div>
          <div style={{fontSize: 20, fontWeight: 700, color: C.emerald}}>{filteredUsers.filter(u => u.status === 'active').length}</div>
        </div>
      </div>

      {filteredUsers.map(user => (
        <div key={user.id} onClick={() => setSelectedUser(user)} style={{...card, cursor: 'pointer', transition: 'all 0.2s'}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: 8}}>
            <div>
              <div style={{fontSize: 14, fontWeight: 700, color: C.ink}}>{user.name}</div>
              <div style={{fontSize: 12, color: C.slate}}>{user.email}</div>
            </div>
            <span style={{fontSize: 11, fontWeight: 600, padding: '4px 8px', borderRadius: 4, backgroundColor: user.role === 'merchant' ? C.amberSoft : C.simSoft, color: user.role === 'merchant' ? '#78350F' : '#5B21B6'}}>{user.role}</span>
          </div>
          <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 12, color: C.slate}}>
            <span>Joined {user.joinDate}</span>
            <span style={{color: user.status === 'active' ? C.emerald : C.error}}>● {user.status}</span>
          </div>
        </div>
      ))}

      {selectedUser && (
        <div style={{position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(26,23,64,0.5)', display: 'flex', alignItems: 'flex-end', zIndex: 50}}>
          <div style={{width: '100%', backgroundColor: C.white, borderRadius: '16px 16px 0 0', padding: 20, maxHeight: '80vh', overflow: 'auto'}}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20}}>
              <h3 style={{fontSize: 20, fontWeight: 700, color: C.ink}}>User Details</h3>
              <button onClick={() => setSelectedUser(null)} style={{background: 'none', border: 'none', fontSize: 24, cursor: 'pointer', color: C.slate}}>✕</button>
            </div>

            <div style={{marginBottom: 16}}>
              <div style={{fontSize: 12, color: C.slate, fontWeight: 500, marginBottom: 4}}>Name</div>
              <div style={{fontSize: 15, fontWeight: 600, color: C.ink}}>{selectedUser.name}</div>
            </div>

            <div style={{marginBottom: 16}}>
              <div style={{fontSize: 12, color: C.slate, fontWeight: 500, marginBottom: 4}}>Email</div>
              <div style={{fontSize: 15, fontWeight: 600, color: C.ink}}>{selectedUser.email}</div>
            </div>

            <div style={{marginBottom: 16}}>
              <div style={{fontSize: 12, color: C.slate, fontWeight: 500, marginBottom: 4}}>Role</div>
              <div style={{fontSize: 15, fontWeight: 600, color: C.ink}}>{selectedUser.role}</div>
            </div>

            <div style={{marginBottom: 16}}>
              <div style={{fontSize: 12, color: C.slate, fontWeight: 500, marginBottom: 4}}>Status</div>
              <div style={{fontSize: 15, fontWeight: 600, color: selectedUser.status === 'active' ? C.emerald : C.error}}>
                {selectedUser.status === 'active' ? '✓ Active' : '⊘ Banned'}
              </div>
            </div>

            {selectedUser.status === 'active' && (
              <button style={{...primaryBtn, marginBottom: 8, backgroundColor: C.error}}>Ban User</button>
            )}
            {selectedUser.status === 'banned' && (
              <button style={{...primaryBtn, marginBottom: 8, backgroundColor: C.emerald}}>Unban User</button>
            )}

            <button onClick={() => setSelectedUser(null)} style={{...secondaryBtn}}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

// ────── ADMIN BUSINESSES ──────────────────────────────────────

export function AdminBusinessesScreen({ dispatch }) {
  const [businesses] = useState(ADMIN_BUSINESSES_MOCK);
  const [tab, setTab] = useState('verified');

  const filteredBusinesses = tab === 'verified' ? businesses.filter(b => b.verified) : businesses.filter(b => !b.verified);

  return (
    <div style={{ padding: 16, paddingBottom: 100 }}>
      <h2 style={{fontSize: 24, fontWeight: 700, color: C.ink, marginBottom: 20}}>Businesses</h2>

      <div style={{display: 'flex', gap: 8, marginBottom: 20, borderBottom: `1px solid ${C.muted}`, paddingBottom: 12}}>
        <button onClick={() => setTab('verified')} style={{fontSize: 14, fontWeight: 600, color: tab === 'verified' ? C.amber : C.slate, borderBottom: tab === 'verified' ? `2px solid ${C.amber}` : 'none', paddingBottom: 8, background: 'none', border: 'none', cursor: 'pointer'}}>
          Verified
        </button>
        <button onClick={() => setTab('pending')} style={{fontSize: 14, fontWeight: 600, color: tab === 'pending' ? C.amber : C.slate, borderBottom: tab === 'pending' ? `2px solid ${C.amber}` : 'none', paddingBottom: 8, background: 'none', border: 'none', cursor: 'pointer'}}>
          Pending
        </button>
      </div>

      {filteredBusinesses.map(business => (
        <div key={business.id} style={{...card}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: 12}}>
            <div>
              <div style={{fontSize: 15, fontWeight: 700, color: C.ink}}>{business.name}</div>
              <div style={{fontSize: 12, color: C.slate}}>Owner: {business.owner}</div>
            </div>
            <span style={{fontSize: 11, fontWeight: 600, padding: '4px 8px', borderRadius: 4, backgroundColor: business.verified ? C.emeraldSoft : C.amberSoft, color: business.verified ? '#065F46' : '#78350F'}}>{business.verified ? '✓ Verified' : '⏳ Pending'}</span>
          </div>

          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, fontSize: 12, marginBottom: 12}}>
            <div><div style={{color: C.slate}}>Category</div><div style={{fontWeight: 600, color: C.ink}}>{business.category}</div></div>
            <div><div style={{color: C.slate}}>Rating</div><div style={{fontWeight: 600, color: C.amber}}>⭐ {business.rating}</div></div>
            <div><div style={{color: C.slate}}>Reviews</div><div style={{fontWeight: 600, color: C.ink}}>{business.reviews}</div></div>
            <div><div style={{color: C.slate}}>Status</div><div style={{fontWeight: 600, color: C.emerald}}>{business.status}</div></div>
          </div>

          {tab === 'pending' && (
            <div style={{display: 'flex', gap: 8}}>
              <button style={{...secondaryBtn, flex: 1}}>Request Info</button>
              <button style={{...primaryBtn, flex: 1, backgroundColor: C.emerald}}>Approve</button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// ────── ADMIN MODERATION ──────────────────────────────────────

export function AdminModerationScreen({ dispatch }) {
  const flaggedReviews = [
    { id: 'fr1', businessName: 'FitnessPro Gym', author: 'Anonymous', rating: 2, text: 'Worst experience ever. Staff was rude and facilities are dirty.', flagReason: 'Potentially false review', flags: 3 },
    { id: 'fr2', businessName: 'Style & Cut Salon', author: 'Competitor', rating: 1, text: 'Stay away! Go to XYZ Salon instead.', flagReason: 'Competitor spam', flags: 5 },
  ];

  return (
    <div style={{ padding: 16, paddingBottom: 100 }}>
      <h2 style={{fontSize: 24, fontWeight: 700, color: C.ink, marginBottom: 20}}>Moderation</h2>

      <div style={{...card, marginBottom: 20}}>
        <div style={{fontSize: 12, color: C.slate, fontWeight: 500, marginBottom: 4}}>Flagged Reviews</div>
        <div style={{fontSize: 24, fontWeight: 700, color: C.error}}>{flaggedReviews.length}</div>
      </div>

      {flaggedReviews.map(review => (
        <div key={review.id} style={{...card}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: 12}}>
            <div>
              <div style={{fontSize: 14, fontWeight: 700, color: C.ink}}>{review.businessName}</div>
              <div style={{fontSize: 12, color: C.slate}}>by {review.author} · {review.rating}⭐</div>
            </div>
            <span style={{fontSize: 11, fontWeight: 600, padding: '4px 8px', borderRadius: 4, backgroundColor: C.errorSoft, color: C.error}}>
              🚩 {review.flags} flags
            </span>
          </div>

          <div style={{fontSize: 13, color: C.ink, marginBottom: 12, fontStyle: 'italic'}}>"{review.text}"</div>

          <div style={{fontSize: 12, color: C.slate, marginBottom: 12}}>Reason: <span style={{fontWeight: 600}}>{review.flagReason}</span></div>

          <div style={{display: 'flex', gap: 8}}>
            <button style={{...secondaryBtn, flex: 1, color: C.emerald, borderColor: C.emerald}}>Keep</button>
            <button style={{...primaryBtn, flex: 1, backgroundColor: C.error}}>Remove</button>
          </div>
        </div>
      ))}
    </div>
  );
}

// ────── ADMIN REDEMPTIONS ──────────────────────────────────────

export function AdminRedemptionsScreen({ dispatch }) {
  const redemptions = [
    { id: 'r1', customer: 'Sarah M.', business: 'Barrel & Bean', coupon: '20% OFF Coffee', amount: 1.60, date: '2026-07-20', status: 'completed' },
    { id: 'r2', customer: 'Marcus T.', business: 'Verde Kitchen', coupon: 'BOGO Bowl', amount: 12.00, date: '2026-07-20', status: 'completed' },
    { id: 'r3', customer: 'Priya K.', business: 'Lone Star Slice', coupon: 'Free Garlic Knot', amount: 2.50, date: '2026-07-19', status: 'completed' },
  ];

  const anomalies = [
    { id: 'a1', type: 'High Redemption Rate', business: 'Verde Kitchen', score: 92, risk: 'high', detail: '47 redemptions in 2 hours' },
    { id: 'a2', type: 'Duplicate Codes', business: 'Lone Star Slice', score: 78, risk: 'medium', detail: 'Same code used 3x by different customers' },
  ];

  return (
    <div style={{ padding: 16, paddingBottom: 100 }}>
      <h2 style={{fontSize: 24, fontWeight: 700, color: C.ink, marginBottom: 20}}>Redemptions</h2>

      <div style={{marginBottom: 20}}>
        <h3 style={{fontSize: 15, fontWeight: 700, color: C.ink, marginBottom: 12}}>Fraud Alerts</h3>
        {anomalies.map(anomaly => (
          <div key={anomaly.id} style={{...card, backgroundColor: anomaly.risk === 'high' ? C.errorSoft : C.amberSoft, borderLeft: `4px solid ${anomaly.risk === 'high' ? C.error : C.amber}`}}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'start'}}>
              <div>
                <div style={{fontSize: 13, fontWeight: 700, color: anomaly.risk === 'high' ? '#991B1B' : '#78350F'}}>{anomaly.type}</div>
                <div style={{fontSize: 12, color: anomaly.risk === 'high' ? '#7F1D1D' : '#B45309', marginTop: 4}}>{anomaly.business}</div>
                <div style={{fontSize: 12, color: anomaly.risk === 'high' ? '#7F1D1D' : '#B45309', marginTop: 2}}>{anomaly.detail}</div>
              </div>
              <div style={{fontSize: 20, fontWeight: 700, color: anomaly.risk === 'high' ? '#991B1B' : '#78350F'}}>{anomaly.score}</div>
            </div>
          </div>
        ))}
      </div>

      <div>
        <h3 style={{fontSize: 15, fontWeight: 700, color: C.ink, marginBottom: 12}}>Recent Redemptions</h3>
        {redemptions.map(redemption => (
          <div key={redemption.id} style={{...card, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <div>
              <div style={{fontSize: 13, fontWeight: 600, color: C.ink}}>{redemption.customer}</div>
              <div style={{fontSize: 12, color: C.slate, marginTop: 2}}>{redemption.business} · {redemption.coupon}</div>
            </div>
            <div style={{textAlign: 'right'}}>
              <div style={{fontSize: 14, fontWeight: 700, color: C.emerald}}>${redemption.amount.toFixed(2)}</div>
              <div style={{fontSize: 11, color: C.slate, marginTop: 2}}>{redemption.date}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ────── ADMIN SETTINGS ──────────────────────────────────────────

export function AdminSettingsScreen({ state, dispatch }) {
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
      <h2 style={{fontSize: 24, fontWeight: 700, color: C.ink, marginBottom: 20}}>Admin Settings</h2>

      <div style={{...card, marginBottom: 20}}>
        <h3 style={{fontSize: 16, fontWeight: 700, color: C.ink, marginBottom: 16}}>Admin Account</h3>

        <div style={{marginBottom: 16}}>
          <div style={{fontSize: 12, color: C.slate, fontWeight: 500, marginBottom: 4}}>Email</div>
          <div style={{fontSize: 15, fontWeight: 600, color: C.ink}}>{state.user?.email || 'admin@dealzone.local'}</div>
        </div>

        <div style={{marginBottom: 16}}>
          <div style={{fontSize: 12, color: C.slate, fontWeight: 500, marginBottom: 4}}>Role</div>
          <div style={{fontSize: 15, fontWeight: 600, color: C.dusk}}>Platform Admin</div>
        </div>

        <div style={{marginBottom: 16, padding: 12, backgroundColor: C.simSoft, borderRadius: 8}}>
          <div style={{fontSize: 12, color: '#5B21B6', fontWeight: 600}}>Account Status: Active ✓</div>
        </div>

        <button style={{...primaryBtn}}>Change Password</button>
      </div>

      <div style={{...card, marginBottom: 20}}>
        <h3 style={{fontSize: 16, fontWeight: 700, color: C.ink, marginBottom: 16}}>System Configuration</h3>

        <div style={{marginBottom: 12}}>
          <label style={{display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer'}}>
            <input type="checkbox" defaultChecked style={{cursor: 'pointer'}} />
            <span style={{fontSize: 13, color: C.ink, fontWeight: 500}}>Require email verification for new accounts</span>
          </label>
        </div>

        <div style={{marginBottom: 12}}>
          <label style={{display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer'}}>
            <input type="checkbox" defaultChecked style={{cursor: 'pointer'}} />
            <span style={{fontSize: 13, color: C.ink, fontWeight: 500}}>Auto-flag reviews with rating < 2 stars</span>
          </label>
        </div>

        <div style={{marginBottom: 12}}>
          <label style={{display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer'}}>
            <input type="checkbox" defaultChecked style={{cursor: 'pointer'}} />
            <span style={{fontSize: 13, color: C.ink, fontWeight: 500}}>Alert on suspicious redemption patterns</span>
          </label>
        </div>
      </div>

      <div style={{...card, marginBottom: 20}}>
        <h3 style={{fontSize: 16, fontWeight: 700, color: C.ink, marginBottom: 16}}>Help & Support</h3>

        <button style={{...secondaryBtn, marginBottom: 8}}>📖 Admin Guide</button>
        <button style={{...secondaryBtn, marginBottom: 8}}>💬 Report Issue</button>
        <button style={{...secondaryBtn}}>📊 Export Audit Log</button>
      </div>

      <div style={{...card, borderTop: `2px solid ${C.error}`, borderTopRightRadius: 0, borderTopLeftRadius: 0}}>
        <h3 style={{fontSize: 16, fontWeight: 700, color: C.error, marginBottom: 12}}>Danger Zone</h3>
        <p style={{fontSize: 12, color: C.slate, marginBottom: 12}}>Signing out will end your admin session. You can sign back in anytime.</p>
        <button onClick={handleLogout} style={{...secondaryBtn, color: C.error, borderColor: C.error}}>
          🚪 Sign Out
        </button>
      </div>

      <div style={{textAlign: 'center', paddingTop: 20, color: C.slate, fontSize: 11}}>
        <p>DealZone Admin Portal v1.0.0</p>
      </div>
    </div>
  );
}
