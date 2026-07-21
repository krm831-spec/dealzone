// Merchant Portal Screens - Phase 4 & 5
import { useState } from "react";
import { useMerchantAnalytics, useMerchantRedemptions, useMerchantCoupons, useMerchantReviews, useValidateRedemptionCode } from "../hooks/useMerchantData";
import { signOut } from "../services/api";
import { MerchantAnalyticsAdvanced } from "./MerchantAnalyticsAdvanced";

// Design tokens (same as App.jsx)
const C = { ink:"#1A1740", night:"#2D2A6E", dusk:"#4C46A8", amber:"#F59E0B", amberSoft:"#FEF3C7", emerald:"#10B981", emeraldSoft:"#D1FAE5", surface:"#F8F7FF", card:"#FFFFFF", slate:"#64748B", muted:"#E2E1F0", error:"#EF4444", errorSoft:"#FEE2E2", sim:"#7C3AED", simSoft:"#EDE9FE", white:"#FFFFFF" };
const card = { backgroundColor:C.card, borderRadius:16, padding:16, marginBottom:12 };
const primaryBtn = { backgroundColor:C.amber, color:C.ink, fontWeight:700, fontSize:15, padding:"12px 20px", borderRadius:999, border:"none", cursor:"pointer", width:"100%", fontFamily:"inherit" };
const secondaryBtn = { backgroundColor:"transparent", color:C.dusk, fontWeight:600, fontSize:14, padding:"8px 12px", borderRadius:999, border:`1px solid ${C.dusk}`, cursor:"pointer", width:"100%", fontFamily:"inherit" };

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

const MERCHANT_COUPONS_MOCK = [
  { id: 'm1', businessId: 'demo', title: '20% OFF Coffee', offerType: 'percent', discountValue: '20% OFF', status: 'active', isLive: true, validDays: ['Mon','Tue','Wed','Thu','Fri'], expiryDate: '2026-07-31', views: 342, redeems: 28, roi: 2.1 },
  { id: 'm2', businessId: 'demo', title: 'BOGO Pastry', offerType: 'bogo', discountValue: 'BOGO', status: 'active', isLive: false, validDays: ['Sat','Sun'], expiryDate: '2026-08-15', views: 156, redeems: 12, roi: 1.8 },
  { id: 'm3', businessId: 'demo', title: 'Free Upgrade', offerType: 'freeItem', discountValue: 'FREE', status: 'paused', isLive: false, validDays: ['Wed'], expiryDate: '2026-07-25', views: 89, redeems: 0, roi: 0 },
];

const MERCHANT_REVIEWS_MOCK = [
  { id: 'r1', authorName: 'Sarah M.', rating: 5, text: 'Great coffee and fast service! The mocha was amazing. Coupon worked perfectly.', tags: ['Easy redemption','Friendly staff'], time: '2 days ago', businessReply: null },
  { id: 'r2', authorName: 'Marcus T.', rating: 4, text: 'Love this spot. The 20% off made it even better. Only wish the line wasn\'t so long on Fridays.', tags: ['Great value','Terms were clear'], time: '5 days ago', businessReply: 'Thanks Marcus! We\'re adding a second register on Fridays starting next month.' },
  { id: 'r3', authorName: 'Priya K.', rating: 3, text: 'Coffee was good but the cashier didn\'t know about the DealZone offer at first.', tags: ['Coupon issue','Great value'], time: '1 week ago', businessReply: 'Thanks for the honest feedback! We\'ve trained all staff on DealZone scanning.' },
];

// ────── ANALYTICS DASHBOARD ──────────────────────────────────────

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
  const { coupons } = useMerchantCoupons(businessId, MERCHANT_COUPONS_MOCK);
  return <MerchantAnalyticsAdvanced businessId={businessId} coupons={coupons} />;
}

// ────── COUPON MANAGER ──────────────────────────────────────────

function badgeStyle(type) {
  const map={'STATUS':{bg:C.amberSoft,color:"#78350F",border:"#FDE68A"},'LIVE':{bg:C.errorSoft,color:"#991B1B",border:"#FCA5A5"}};
  const t=map[type]||map.STATUS;
  return {backgroundColor:t.bg,color:t.color,border:`1px solid ${t.border}`,borderRadius:6,padding:"2px 8px",fontSize:11,fontWeight:600,display:"inline-flex",alignItems:"center",gap:4,whiteSpace:"nowrap"};
}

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

