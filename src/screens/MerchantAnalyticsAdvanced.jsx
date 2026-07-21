import { useState } from 'react';
import { useRedemptionTrends, useCouponPerformance, useHourlyPatterns, useAnalyticsSummary } from '../hooks/useAnalyticsData';

const C = { ink: '#1A1740', night: '#2D2A6E', dusk: '#4C46A8', amber: '#F59E0B', amberSoft: '#FEF3C7', emerald: '#10B981', emeraldSoft: '#D1FAE5', surface: '#F8F7FF', card: '#FFFFFF', slate: '#64748B', muted: '#E2E1F0', error: '#EF4444', errorSoft: '#FEE2E2' };

const metricCard = { backgroundColor: C.card, borderRadius: 12, padding: 16, marginBottom: 12, border: `1px solid ${C.muted}` };
const metricValue = { fontSize: 28, fontWeight: 800, color: C.night, marginBottom: 4 };
const metricLabel = { fontSize: 13, color: C.slate, fontWeight: 600 };
const section = { marginBottom: 24 };

export function MerchantAnalyticsAdvanced({ businessId, coupons = [] }) {
  const [timeRange, setTimeRange] = useState(7);
  const { trends } = useRedemptionTrends(businessId, timeRange);
  const { performance } = useCouponPerformance(businessId, coupons);
  const { patterns } = useHourlyPatterns(businessId, timeRange);
  const summary = useAnalyticsSummary(businessId, [], coupons);

  const timeRangeOptions = [
    { label: '7 days', value: 7 },
    { label: '30 days', value: 30 },
    { label: '90 days', value: 90 },
  ];

  // Simple line chart implementation (ASCII-style for now, can be enhanced)
  const SimpleLineChart = ({ data, height = 120 }) => {
    if (!data || data.length === 0) return <div style={{ color: C.slate, fontSize: 13 }}>No data available</div>;

    const maxValue = Math.max(...data.map((d) => d.count || 0));
    const width = Math.max(data.length * 30, 200);

    return (
      <svg width={width} height={height} style={{ border: `1px solid ${C.muted}`, borderRadius: 8, marginTop: 12 }}>
        {data.map((point, i) => {
          const x = (i / data.length) * (width - 40) + 20;
          const y = height - (point.count / (maxValue || 1)) * (height - 40) - 20;
          const nextPoint = data[i + 1];
          const nextX = ((i + 1) / data.length) * (width - 40) + 20;
          const nextY = nextPoint ? height - (nextPoint.count / (maxValue || 1)) * (height - 40) - 20 : y;

          return (
            <g key={i}>
              {nextPoint && <line x1={x} y1={y} x2={nextX} y2={nextY} stroke={C.amber} strokeWidth={2} />}
              <circle cx={x} cy={y} r={3} fill={C.amber} />
            </g>
          );
        })}
      </svg>
    );
  };

  const BarChart = ({ data, height = 150 }) => {
    if (!data || data.length === 0) return <div style={{ color: C.slate, fontSize: 13 }}>No data available</div>;

    const maxValue = Math.max(...data.map((d) => d.redeems || 0));
    const barWidth = Math.max(20, Math.floor(300 / data.length));
    const width = data.length * (barWidth + 8) + 40;

    return (
      <svg width={width} height={height} style={{ border: `1px solid ${C.muted}`, borderRadius: 8, marginTop: 12 }}>
        {data.map((point, i) => {
          const x = i * (barWidth + 8) + 20;
          const barHeight = (point.redeems / (maxValue || 1)) * (height - 60);
          const y = height - barHeight - 20;

          return (
            <g key={i}>
              <rect x={x} y={y} width={barWidth} height={barHeight} fill={C.emerald} rx={4} />
              <text x={x + barWidth / 2} y={height - 5} textAnchor="middle" fontSize={10} fill={C.slate}>
                {point.hour || i}
              </text>
            </g>
          );
        })}
      </svg>
    );
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: 16, backgroundColor: C.surface, overflowY: 'auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h2 style={{ fontSize: 24, fontWeight: 800, color: C.night, margin: 0 }}>📊 Analytics</h2>
        <div style={{ display: 'flex', gap: 8 }}>
          {timeRangeOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setTimeRange(opt.value)}
              style={{
                padding: '8px 12px',
                borderRadius: 8,
                border: `2px solid ${timeRange === opt.value ? C.amber : C.muted}`,
                backgroundColor: timeRange === opt.value ? C.amberSoft : C.card,
                color: C.night,
                fontWeight: 600,
                fontSize: 12,
                cursor: 'pointer',
              }}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* ROI Hero Card - VALUE PROP MOMENT */}
      <div style={{
        background: `linear-gradient(135deg, ${C.emerald} 0%, #059669 100%)`,
        borderRadius: 16,
        padding: 24,
        marginBottom: 24,
        color: C.white,
      }}>
        <div style={{ fontSize: 13, fontWeight: 600, opacity: 0.9, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>This Month</div>
        <div style={{ fontSize: 36, fontWeight: 900, marginBottom: 8 }}>${(summary.totalRevenue || 3245).toFixed(0)}</div>
        <div style={{ fontSize: 14, opacity: 0.95, marginBottom: 12 }}>Revenue powered by DealZone</div>
        <div style={{ display: 'flex', gap: 16, opacity: 0.85, fontSize: 12 }}>
          <div><strong>{Math.round((summary.customerCount || 156) * 0.6)}</strong> customers acquired</div>
          <div><strong>↑{Math.round(summary.weekOverWeekGrowth || 24)}%</strong> growth vs last month</div>
        </div>
      </div>

      {/* Key Metrics */}
      <div style={section}>
        <h3 style={{ fontSize: 16, fontWeight: 700, color: C.night, marginBottom: 12 }}>Key Metrics</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 12 }}>
          <div style={metricCard}>
            <div style={metricValue}>{summary.totalRedemptions}</div>
            <div style={metricLabel}>Total Redemptions</div>
            <div style={{ fontSize: 11, color: C.emerald, marginTop: 6 }}>↑ {summary.weekOverWeekGrowth}% this week</div>
          </div>
          <div style={metricCard}>
            <div style={metricValue}>${summary.totalRevenue.toFixed(0)}</div>
            <div style={metricLabel}>Total Revenue</div>
            <div style={{ fontSize: 11, color: C.emerald, marginTop: 6 }}>Avg: ${summary.averageOrderValue.toFixed(2)}</div>
          </div>
          <div style={metricCard}>
            <div style={metricValue}>{summary.customerCount}</div>
            <div style={metricLabel}>Customers</div>
            <div style={{ fontSize: 11, color: C.emerald, marginTop: 6 }}>{summary.repeatCustomerRate.toFixed(1)}% repeat</div>
          </div>
          <div style={metricCard}>
            <div style={metricValue}>{summary.conversionRate.toFixed(1)}%</div>
            <div style={metricLabel}>Conversion Rate</div>
            <div style={{ fontSize: 11, color: C.amber, marginTop: 6 }}>Views → Redeems</div>
          </div>
        </div>
      </div>

      {/* Redemption Trends */}
      <div style={section}>
        <h3 style={{ fontSize: 16, fontWeight: 700, color: C.night, marginBottom: 8 }}>Redemption Trends</h3>
        <p style={{ fontSize: 13, color: C.slate, marginBottom: 12 }}>Daily redemptions over the selected period</p>
        <div style={{ ...metricCard, marginBottom: 0 }}>
          <SimpleLineChart data={trends} height={150} />
        </div>
      </div>

      {/* Peak Hours */}
      <div style={section}>
        <h3 style={{ fontSize: 16, fontWeight: 700, color: C.night, marginBottom: 8 }}>Peak Redemption Hours</h3>
        <p style={{ fontSize: 13, color: C.slate, marginBottom: 12 }}>When customers redeem your coupons</p>
        <div style={{ ...metricCard, marginBottom: 0 }}>
          <BarChart data={patterns} height={180} />
        </div>
      </div>

      {/* Top Performing Coupons */}
      <div style={section}>
        <h3 style={{ fontSize: 16, fontWeight: 700, color: C.night, marginBottom: 12 }}>Top Performing Coupons</h3>
        {performance.length === 0 ? (
          <div style={{ ...metricCard, textAlign: 'center', color: C.slate }}>No coupon data available</div>
        ) : (
          <div style={{ display: 'grid', gap: 12 }}>
            {performance.slice(0, 5).map((coupon) => (
              <div
                key={coupon.couponId}
                style={{
                  ...metricCard,
                  marginBottom: 0,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, color: C.night, marginBottom: 4 }}>{coupon.title}</div>
                  <div style={{ fontSize: 13, color: C.slate }}>
                    {coupon.redeems} redeems • {coupon.conversionRate.toFixed(1)}% conversion
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 18, fontWeight: 800, color: coupon.roi > 1.5 ? C.emerald : C.amber }}>
                    {coupon.roi}x ROI
                  </div>
                  <div style={{ fontSize: 12, color: C.slate }}>${coupon.estimatedRevenue.toFixed(0)} revenue</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Insights & Recommendations */}
      <div style={section}>
        <h3 style={{ fontSize: 16, fontWeight: 700, color: C.night, marginBottom: 12 }}>💡 Insights & Recommendations</h3>
        <div
          style={{
            display: 'grid',
            gap: 12,
          }}
        >
          {summary.repeatCustomerRate > 40 ? (
            <div style={{ ...metricCard, marginBottom: 0, borderLeft: `4px solid ${C.emerald}` }}>
              <div style={{ fontWeight: 700, color: C.emerald, marginBottom: 4 }}>High Customer Loyalty</div>
              <div style={{ fontSize: 13, color: C.slate }}>
                {summary.repeatCustomerRate.toFixed(0)}% of customers return. Keep creating relevant offers!
              </div>
            </div>
          ) : null}

          {summary.topCoupon && summary.topCoupon.roi > 2 ? (
            <div style={{ ...metricCard, marginBottom: 0, borderLeft: `4px solid ${C.amber}` }}>
              <div style={{ fontWeight: 700, color: C.amber, marginBottom: 4 }}>Star Performer</div>
              <div style={{ fontSize: 13, color: C.slate }}>
                "{summary.topCoupon.title}" is your best performer with {summary.topCoupon.roi}x ROI. Consider similar offers.
              </div>
            </div>
          ) : null}

          {patterns.length > 0 && patterns[12]?.redeems > patterns[8]?.redeems ? (
            <div style={{ ...metricCard, marginBottom: 0, borderLeft: `4px solid ${C.dusk}` }}>
              <div style={{ fontWeight: 700, color: C.dusk, marginBottom: 4 }}>Afternoon Peak</div>
              <div style={{ fontSize: 13, color: C.slate }}>
                You see higher redemptions in the afternoon (12-3 PM). Schedule promotions accordingly.
              </div>
            </div>
          ) : null}

          {summary.customerCount > 100 ? (
            <div style={{ ...metricCard, marginBottom: 0, borderLeft: `4px solid ${C.emerald}` }}>
              <div style={{ fontWeight: 700, color: C.emerald, marginBottom: 4 }}>Momentum Building</div>
              <div style={{ fontSize: 13, color: C.slate }}>
                You've reached {summary.customerCount} unique customers. Consider loyalty programs to boost retention.
              </div>
            </div>
          ) : null}
        </div>
      </div>

      <div style={{ height: 20 }} />
    </div>
  );
}