// ────── COUPON EDITOR MODAL ──────────────────────────────────────

function CouponEditorModal({ onClose, onSave, editingCoupon }) {
  const [formData, setFormData] = useState(editingCoupon || {
    title: '',
    offerType: 'percent',
    discountValue: '',
    description: '',
    startDate: '',
    endDate: '',
    validDays: [],
    quantity: '',
    terms: ''
  });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const handleFieldChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleDayToggle = (day) => {
    setFormData(prev => ({
      ...prev,
      validDays: prev.validDays.includes(day)
        ? prev.validDays.filter(d => d !== day)
        : [...prev.validDays, day]
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Coupon title required';
    if (!formData.discountValue.trim()) newErrors.discountValue = 'Discount value required';
    if (!formData.endDate) newErrors.endDate = 'End date required';
    if (formData.validDays.length === 0) newErrors.validDays = 'Select at least one day';
    return newErrors;
  };

  const handleSave = async () => {
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setSaving(true);
    try {
      await onSave(formData);
      setSaving(false);
      onClose();
    } catch (err) {
      setSaving(false);
      setErrors({ submit: 'Failed to save coupon. Try again.' });
    }
  };

  const offerTypeLabels = {
    percent: 'Percentage Discount',
    fixed: 'Fixed Amount',
    bogo: 'Buy One Get One',
    freeItem: 'Free Item'
  };

  const offerTypePlaceholders = {
    percent: '20',
    fixed: '5.00',
    bogo: 'Enter item name',
    freeItem: 'Enter item name'
  };

  return (
    <div style={{position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(26,23,64,0.5)', display: 'flex', alignItems: 'flex-end', zIndex: 50}}>
      <div style={{width: '100%', backgroundColor: C.white, borderRadius: '16px 16px 0 0', padding: 20, maxHeight: '90vh', overflow: 'auto'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24}}>
          <h3 style={{fontSize: 20, fontWeight: 700, color: C.ink}}>{editingCoupon ? 'Edit Coupon' : 'Create New Coupon'}</h3>
          <button onClick={onClose} style={{background: 'none', border: 'none', fontSize: 24, cursor: 'pointer', color: C.slate}}>✕</button>
        </div>

        {errors.submit && (
          <div style={{...card, backgroundColor: C.errorSoft, color: '#991B1B', marginBottom: 16}}>
            {errors.submit}
          </div>
        )}

        {/* Title */}
        <div style={{marginBottom: 16}}>
          <label style={{display: 'block', fontSize: 13, fontWeight: 600, color: C.ink, marginBottom: 6}}>Coupon Title *</label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => handleFieldChange('title', e.target.value)}
            placeholder="e.g. 20% OFF Coffee"
            style={{
              width: '100%',
              padding: '12px 14px',
              borderRadius: 8,
              border: `1px solid ${errors.title ? C.error : C.muted}`,
              fontSize: 14,
              fontFamily: 'inherit',
              boxSizing: 'border-box'
            }}
          />
          {errors.title && <div style={{fontSize: 12, color: C.error, marginTop: 4}}>{errors.title}</div>}
        </div>

        {/* Offer Type */}
        <div style={{marginBottom: 16}}>
          <label style={{display: 'block', fontSize: 13, fontWeight: 600, color: C.ink, marginBottom: 8}}>Offer Type *</label>
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8}}>
            {Object.entries(offerTypeLabels).map(([type, label]) => (
              <button
                key={type}
                onClick={() => handleFieldChange('offerType', type)}
                style={{
                  padding: '12px 14px',
                  borderRadius: 8,
                  border: `2px solid ${formData.offerType === type ? C.dusk : C.muted}`,
                  backgroundColor: formData.offerType === type ? C.surface : C.white,
                  color: C.ink,
                  fontWeight: 600,
                  fontSize: 13,
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                  transition: 'all 0.2s'
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Discount Value */}
        <div style={{marginBottom: 16}}>
          <label style={{display: 'block', fontSize: 13, fontWeight: 600, color: C.ink, marginBottom: 6}}>
            {formData.offerType === 'percent' ? 'Percentage %' : 'Value'} *
          </label>
          <input
            type={formData.offerType === 'percent' ? 'number' : 'text'}
            value={formData.discountValue}
            onChange={(e) => handleFieldChange('discountValue', e.target.value)}
            placeholder={offerTypePlaceholders[formData.offerType]}
            style={{
              width: '100%',
              padding: '12px 14px',
              borderRadius: 8,
              border: `1px solid ${errors.discountValue ? C.error : C.muted}`,
              fontSize: 14,
              fontFamily: 'inherit',
              boxSizing: 'border-box'
            }}
          />
          {errors.discountValue && <div style={{fontSize: 12, color: C.error, marginTop: 4}}>{errors.discountValue}</div>}
        </div>

        {/* Description */}
        <div style={{marginBottom: 16}}>
          <label style={{display: 'block', fontSize: 13, fontWeight: 600, color: C.ink, marginBottom: 6}}>Description</label>
          <textarea
            value={formData.description}
            onChange={(e) => handleFieldChange('description', e.target.value)}
            placeholder="Tell customers what's included..."
            style={{
              width: '100%',
              padding: '12px 14px',
              borderRadius: 8,
              border: `1px solid ${C.muted}`,
              fontSize: 14,
              fontFamily: 'inherit',
              boxSizing: 'border-box',
              minHeight: 80,
              resize: 'vertical'
            }}
          />
        </div>

        {/* Dates */}
        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16}}>
          <div>
            <label style={{display: 'block', fontSize: 13, fontWeight: 600, color: C.ink, marginBottom: 6}}>Start Date</label>
            <input
              type="date"
              value={formData.startDate}
              onChange={(e) => handleFieldChange('startDate', e.target.value)}
              style={{
                width: '100%',
                padding: '12px 14px',
                borderRadius: 8,
                border: `1px solid ${C.muted}`,
                fontSize: 14,
                fontFamily: 'inherit',
                boxSizing: 'border-box'
              }}
            />
          </div>
          <div>
            <label style={{display: 'block', fontSize: 13, fontWeight: 600, color: C.ink, marginBottom: 6}}>End Date *</label>
            <input
              type="date"
              value={formData.endDate}
              onChange={(e) => handleFieldChange('endDate', e.target.value)}
              style={{
                width: '100%',
                padding: '12px 14px',
                borderRadius: 8,
                border: `1px solid ${errors.endDate ? C.error : C.muted}`,
                fontSize: 14,
                fontFamily: 'inherit',
                boxSizing: 'border-box'
              }}
            />
            {errors.endDate && <div style={{fontSize: 12, color: C.error, marginTop: 4}}>{errors.endDate}</div>}
          </div>
        </div>

        {/* Valid Days */}
        <div style={{marginBottom: 16}}>
          <label style={{display: 'block', fontSize: 13, fontWeight: 600, color: C.ink, marginBottom: 8}}>Valid Days *</label>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6}}>
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
              <button
                key={day}
                onClick={() => handleDayToggle(day)}
                style={{
                  padding: '10px 8px',
                  borderRadius: 6,
                  border: `2px solid ${formData.validDays.includes(day) ? C.emerald : C.muted}`,
                  backgroundColor: formData.validDays.includes(day) ? C.emeraldSoft : C.white,
                  color: formData.validDays.includes(day) ? C.emerald : C.slate,
                  fontWeight: 600,
                  fontSize: 12,
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                  transition: 'all 0.2s'
                }}
              >
                {day}
              </button>
            ))}
          </div>
          {errors.validDays && <div style={{fontSize: 12, color: C.error, marginTop: 4}}>{errors.validDays}</div>}
        </div>

        {/* Quantity Limit */}
        <div style={{marginBottom: 16}}>
          <label style={{display: 'block', fontSize: 13, fontWeight: 600, color: C.ink, marginBottom: 6}}>Usage Limit (optional)</label>
          <input
            type="number"
            value={formData.quantity}
            onChange={(e) => handleFieldChange('quantity', e.target.value)}
            placeholder="Unlimited if blank"
            style={{
              width: '100%',
              padding: '12px 14px',
              borderRadius: 8,
              border: `1px solid ${C.muted}`,
              fontSize: 14,
              fontFamily: 'inherit',
              boxSizing: 'border-box'
            }}
          />
        </div>

        {/* Terms */}
        <div style={{marginBottom: 20}}>
          <label style={{display: 'block', fontSize: 13, fontWeight: 600, color: C.ink, marginBottom: 6}}>Terms & Conditions</label>
          <textarea
            value={formData.terms}
            onChange={(e) => handleFieldChange('terms', e.target.value)}
            placeholder="e.g. Not valid on promotional items. One per customer."
            style={{
              width: '100%',
              padding: '12px 14px',
              borderRadius: 8,
              border: `1px solid ${C.muted}`,
              fontSize: 14,
              fontFamily: 'inherit',
              boxSizing: 'border-box',
              minHeight: 70,
              resize: 'vertical'
            }}
          />
        </div>

        {/* Buttons */}
        <div style={{display: 'flex', gap: 8}}>
          <button
            onClick={onClose}
            disabled={saving}
            style={{...secondaryBtn, flex: 1, opacity: saving ? 0.6 : 1}}
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={saving}
            style={{...primaryBtn, flex: 1, opacity: saving ? 0.6 : 1}}
          >
            {saving ? 'Saving...' : 'Create Coupon'}
          </button>
        </div>
      </div>
    </div>
  );
}

export function MerchantCouponsScreen({ businessId, dispatch }) {
  const { coupons, loading } = useMerchantCoupons(businessId, MERCHANT_COUPONS_MOCK);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');

  const handleSaveCoupon = async (couponData) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));

    // Show success message
    setSuccessMessage(editingCoupon ? 'Coupon updated!' : 'Coupon created!');
    setTimeout(() => setSuccessMessage(''), 3000);

    // Reset modal
    setShowCreateModal(false);
    setEditingCoupon(null);
  };

  return (
    <div style={{ padding: 16, paddingBottom: 100 }}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20}}>
        <h2 style={{fontSize: 24, fontWeight: 700, color: C.ink}}>Coupon Manager</h2>
        <button onClick={() => { setEditingCoupon(null); setShowCreateModal(true); }} style={{...primaryBtn, width: 'auto', padding: '10px 16px', fontSize: 14}}>+ New</button>
      </div>

      {successMessage && (
        <div style={{...card, backgroundColor: C.emeraldSoft, color: C.emerald, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8}}>
          <span>✓</span> {successMessage}
        </div>
      )}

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
        <CouponEditorModal
          editingCoupon={editingCoupon}
          onClose={() => { setShowCreateModal(false); setEditingCoupon(null); }}
          onSave={handleSaveCoupon}
        />
      )}
    </div>
  );
}

// ────── MERCHANT QR SCANNER ──────────────────────────────────────

function MerchantQRScannerModal({ businessId, onClose, onScan }) {
  const [stage, setStage] = useState('ready');
  const [scanResult, setScanResult] = useState(null);
  const [scanError, setScanError] = useState(null);
  const demoCode = 'X4K9-R2';

  const handleScan = async () => {
    setStage('scanning');
    setScanError(null);

    // Simulate QR scan
    setTimeout(() => {
      if (Math.random() > 0.1) {
        setScanResult({
          code: demoCode,
          customer: 'Sarah M.',
          coupon: '20% OFF Coffee',
          amountSaved: 2.50,
          businessName: 'Brew & Bean Coffee',
          valid: true
        });
        setStage('success');
      } else {
        setScanError('Invalid or expired QR code');
        setStage('ready');
      }
    }, 1200);
  };

  const handleConfirm = () => {
    if (scanResult) {
      onScan(scanResult);
      onClose();
    }
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: C.night,
      display: 'flex',
      flexDirection: 'column',
      zIndex: 100,
    }}>
      <div style={{ padding: '12px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `1px solid ${C.muted}` }}>
        <button onClick={onClose} style={{ background: 'none', border: 'none', color: C.white, fontSize: 20, cursor: 'pointer' }}>←</button>
        <div style={{ color: C.white, fontWeight: 700, fontSize: 15, fontFamily: "'DM Sans',sans-serif" }}>SCAN REDEMPTION</div>
        <div style={{ width: 20 }}></div>
      </div>

      {stage === 'ready' && (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 32 }}>
          <div style={{ fontSize: 64, marginBottom: 20 }}>📱</div>
          <div style={{ color: C.white, fontWeight: 700, fontSize: 18, textAlign: 'center', marginBottom: 8, fontFamily: "'DM Sans',sans-serif" }}>Ready to scan?</div>
          <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 14, textAlign: 'center', lineHeight: 1.6, marginBottom: 32, maxWidth: 280 }}>Point your device at the customer's QR code to scan the redemption.</div>
          <button onClick={handleScan} style={{
            backgroundColor: C.amber,
            color: C.ink,
            border: 'none',
            borderRadius: 20,
            padding: '12px 32px',
            fontSize: 14,
            fontWeight: 700,
            cursor: 'pointer',
            fontFamily: 'inherit'
          }}>
            Start Scanning
          </button>
        </div>
      )}

      {stage === 'scanning' && (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 32 }}>
          <div style={{ fontSize: 64, marginBottom: 20, animation: 'pulse 1s ease-in-out infinite' }}>🔍</div>
          <div style={{ color: C.white, fontWeight: 700, fontSize: 16 }}>Scanning...</div>
          <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, marginTop: 8 }}>Position the QR code in frame</div>
        </div>
      )}

      {stage === 'success' && scanResult && (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 32 }}>
          <div style={{ fontSize: 64, marginBottom: 20 }}>✓</div>
          <div style={{ color: C.emerald, fontWeight: 700, fontSize: 18, marginBottom: 8, fontFamily: "'DM Sans',sans-serif" }}>Valid redemption</div>

          <div style={{
            backgroundColor: 'rgba(255,255,255,0.05)',
            borderRadius: 16,
            padding: 16,
            marginBottom: 24,
            width: '100%',
            maxWidth: 300,
          }}>
            <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12, marginBottom: 8 }}>CUSTOMER</div>
            <div style={{ color: C.white, fontWeight: 700, fontSize: 16, marginBottom: 16 }}>{scanResult.customer}</div>

            <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12, marginBottom: 8 }}>COUPON</div>
            <div style={{ color: C.amber, fontWeight: 700, fontSize: 14, marginBottom: 16 }}>{scanResult.coupon}</div>

            <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12, marginBottom: 8 }}>AMOUNT</div>
            <div style={{ color: C.emerald, fontWeight: 700, fontSize: 20 }}>${scanResult.amountSaved.toFixed(2)}</div>
          </div>

          <div style={{ display: 'flex', gap: 8, width: '100%' }}>
            <button onClick={() => setStage('ready')} style={{
              flex: 1,
              backgroundColor: 'transparent',
              color: C.amber,
              border: `1px solid ${C.amber}`,
              borderRadius: 20,
              padding: '12px 20px',
              fontSize: 14,
              fontWeight: 700,
              cursor: 'pointer',
              fontFamily: 'inherit'
            }}>
              Scan Again
            </button>
            <button onClick={handleConfirm} style={{
              flex: 1,
              backgroundColor: C.emerald,
              color: C.white,
              border: 'none',
              borderRadius: 20,
              padding: '12px 20px',
              fontSize: 14,
              fontWeight: 700,
              cursor: 'pointer',
              fontFamily: 'inherit'
            }}>
              Confirm
            </button>
          </div>
        </div>
      )}

      {scanError && (
        <div style={{ position: 'absolute', bottom: 20, left: 16, right: 16, backgroundColor: C.error, color: C.white, padding: 16, borderRadius: 12, fontSize: 14, fontWeight: 600 }}>
          {scanError}
        </div>
      )}

      <style>{`@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }`}</style>
    </div>
  );
}

// ────── REDEMPTION VALIDATOR ──────────────────────────────────────

export function MerchantValidatorScreen({ businessId, dispatch }) {
  const [code, setCode] = useState('');
  const [validatedRedemption, setValidatedRedemption] = useState(null);
  const [validationError, setValidationError] = useState(null);
  const { validateCode, loading } = useValidateRedemptionCode();
  const [showScanner, setShowScanner] = useState(false);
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

  const handleScanComplete = (scanResult) => {
    setValidatedRedemption(scanResult);
    setValidationError(null);
    setRecentValidations([
      { code: scanResult.code, customer: scanResult.customer, coupon: scanResult.coupon, time: 'Just now', status: 'validated' },
      ...recentValidations.slice(0, 9)
    ]);
    setTimeout(() => setValidatedRedemption(null), 5000);
  };

  return (
    <div style={{ padding: 16, paddingBottom: 100 }}>
      <h2 style={{fontSize: 24, fontWeight: 700, color: C.ink, marginBottom: 20}}>Validate Redemptions</h2>

      <button
        onClick={() => setShowScanner(true)}
        style={{
          ...primaryBtn,
          marginBottom: 16,
          backgroundColor: C.amber,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
          fontSize: 15,
        }}
      >
        📱 Scan QR Code
      </button>

      <div style={{...card, marginBottom: 20}}>
        <label style={{display: 'block', fontSize: 13, fontWeight: 600, color: C.slate, marginBottom: 8}}>Or Enter Code Manually</label>
        <div style={{display: 'flex', gap: 8}}>
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleValidateCode()}
            placeholder="DEAL-..."
            style={{flex: 1, padding: '12px 16px', borderRadius: 999, border: `1px solid ${C.muted}`, fontSize: 14, fontFamily: 'inherit'}}
          />
          <button onClick={handleValidateCode} disabled={loading} style={{...primaryBtn, width: 'auto', padding: '12px 20px', opacity: loading ? 0.6 : 1}}>
            {loading ? 'Validating...' : 'Validate'}
          </button>
        </div>

        {validationError && (
          <div style={{marginTop: 12, padding: 12, backgroundColor: C.errorSoft, color: '#991B1B', borderRadius: 8, fontSize: 13}}>
            {validationError}
          </div>
        )}
      </div>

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

      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20}}>
        <div style={{...card}}><div style={{fontSize: 12, color: C.slate, fontWeight: 500, marginBottom: 4}}>Validations Today</div><div style={{fontSize: 24, fontWeight: 700, color: C.amber}}>47</div></div>
        <div style={{...card}}><div style={{fontSize: 12, color: C.slate, fontWeight: 500, marginBottom: 4}}>Success Rate</div><div style={{fontSize: 24, fontWeight: 700, color: C.emerald}}>98.9%</div></div>
      </div>

      <h3 style={{fontSize: 15, fontWeight: 700, color: C.ink, marginBottom: 12}}>Recent Activity</h3>
      {recentValidations.map((item, i) => (
        <div key={i} style={{...card, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <div><div style={{fontSize: 13, fontWeight: 600, color: C.ink}}>{item.code.substring(0, 20)}...</div><div style={{fontSize: 12, color: C.slate, marginTop: 2}}>{item.customer} · {item.coupon}</div></div>
          <div style={{textAlign: 'right'}}><div style={{fontSize: 11, color: C.slate}}>{item.time}</div><div style={{fontSize: 11, fontWeight: 600, color: item.status === 'validated' ? C.emerald : C.amber, marginTop: 2}}>{item.status === 'validated' ? '✓ Validated' : '✓ Redeemed'}</div></div>
        </div>
      ))}

      {showScanner && (
        <MerchantQRScannerModal
          businessId={businessId}
          onClose={() => setShowScanner(false)}
          onScan={handleScanComplete}
        />
      )}
    </div>
  );
}

// ────── REVIEW MANAGEMENT ──────────────────────────────────────────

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
    if (sortBy === 'recent') return 0;
    if (sortBy === 'rating-high') return b.rating - a.rating;
    if (sortBy === 'rating-low') return a.rating - b.rating;
    return 0;
  });

  const avgRating = displayReviews.length > 0 ? (displayReviews.reduce((sum, r) => sum + r.rating, 0) / displayReviews.length).toFixed(1) : '0.0';

  return (
    <div style={{ padding: 16, paddingBottom: 100 }}>
      <h2 style={{fontSize: 24, fontWeight: 700, color: C.ink, marginBottom: 20}}>Reviews</h2>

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

// ────── BUSINESS SETTINGS ──────────────────────────────────────────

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

      <div style={{...card, marginBottom: 20}}>
        <h3 style={{fontSize: 16, fontWeight: 700, color: C.ink, marginBottom: 16}}>Help & Support</h3>

        <button style={{...secondaryBtn, marginBottom: 8}}>📖 View Documentation</button>
        <button style={{...secondaryBtn, marginBottom: 8}}>💬 Contact Support</button>
        <button style={{...secondaryBtn}}>📞 Schedule a Call</button>
      </div>

      <div style={{...card, borderTop: `2px solid ${C.error}`, borderTopRightRadius: 0, borderTopLeftRadius: 0}}>
        <h3 style={{fontSize: 16, fontWeight: 700, color: C.error, marginBottom: 12}}>Danger Zone</h3>

        <div style={{marginBottom: 12}}>
          <p style={{fontSize: 12, color: C.slate, marginBottom: 12}}>Signing out will log you out of the merchant portal. You can sign back in anytime.</p>
          <button onClick={handleLogout} style={{...secondaryBtn, color: C.error, borderColor: C.error}}>
            🚪 Sign Out
          </button>
        </div>
      </div>

      <div style={{textAlign: 'center', paddingTop: 20, color: C.slate, fontSize: 11}}>
        <p>DealZone Merchant Portal v1.0.0</p>
      </div>
    </div>
  );
}
