import { useState, useEffect, useRef } from "react";
import { SplashScreen, SignUpScreen, SignInScreen, EmailVerificationScreen, MerchantSignUpOptionScreen, BusinessProfileScreen } from "./screens/AuthScreens.jsx";
import { MerchantAnalyticsScreen, MerchantCouponsScreen, MerchantValidatorScreen, MerchantReviewsScreen, MerchantSettingsScreen } from "./screens/MerchantScreens.jsx";
import { AdminDashboardScreen, AdminUsersScreen, AdminBusinessesScreen, AdminModerationScreen, AdminRedemptionsScreen, AdminSettingsScreen } from "./screens/AdminScreens.jsx";
import { RewardsScreen, PunchCardDetailScreen, RedeemRewardScreen } from "./screens/RewardsScreens.jsx";
import { NotificationCenter } from "./components/NotificationCenter.jsx";
import { useNotification } from "./hooks/useNotification.ts";
import { supabase, signOut, isSupabaseConfigured, createBusiness, updateUserRole, createMerchantAnalytics, getCurrentUser } from "./services/api";
import { useBusinesses, useAllCoupons, useZones, useReviews, useSaveCoupon, useCreateRedemption, useCreateReview } from "./hooks/useSupabase";

const BUSINESSES_MOCK = [
  { id:"bab", name:"Barrel & Bean Coffee", initials:"B&B", color:"#6B4C2A", bg:"#F5E6D3", category:"Coffee", dealZoneId:"vintage-park", address:"12340 Vintage Park Blvd, Houston TX", distanceMiles:0.3, hours:[{day:"Mon",open:"7:00 AM",close:"9:00 PM"},{day:"Tue",open:"7:00 AM",close:"9:00 PM"},{day:"Wed",open:"7:00 AM",close:"9:00 PM"},{day:"Thu",open:"7:00 AM",close:"9:00 PM"},{day:"Fri",open:"7:00 AM",close:"9:00 PM"},{day:"Sat",open:"8:00 AM",close:"8:00 PM"},{day:"Sun",open:"9:00 AM",close:"6:00 PM"}], isVerified:true, rating:4.8, reviewCount:342, description:"Specialty coffee and fresh pastries in the heart of Vintage Park.", ownerMessage:"We're so excited to welcome new neighbors this week. Come say hi — your first visit is on us with DealZone!" },
  { id:"vk", name:"Verde Kitchen", initials:"VK", color:"#2D6A4F", bg:"#D8F3DC", category:"Healthy", dealZoneId:"utsa-area", address:"4500 N Loop 1604 W, San Antonio TX", distanceMiles:0.8, hours:[{day:"Mon",open:"11:00 AM",close:"8:00 PM"},{day:"Tue",open:"11:00 AM",close:"8:00 PM"},{day:"Wed",open:"11:00 AM",close:"8:00 PM"},{day:"Thu",open:"11:00 AM",close:"8:00 PM"},{day:"Fri",open:"11:00 AM",close:"9:00 PM"},{day:"Sat",open:"11:00 AM",close:"9:00 PM"},{day:"Sun",open:"12:00 PM",close:"7:00 PM"}], isVerified:true, rating:4.6, reviewCount:124, description:"Fresh grain bowls, salads, and smoothies. Clean eating made easy.", ownerMessage:"Our menu changes seasonally. Ask about our weekly grain bowl special — not on the menu, just for regulars." },
  { id:"lss", name:"Lone Star Slice", initials:"LS", color:"#C2185B", bg:"#FCE4EC", category:"Pizza", dealZoneId:"vintage-park", address:"5201 Bellaire Blvd, Houston TX", distanceMiles:0.5, hours:[{day:"Mon",open:"11:00 AM",close:"10:00 PM"},{day:"Tue",open:"11:00 AM",close:"10:00 PM"},{day:"Wed",open:"11:00 AM",close:"10:00 PM"},{day:"Thu",open:"11:00 AM",close:"10:00 PM"},{day:"Fri",open:"11:00 AM",close:"11:00 PM"},{day:"Sat",open:"11:00 AM",close:"11:00 PM"},{day:"Sun",open:"12:00 PM",close:"9:00 PM"}], isVerified:true, rating:4.4, reviewCount:89, description:"Classic NY-style pizza with fresh ingredients.", ownerMessage:"Thanks for your loyalty! Every slice is made fresh daily." },
  { id:"fit", name:"FitnessPro Gym", initials:"FP", color:"#1565C0", bg:"#E3F2FD", category:"Fitness", dealZoneId:"vintage-park", address:"3200 Bellaire Blvd, Houston TX", distanceMiles:0.9, hours:[{day:"Mon",open:"5:00 AM",close:"10:00 PM"},{day:"Tue",open:"5:00 AM",close:"10:00 PM"},{day:"Wed",open:"5:00 AM",close:"10:00 PM"},{day:"Thu",open:"5:00 AM",close:"10:00 PM"},{day:"Fri",open:"5:00 AM",close:"9:00 PM"},{day:"Sat",open:"7:00 AM",close:"6:00 PM"},{day:"Sun",open:"8:00 AM",close:"6:00 PM"}], isVerified:true, rating:3.2, reviewCount:42, description:"Modern gym with equipment and classes.", ownerMessage:"New member? Ask about our welcome package!" },
  { id:"style", name:"Style & Cut Salon", initials:"SC", color:"#A81B7D", bg:"#F8BBD0", category:"Beauty", dealZoneId:"downtown", address:"789 Main St, Houston TX", distanceMiles:1.2, hours:[{day:"Mon",open:"Closed",close:"Closed"},{day:"Tue",open:"10:00 AM",close:"7:00 PM"},{day:"Wed",open:"10:00 AM",close:"7:00 PM"},{day:"Thu",open:"10:00 AM",close:"7:00 PM"},{day:"Fri",open:"9:00 AM",close:"8:00 PM"},{day:"Sat",open:"9:00 AM",close:"6:00 PM"},{day:"Sun",open:"Closed",close:"Closed"}], isVerified:false, rating:3.5, reviewCount:67, description:"Hair, makeup, and beauty services.", ownerMessage:null },
  { id:"market", name:"Farmer's Market Stand", initials:"FM", color:"#558B2F", bg:"#E8F5E9", category:"Grocery", dealZoneId:"downtown", address:"222 Park Ave, Houston TX", distanceMiles:1.5, hours:[{day:"Mon",open:"Closed",close:"Closed"},{day:"Tue",open:"Closed",close:"Closed"},{day:"Wed",open:"9:00 AM",close:"3:00 PM"},{day:"Thu",open:"9:00 AM",close:"3:00 PM"},{day:"Fri",open:"9:00 AM",close:"5:00 PM"},{day:"Sat",open:"8:00 AM",close:"4:00 PM"},{day:"Sun",open:"Closed",close:"Closed"}], isVerified:true, rating:4.9, reviewCount:156, description:"Fresh, local produce and organic goods.", ownerMessage:"Closed today? Visit us Wed-Sat for fresh picks!" },
];

const COUPONS_MOCK = [
  { id:"bab-20off", businessId:"bab", title:"20% Off Any Drink", offerType:"percent", discountValue:"20% OFF", description:"Get 20% off any drink. Valid in-store only. One per customer. Cannot be combined with other offers.", category:"Coffee", startDate:"2026-07-01", expiryDate:"2026-07-16", validDays:["Mon","Tue","Wed","Thu","Fri"], validHours:{start:"2:00 PM",end:"5:00 PM"}, remainingQty:null, totalQty:null, perCustomerLimit:1, minimumPurchase:null, isStackable:false, terms:"Valid Mon–Fri 2–5 PM only. One per customer per day. Cannot be combined with other offers or rewards. In-store only.", isTuesdayDeal:false, isLive:false, status:"active", amountSavedEstimate:1.60, whyReasons:["Near your selected Deal Zone","Matches Coffee you've viewed","New this week"] },
  { id:"vk-bogo", businessId:"vk", title:"Buy 1 Get 1 Grain Bowls", offerType:"bogo", discountValue:"BOGO", description:"Buy any grain bowl, get one free. Today only, 11 AM–3 PM.", category:"Healthy", startDate:"2026-07-16", expiryDate:"2026-07-16", validDays:["Wed"], validHours:{start:"11:00 AM",end:"3:00 PM"}, remainingQty:8, totalQty:20, perCustomerLimit:1, minimumPurchase:null, isStackable:false, terms:"One per customer. Grain bowls only. Equal or lesser value item is free. Cannot be combined.", isTuesdayDeal:false, isLive:true, status:"active", amountSavedEstimate:12.00, whyReasons:["Live deal — ends today","Near your selected Deal Zone","High-value offer this week"] },
  { id:"bab-tuesday", businessId:"bab", title:"Free Pastry with Any Drink", offerType:"freeItem", discountValue:"FREE", description:"Get a free pastry with any drink purchase. Tuesday Deal Drop exclusive.", category:"Coffee", startDate:"2026-07-22", expiryDate:"2026-07-22", validDays:["Tue"], validHours:null, remainingQty:30, totalQty:30, perCustomerLimit:1, minimumPurchase:null, isStackable:false, terms:"Valid Tuesdays only. One per customer per Tuesday. While supplies last.", isTuesdayDeal:true, isLive:false, status:"scheduled", amountSavedEstimate:4.50, whyReasons:["Deal Drop Tuesday exclusive","Near your selected Deal Zone","New this week"] },
  { id:"bab-expired", businessId:"bab", title:"Holiday Blend 30% Off", offerType:"percent", discountValue:"30% OFF", description:"Expired offer. Was valid July 1-15.", category:"Coffee", startDate:"2026-07-01", expiryDate:"2026-07-15", validDays:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"], validHours:null, remainingQty:null, totalQty:null, perCustomerLimit:1, minimumPurchase:null, isStackable:false, terms:"Expired offer.", isTuesdayDeal:false, isLive:false, status:"expired", amountSavedEstimate:2.40, whyReasons:[] },
  { id:"fit-trial", businessId:"fit", title:"7-Day Free Trial", offerType:"freeItem", discountValue:"FREE", description:"Start your fitness journey with a free week. No commitment required.", category:"Fitness", startDate:"2026-07-16", expiryDate:"2026-09-30", validDays:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"], validHours:null, remainingQty:5, totalQty:15, perCustomerLimit:1, minimumPurchase:null, isStackable:false, terms:"New members only. Valid once per person.", isTuesdayDeal:false, isLive:true, status:"active", amountSavedEstimate:25.00, whyReasons:["Only 5 left","High-value offer","Popular this week"] },
  { id:"style-haircut", businessId:"style", title:"Haircut + Style Bundle", offerType:"percent", discountValue:"$15 OFF", description:"Any haircut and styling service. First-time customers welcome.", category:"Beauty", startDate:"2026-07-16", expiryDate:"2026-08-31", validDays:["Tue","Wed","Thu","Fri","Sat"], validHours:null, remainingQty:2, totalQty:25, perCustomerLimit:1, minimumPurchase:null, isStackable:false, terms:"Valid Tue-Sat. Must be booked 24 hours in advance.", isTuesdayDeal:false, isLive:true, status:"active", amountSavedEstimate:15.00, whyReasons:["Only 2 spots left","Closing soon (expires Aug 31)","New business"] },
  { id:"market-organic", businessId:"market", title:"$10 Off Organic Bundle", offerType:"percent", discountValue:"$10 OFF", description:"Any $30+ organic produce bundle. Farmers market hours only.", category:"Grocery", startDate:"2026-07-16", expiryDate:"2026-07-31", validDays:["Wed","Thu","Fri","Sat"], validHours:{start:"8:00 AM",end:"2:00 PM"}, remainingQty:null, totalQty:null, perCustomerLimit:1, minimumPurchase:30, isStackable:false, terms:"Min $30 purchase. Wed-Sat, 8 AM-2 PM only.", isTuesdayDeal:false, isLive:false, status:"active", amountSavedEstimate:10.00, whyReasons:["Limited hours (Wed-Sat 8 AM-2 PM)","Near your location","Organic produce"] },
  { id:"lss-limited", businessId:"lss", title:"Free Garlic Knot", offerType:"freeItem", discountValue:"FREE", description:"One free garlic knot with any pizza purchase.", category:"Pizza", startDate:"2026-07-16", expiryDate:"2026-07-22", validDays:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"], validHours:null, remainingQty:0, totalQty:20, perCustomerLimit:1, minimumPurchase:null, isStackable:false, terms:"While supplies last. One per customer.", isTuesdayDeal:false, isLive:true, status:"active", amountSavedEstimate:2.50, whyReasons:["Sold out today","Popular offer","Valid through Wed"] },
];

const REVIEWS_MOCK = [
  { id:"r1", businessId:"bab", couponId:"bab-20off", authorName:"Sarah M.", authorInitials:"SM", authorColor:"#7C3AED", rating:5, text:"Great coffee and fast service! The mocha was amazing. Coupon worked perfectly.", tags:["Easy redemption","Friendly staff","Great value"], isVerified:true, submittedAt:"2 days ago", helpfulVotes:12, businessReply:null },
  { id:"r2", businessId:"bab", couponId:"bab-20off", authorName:"Marcus T.", authorInitials:"MT", authorColor:"#059669", rating:4, text:"Love this spot. The 20% off made it even better. Only wish the line wasn't so long on Fridays.", tags:["Great value","Terms were clear"], isVerified:true, submittedAt:"5 days ago", helpfulVotes:8, businessReply:"Thanks Marcus! We're adding a second register on Fridays starting next month. Hope to see you again!" },
  { id:"r3", businessId:"bab", couponId:"bab-20off", authorName:"Priya K.", authorInitials:"PK", authorColor:"#DC2626", rating:3, text:"Coffee was good but the cashier didn't know about the DealZone offer at first. Had to show the screen twice. Got it sorted eventually.", tags:["Coupon issue","Great value"], isVerified:true, submittedAt:"1 week ago", helpfulVotes:5, businessReply:"Thanks for the honest feedback, Priya. We've since trained all staff on DealZone scanning. Sorry for the hassle!" },
  { id:"r4", businessId:"fit", couponId:"fit-trial", authorName:"Alex J.", authorInitials:"AJ", authorColor:"#0891B2", rating:2, text:"Facility is aging and equipment feels worn. Staff was friendly but equipment needs updating. Not worth full price.", tags:["Equipment dated","Good service"], isVerified:true, submittedAt:"3 days ago", helpfulVotes:3, businessReply:null },
  { id:"r5", businessId:"fit", couponId:"fit-trial", authorName:"Jordan P.", authorInitials:"JP", authorColor:"#059669", rating:4, text:"Great introductory experience. Classes are well-run, though it gets crowded during peak hours. Good value with the deal.", tags:["Good classes","Can get crowded"], isVerified:true, submittedAt:"5 days ago", helpfulVotes:7, businessReply:"Thanks for trying us out! Our new morning class schedule should help with crowding." },
  { id:"r6", businessId:"style", couponId:"style-haircut", authorName:"Morgan R.", authorInitials:"MR", authorColor:"#7C3AED", rating:3, text:"Nice cut but took longer than expected. Stylist was skilled but booking system seems disorganized.", tags:["Good haircut","Wait time"], isVerified:false, submittedAt:"2 days ago", helpfulVotes:2, businessReply:null },
  { id:"r7", businessId:"market", couponId:"market-organic", authorName:"Casey W.", authorInitials:"CW", authorColor:"#059B5D", rating:5, text:"Freshest produce in the area. Selection is amazing. The DealZone offer makes it even better. Worth the trip.", tags:["Fresh produce","Great value","Organic"], isVerified:true, submittedAt:"Yesterday", helpfulVotes:12, businessReply:null },
];

const PUNCH_CARDS_MOCK = [
  { id:"pc-bab", programId:"prog-bab", businessId:"bab", currentProgress:8, isCompleted:false, rewardDescription:"Free 12oz drink", threshold:10 },
  { id:"pc-lss", programId:"prog-lss", businessId:"lss", currentProgress:3, isCompleted:false, rewardDescription:"Free personal pizza", threshold:5 },
];

const EARNED_REWARDS_MOCK = [
  { id:"ereward-bab-001", businessId:"bab", source:"feedback", rewardType:"bonus_punch", description:"+1 Bonus punch · For next visit", redemptionCode:"EARN-BAB-001", issuedAt:"2026-07-14", expiresAt:"2026-08-30", redeemedAt:null, status:"available" },
  { id:"ereward-lss-001", businessId:"lss", source:"feedback", rewardType:"return_coupon", description:"$2 off your next visit", redemptionCode:"EARN-LSS-002", issuedAt:"2026-07-10", expiresAt:"2026-08-28", redeemedAt:null, status:"available" },
];

const ZONES_MOCK = [
  { id:"vintage-park", name:"Vintage Park", description:"Upscale shopping & dining district", dealCount:8, businessCount:3, distanceMiles:0.3, popularity:92, categories:["Coffee","Pizza","Fitness"] },
  { id:"downtown", name:"Downtown", description:"Historic center with diverse restaurants", dealCount:12, businessCount:6, distanceMiles:1.8, popularity:78, categories:["Dining","Beauty","Grocery"] },
  { id:"midtown", name:"Midtown", description:"Trendy cafes and creative spaces", dealCount:6, businessCount:4, distanceMiles:2.1, popularity:85, categories:["Coffee","Creative"] },
  { id:"uptown", name:"Uptown", description:"Premium shopping and services", dealCount:4, businessCount:2, distanceMiles:3.2, popularity:68, categories:["Beauty","Fitness"] },
  { id:"waterfront", name:"Waterfront", description:"Casual dining with river views", dealCount:5, businessCount:3, distanceMiles:2.5, popularity:71, categories:["Dining","Coffee"] },
];

const MERCHANT_ANALYTICS_MOCK = {
  business_id: "demo-business",
  total_redemptions: 247,
  total_amount_given: 1240.50,
  active_campaigns: 5,
  views_this_week: 1203,
  redeems_this_week: 45,
  conversion_rate: 3.7,
  roi_estimate: 2.4,
  top_performing_coupon: "BOGO Coffee",
  customer_count: 156
};

const MERCHANT_COUPONS_MOCK = [
  { id: "m1", businessId: "demo-business", title: "20% OFF Coffee", offerType: "percent", discountValue: "20% OFF", status: "active", isLive: true, validDays: ["Mon","Tue","Wed","Thu","Fri"], expiryDate: "2026-07-31", views: 342, redeems: 28, roi: 2.1 },
  { id: "m2", businessId: "demo-business", title: "BOGO Pastry", offerType: "bogo", discountValue: "BOGO", status: "active", isLive: false, validDays: ["Sat","Sun"], expiryDate: "2026-08-15", views: 156, redeems: 12, roi: 1.8 },
  { id: "m3", businessId: "demo-business", title: "Free Upgrade", offerType: "freeItem", discountValue: "FREE", status: "paused", isLive: false, validDays: ["Wed"], expiryDate: "2026-07-25", views: 89, redeems: 0, roi: 0 },
];

// ── Helpers ────────────────────────────────────────────────────
function deriveIsOpen(hours) {
  const days=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"], now=new Date(), dayName=days[now.getDay()], entry=hours.find(h=>h.day===dayName);
  if(!entry) return false;
  const toMin=(str)=>{ const m=str.match(/(\d+):(\d+) (AM|PM)/); let h=parseInt(m[1]); if(m[3]==="PM"&&h!==12) h+=12; if(m[3]==="AM"&&h===12) h=0; return h*60+parseInt(m[2]); };
  const cur=now.getHours()*60+now.getMinutes();
  return cur>=toMin(entry.open)&&cur<toMin(entry.close);
}
function getTodayClose(hours){ const days=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"]; const e=hours.find(h=>h.day===days[new Date().getDay()]); return e?e.close:null; }
function deriveBadges(coupon){ const b=[], today=new Date().toISOString().split("T")[0]; if(coupon.isTuesdayDeal) b.push("NEW TUESDAY"); if(coupon.isLive) b.push("LIVE"); if(coupon.expiryDate===today) b.push("ENDS TODAY"); if(coupon.remainingQty!==null&&coupon.remainingQty<=10) b.push(`ONLY ${coupon.remainingQty} LEFT`); return b; }
function getGlowStyle(coupon){ if(coupon.isLive) return"0 0 0 2px rgba(239,68,68,0.5),0 0 14px rgba(239,68,68,0.18)"; const today=new Date().toISOString().split("T")[0]; if(coupon.startDate===today) return"0 0 0 2px rgba(245,158,11,0.6),0 0 14px rgba(245,158,11,0.18)"; if(coupon.isTuesdayDeal) return"0 0 0 2px rgba(76,70,168,0.5),0 0 14px rgba(245,158,11,0.12)"; return"0 1px 4px rgba(26,23,64,0.09)"; }

function generateSVGQR(code) {
  const size=21, cells=[];
  let seed=0; for(let i=0;i<code.length;i++) seed+=code.charCodeAt(i);
  const rand=(x,y)=>{ const n=Math.sin(seed+x*37+y*13)*10000; return n-Math.floor(n); };
  const finder=(ox,oy)=>{ for(let r=0;r<7;r++) for(let c=0;c<7;c++){ const fill=r===0||r===6||c===0||c===6||(r>=2&&r<=4&&c>=2&&c<=4); cells.push({x:ox+c,y:oy+r,fill}); } };
  finder(0,0); finder(14,0); finder(0,14);
  for(let r=0;r<size;r++) for(let c=0;c<size;c++){ const inF=(r<8&&c<8)||(r<8&&c>=13)||(r>=13&&c<8); if(!inF) cells.push({x:c,y:r,fill:rand(c,r)>0.45}); }
  const cs=8;
  return (<svg width={size*cs} height={size*cs} viewBox={`0 0 ${size*cs} ${size*cs}`}><rect width="100%" height="100%" fill="white"/>{cells.map((cell,i)=>cell.fill?<rect key={i} x={cell.x*cs} y={cell.y*cs} width={cs} height={cs} fill="#1A1740"/>:null)}</svg>);
}

function generateSVGBarcode(code, size="full") {
  let seed=0; for(let i=0;i<code.length;i++) seed+=code.charCodeAt(i);
  const mulberry32=(a)=>{ return ()=>{ a|=0; a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return((t^t>>>14)>>>0)/4294967296; } };
  const rng=mulberry32(seed);
  const bars=[]; for(let i=0;i<40;i++){ bars.push(rng()>0.5?1:0); }
  if(size==="preview") { const w=1.5, h=32; return (<svg width={bars.length*w} height={h} viewBox={`0 0 ${bars.length*w} ${h}`}><rect width="100%" height="100%" fill="white"/>{bars.map((b,i)=>b?<rect key={i} x={i*w} y={2} width={w} height={h-4} fill="#1A1740"/>:null)}</svg>); }
  const w=3, h=80;
  return (<svg width={bars.length*w} height={h+24} viewBox={`0 0 ${bars.length*w} ${h+24}`} xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="white"/>{bars.map((b,i)=>b?<rect key={i} x={i*w} y={4} width={w} height={h} fill="#1A1740"/>:null)}<text x={bars.length*w/2} y={h+20} textAnchor="middle" fontSize="12" fontWeight="600" fontFamily="'JetBrains Mono',monospace" fill="#1A1740">{code}</text></svg>);
}

// ── Design Tokens ──────────────────────────────────────────────
const C = { ink:"#1A1740", night:"#2D2A6E", dusk:"#4C46A8", amber:"#F59E0B", amberSoft:"#FEF3C7", emerald:"#10B981", emeraldSoft:"#D1FAE5", surface:"#F8F7FF", card:"#FFFFFF", slate:"#64748B", muted:"#E2E1F0", error:"#EF4444", errorSoft:"#FEE2E2", sim:"#7C3AED", simSoft:"#EDE9FE", white:"#FFFFFF" };
const card = { backgroundColor:C.card, borderRadius:16, padding:16, marginBottom:12 };
const primaryBtn = { backgroundColor:C.amber, color:C.ink, fontWeight:700, fontSize:15, padding:"12px 20px", borderRadius:999, border:"none", cursor:"pointer", width:"100%", fontFamily:"inherit" };
const secondaryBtn = { backgroundColor:"transparent", color:C.dusk, fontWeight:600, fontSize:14, padding:"11px 20px", borderRadius:999, border:`2px solid ${C.dusk}`, cursor:"pointer", width:"100%", fontFamily:"inherit" };
const bottomNav = { position:"fixed", bottom:0, left:"50%", transform:"translateX(-50%)", width:"100%", maxWidth:430, backgroundColor:C.card, borderTop:`1px solid ${C.muted}`, display:"flex", zIndex:40, paddingBottom:`max(8px, env(safe-area-inset-bottom))` };

function badgeStyle(type) {
  const map={"NEW TUESDAY":{bg:C.amberSoft,color:"#78350F",border:"#FDE68A"},"LIVE":{bg:C.errorSoft,color:"#991B1B",border:"#FCA5A5"},"ENDS TODAY":{bg:C.errorSoft,color:"#991B1B",border:"#FCA5A5"},"VERIFIED":{bg:C.emeraldSoft,color:"#065F46",border:"#A7F3D0"},"ONLY":{bg:C.amberSoft,color:"#78350F",border:"#FDE68A"},"SIMULATED":{bg:C.simSoft,color:C.sim,border:"#C4B5FD"},"REWARD MEMBER":{bg:C.simSoft,color:"#4C1D95",border:"#C4B5FD"}};
  const key=Object.keys(map).find(k=>type.startsWith(k))||"VERIFIED", t=map[key];
  return {backgroundColor:t.bg,color:t.color,border:`1px solid ${t.border}`,borderRadius:6,padding:"2px 8px",fontSize:11,fontWeight:600,display:"inline-flex",alignItems:"center",gap:4,whiteSpace:"nowrap"};
}

// ── Logo ───────────────────────────────────────────────────────
function Logo({ size=56 }) {
  return (
    <svg width={size} height={size+16} viewBox="0 0 56 72" xmlns="http://www.w3.org/2000/svg">
      <circle cx={28} cy={28} r={28} fill="#1E1B4B"/>
      <text x={28} y={35} fontSize="24" fontWeight="900" fill="white" textAnchor="middle" fontFamily="'DM Sans',sans-serif">DZ</text>
      <polygon points="28,48 22,58 34,58" fill="#F59E0B"/>
      <text x={28} y={70} fontSize="11" fontWeight="700" fill="#1A1740" textAnchor="middle" fontFamily="'DM Sans',sans-serif">DealZone</text>
    </svg>
  );
}

// ── Atoms ──────────────────────────────────────────────────────
function Biz({ b, size=44 }) { return <div style={{width:size,height:size,borderRadius:"50%",backgroundColor:b.bg,color:b.color,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,fontSize:size*0.3,flexShrink:0,fontFamily:"'DM Sans',sans-serif"}}>{b.initials}</div>; }
function Badge({ type }) { const icons={"NEW TUESDAY":"⭐","LIVE":"🔴","ENDS TODAY":"⏰","VERIFIED":"✓","SIMULATED":"⚗","REWARD MEMBER":"🎁"}; const icon=Object.keys(icons).find(k=>type.startsWith(k)); return <span style={badgeStyle(type)}>{icon&&icons[icon]} {type}</span>; }
function Stars({ r, size=14 }) { return <span style={{display:"inline-flex",gap:1}}>{[1,2,3,4,5].map(i=><span key={i} style={{color:i<=Math.round(r)?C.amber:C.muted,fontSize:size}}>★</span>)}</span>; }
function Dots({ current, total, color=C.dusk }) { return <div style={{display:"flex",gap:5,flexWrap:"wrap"}}>{Array.from({length:total}).map((_,i)=><div key={i} style={{width:14,height:14,borderRadius:"50%",backgroundColor:i<current?color:C.muted,border:`2px solid ${i<current?color:C.muted}`}}/>)}</div>; }
function SimLabel({ label="SIMULATED" }) { return <span style={{...badgeStyle("SIMULATED"),fontSize:10}}>⚗ {label}</span>; }
function Toast({ message, onDone }) { useEffect(()=>{const t=setTimeout(onDone,2200);return()=>clearTimeout(t);},[onDone]); return <div style={{position:"fixed",top:60,left:"50%",transform:"translateX(-50%)",backgroundColor:C.emerald,color:"white",padding:"10px 20px",borderRadius:10,fontSize:14,fontWeight:600,zIndex:100,whiteSpace:"nowrap",boxShadow:"0 4px 16px rgba(0,0,0,0.2)"}} role="status" aria-live="polite" aria-atomic="true">✓ {message}</div>; }

function WhyThisDeal({ reasons }) {
  const [open,setOpen]=useState(false);
  return <div><button aria-label={open?"Hide why this deal":"Show why this deal"} aria-expanded={open} onClick={()=>setOpen(o=>!o)} style={{background:"none",border:"none",color:C.dusk,fontSize:12,fontWeight:600,cursor:"pointer",padding:0,display:"flex",alignItems:"center",gap:4}}>ℹ Why this deal? {open?"▲":"▼"}</button>{open&&<div style={{marginTop:6,backgroundColor:C.surface,borderRadius:8,padding:"8px 12px"}} role="region" aria-live="polite">{reasons.map((r,i)=><div key={i} style={{fontSize:12,color:C.slate,marginBottom:3}}>• {r}</div>)}</div>}</div>;
}

// ── CouponCard ─────────────────────────────────────────────────
function CouponCard({ coupon, onRedeem, onDetail, saved, onSave }) {
  const b=BUSINESSES.find(x=>x.id===coupon.businessId), badges=deriveBadges(coupon), isOpen=b?deriveIsOpen(b.hours):false, closeTime=b?getTodayClose(b.hours):null;
  const isSoldOut=coupon.remainingQty!==null&&coupon.remainingQty<=0;
  const isExpired=new Date(coupon.expiryDate)<new Date();
  const canRedeem=isOpen&&!isSoldOut&&!isExpired;
  return (
    <div style={{...card,boxShadow:getGlowStyle(coupon),marginBottom:14,opacity:isSoldOut||isExpired?0.6:1}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
        <div style={{display:"flex",alignItems:"center",gap:10}}>{b&&<Biz b={b} size={42}/>}<div><div style={{fontWeight:700,fontSize:14,color:C.ink,fontFamily:"'DM Sans',sans-serif"}}>{b?.name}</div><div style={{fontSize:12,color:C.slate}}>{b?.category} · {b?.distanceMiles} mi</div></div></div>
        <div style={{display:"flex",alignItems:"center",gap:8}}>{b?.isVerified&&<span style={{fontSize:12,color:C.emerald,fontWeight:600}}>✓ Verified</span>}<button aria-label={saved?"Unsave coupon":"Save coupon"} onClick={onSave} disabled={!canRedeem} style={{background:"none",border:"none",cursor:canRedeem?"pointer":"not-allowed",fontSize:20,color:saved?C.error:C.muted,padding:2,opacity:canRedeem?1:0.5}}>{saved?"♥":"♡"}</button></div>
      </div>
      <div style={{marginBottom:8}}><div style={{fontSize:26,fontWeight:800,color:C.ink,fontFamily:"'DM Sans',sans-serif",lineHeight:1.1}}>{isSoldOut?"Sold Out":isExpired?"Expired":coupon.discountValue}</div><div style={{fontSize:13,color:C.slate,marginTop:2}}>{coupon.title}</div></div>
      {badges.length>0&&<div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:10}}>{badges.map(b=><Badge key={b} type={b}/>)}</div>}
      <div style={{display:"flex",gap:12,fontSize:12,color:C.slate,marginBottom:8,alignItems:"center",flexWrap:"wrap"}}>
        <span>📍 {b?.distanceMiles} mi</span>
        <span style={{display:"flex",alignItems:"center",gap:4}}><span style={{width:8,height:8,borderRadius:"50%",backgroundColor:isOpen?C.emerald:C.error,display:"inline-block"}}/>{isOpen?`Open · Closes ${closeTime}`:"Closed"}</span>
        {coupon.validHours&&<span>🕐 {coupon.validHours.start}–{coupon.validHours.end}</span>}
        {isSoldOut&&<span style={{color:C.error,fontWeight:600}}>Out of stock</span>}
      </div>
      <WhyThisDeal reasons={coupon.whyReasons}/>
      <div style={{display:"flex",gap:10,marginTop:12}}><button onClick={onRedeem} disabled={!canRedeem} style={{...primaryBtn,flex:1,opacity:canRedeem?1:0.45,cursor:canRedeem?"pointer":"not-allowed"}}>{isSoldOut?"Sold Out":isExpired?"Expired":"Redeem"}</button><button onClick={onDetail} style={{...secondaryBtn,flex:1}}>See Details</button></div>
    </div>
  );
}

// ── CUSTOMER ONBOARDING ───────────────────────────────────────────
function OnboardingScreen({ state, dispatch }) {
  const { onboardingStep, selectedZoneOnboarding, selectedCategoriesOnboarding } = state;

  if (onboardingStep === 1) {
    return (
      <div style={{ padding: 24, paddingBottom: 100, textAlign: "center" }}>
        <div style={{ fontSize: 48, marginBottom: 20 }}>🎉</div>
        <h1 style={{ fontSize: 28, fontWeight: 800, color: C.ink, marginBottom: 12, fontFamily: "'DM Sans',sans-serif" }}>Welcome to DealZone</h1>
        <p style={{ fontSize: 15, color: C.slate, lineHeight: 1.6, marginBottom: 32, maxWidth: 300, margin: "0 auto 32px" }}>Discover exclusive deals in your neighborhood and save on your favorite places.</p>

        <div style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 64, marginBottom: 16 }}>📍</div>
          <div style={{ fontSize: 14, fontWeight: 600, color: C.ink, marginBottom: 8 }}>Step 1: Pick Your Neighborhood</div>
          <p style={{ fontSize: 12, color: C.slate, marginBottom: 16 }}>We'll show you deals relevant to your area</p>
        </div>

        <button
          onClick={() => dispatch({ type: "SET_ONBOARDING_ZONE", zoneId: ZONES_MOCK[0]?.id })}
          style={{
            backgroundColor: C.amber,
            color: C.ink,
            border: "none",
            borderRadius: 20,
            padding: "14px 28px",
            fontSize: 15,
            fontWeight: 700,
            cursor: "pointer",
            fontFamily: "inherit",
            width: "100%",
            maxWidth: 280,
            margin: "0 auto"
          }}
        >
          Select Zone →
        </button>
      </div>
    );
  }

  if (onboardingStep === 2) {
    const categories = ["Food & Dining", "Shopping", "Entertainment", "Beauty & Wellness", "Services"];
    return (
      <div style={{ padding: 24, paddingBottom: 100 }}>
        <button onClick={() => dispatch({ type: "SET_ONBOARDING_ZONE", zoneId: null })} style={{ background: "none", border: "none", color: C.dusk, cursor: "pointer", fontSize: 16, marginBottom: 20, fontWeight: 600 }}>← Back</button>

        <h1 style={{ fontSize: 28, fontWeight: 800, color: C.ink, marginBottom: 12, fontFamily: "'DM Sans',sans-serif" }}>Interests</h1>
        <p style={{ fontSize: 14, color: C.slate, marginBottom: 24 }}>Step 2: Pick categories you care about</p>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 24 }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                const updated = selectedCategoriesOnboarding.includes(cat)
                  ? selectedCategoriesOnboarding.filter(c => c !== cat)
                  : [...selectedCategoriesOnboarding, cat];
                dispatch({ type: "SET_ONBOARDING_CATEGORIES", categories: updated });
              }}
              style={{
                padding: 16,
                borderRadius: 12,
                border: `2px solid ${selectedCategoriesOnboarding.includes(cat) ? C.amber : C.muted}`,
                backgroundColor: selectedCategoriesOnboarding.includes(cat) ? C.amberSoft : C.white,
                color: C.ink,
                fontWeight: 600,
                fontSize: 13,
                cursor: "pointer",
                transition: "all 0.2s",
                fontFamily: "inherit"
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <button
          onClick={() => dispatch({ type: "COMPLETE_ONBOARDING" })}
          disabled={selectedCategoriesOnboarding.length === 0}
          style={{
            backgroundColor: C.amber,
            color: C.ink,
            border: "none",
            borderRadius: 20,
            padding: "14px 28px",
            fontSize: 15,
            fontWeight: 700,
            cursor: selectedCategoriesOnboarding.length === 0 ? "not-allowed" : "pointer",
            fontFamily: "inherit",
            width: "100%",
            opacity: selectedCategoriesOnboarding.length === 0 ? 0.5 : 1
          }}
        >
          Start Shopping →
        </button>
      </div>
    );
  }

  return null;
}

// ── HOME SCREEN ────────────────────────────────────────────────
function HomeScreen({ state, dispatch, onToggleSave }) {
  const [searchQuery,setSearchQuery]=useState("");
  const filteredCoupons=searchQuery.trim()===''?COUPONS.filter(c=>c.status==="active"):COUPONS.filter(c=>{const b=BUSINESSES.find(x=>x.id===c.businessId);const q=searchQuery.toLowerCase();return c.status==="active"&&(c.title.toLowerCase().includes(q)||c.description.toLowerCase().includes(q)||(b?.name||"").toLowerCase().includes(q));});
  return (
    <div style={{paddingBottom:80}}>
      <div style={{backgroundColor:C.night,padding:"12px 16px 14px",position:"sticky",top:0,zIndex:30}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div style={{display:"flex",alignItems:"center",gap:8}}><span style={{color:C.white,fontSize:14,fontWeight:700,fontFamily:"'DM Sans',sans-serif"}}>📍 Vintage Park</span><span style={{color:C.amber,fontSize:11}}>▼</span></div>
          <button aria-label="Notifications" style={{background:"none",border:"none",color:C.white,fontSize:20,cursor:"pointer",padding:0}}>{state.unreadNotifications>0?'🔔':'🔔'}</button>
        </div>
        <input type="text" placeholder="Search deals, businesses…" value={searchQuery} onChange={e=>setSearchQuery(e.target.value)} aria-label="Search deals and businesses" style={{backgroundColor:"rgba(255,255,255,0.12)",borderRadius:10,padding:"9px 14px",display:"flex",alignItems:"center",gap:8,marginTop:10,width:"100%",border:"none",color:"rgba(255,255,255,0.9)",fontSize:14,fontFamily:"inherit"}}/>
      </div>
      <div style={{padding:"16px 16px 0"}}>
        <div style={{marginBottom:14}}><div style={{fontSize:22,fontWeight:800,color:C.ink,fontFamily:"'DM Sans',sans-serif"}}>Hey, Kristal 👋</div><div style={{fontSize:14,color:C.slate,marginTop:2}}>5 new deals nearby</div></div>
        <div style={{backgroundColor:C.amberSoft,borderLeft:`4px solid ${C.amber}`,borderRadius:10,padding:"10px 14px",marginBottom:16,display:"flex",gap:20,flexWrap:"wrap"}}>
          {[{icon:"🎁",val:"2 rewards",sub:"almost ready"},{icon:"⏰",val:"1 expiring",sub:"today"},{icon:"💰",val:"$146",sub:"saved this year"}].map(item=>(
            <div key={item.val} style={{display:"flex",alignItems:"center",gap:6}}><span style={{fontSize:16}}>{item.icon}</span><div><div style={{fontSize:13,fontWeight:700,color:C.ink,fontFamily:"'DM Sans',sans-serif"}}>{item.val}</div><div style={{fontSize:11,color:C.slate}}>{item.sub}</div></div></div>
          ))}
        </div>
        {/* Deal Drop Tuesday */}
        <div style={{background:`linear-gradient(135deg,${C.night} 60%,#3D3A8E)`,borderRadius:14,padding:"14px 16px",marginBottom:18,position:"relative",overflow:"hidden"}}>
          <div style={{position:"absolute",top:-8,right:8,fontSize:80,fontWeight:900,color:"rgba(245,158,11,0.08)",fontFamily:"'DM Sans',sans-serif",lineHeight:1}}>T</div>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
            <div><div style={{fontSize:11,color:C.amber,fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",marginBottom:4}}>Deal Drop Tuesday</div><div style={{fontSize:17,fontWeight:800,color:C.white,fontFamily:"'DM Sans',sans-serif"}}>Fresh deals every Tuesday</div><div style={{fontSize:12,color:"rgba(255,255,255,0.6)",marginTop:3}}>Next Drop · 3 days away</div></div>
            <button onClick={()=>dispatch({type:"VIEW_DEAL_DROP"})} style={{backgroundColor:C.amber,color:C.ink,border:"none",borderRadius:20,padding:"6px 14px",fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:"inherit",whiteSpace:"nowrap",marginTop:2}}>See all</button>
          </div>
          <div style={{display:"flex",gap:10,marginTop:12,overflowX:"auto",paddingBottom:4}}>
            {COUPONS.filter(c=>c.isTuesdayDeal).concat([COUPONS[0]]).map(c=>{const biz=BUSINESSES.find(b=>b.id===c.businessId); return (
              <div key={c.id} onClick={()=>dispatch({type:"VIEW_COUPON",couponId:c.id})} style={{backgroundColor:"rgba(255,255,255,0.1)",borderRadius:10,padding:"10px 12px",minWidth:140,cursor:"pointer",flexShrink:0,border:`1px solid rgba(245,158,11,0.3)`}}>
                <div style={{fontSize:11,color:"rgba(255,255,255,0.7)",marginBottom:4}}>{biz?.name}</div>
                <div style={{fontSize:16,fontWeight:800,color:C.amber,fontFamily:"'DM Sans',sans-serif"}}>{c.discountValue}</div>
                <div style={{fontSize:11,color:"rgba(255,255,255,0.6)",marginTop:2}}>{c.isTuesdayDeal?"📅 Tue only":c.validDays?.join(", ")}</div>
              </div>
            );})}
          </div>
        </div>
        {/* Best Nearby */}
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}><div style={{fontSize:17,fontWeight:800,color:C.ink,fontFamily:"'DM Sans',sans-serif"}}>Best Nearby</div><button aria-label="See all deals" style={{background:"none",border:"none",color:C.dusk,fontSize:13,fontWeight:600,cursor:"pointer",fontFamily:"inherit"}}>See all</button></div>
        {filteredCoupons.length>0?filteredCoupons.map(coupon=>(
          <CouponCard key={coupon.id} coupon={coupon} saved={state.savedCoupons.includes(coupon.id)} onSave={()=>onToggleSave(coupon.id)} onRedeem={()=>dispatch({type:"START_REDEEM",couponId:coupon.id})} onDetail={()=>dispatch({type:"VIEW_COUPON",couponId:coupon.id})}/>
        )):<div style={{padding:"20px 16px",textAlign:"center",color:C.slate}}>No deals match your search</div>}
        {/* Reward almost complete */}
        <div style={{fontSize:17,fontWeight:800,color:C.ink,fontFamily:"'DM Sans',sans-serif",marginBottom:12,marginTop:4}}>Reward Almost Complete</div>
        <div style={{...card,boxShadow:`0 0 0 2px ${C.emerald}50,0 0 10px ${C.emerald}20`}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
            <div style={{display:"flex",alignItems:"center",gap:10}}><Biz b={BUSINESSES[0]} size={38}/><div><div style={{fontWeight:700,fontSize:14,color:C.ink,fontFamily:"'DM Sans',sans-serif"}}>Barrel & Bean Coffee</div><div style={{fontSize:12,color:C.slate}}>8 of 10 drinks</div></div></div>
            <button onClick={()=>dispatch({type:"SET_TAB",tab:"rewards"})} style={{background:"none",border:"none",color:C.dusk,fontSize:12,fontWeight:600,cursor:"pointer",fontFamily:"inherit"}}>View card →</button>
          </div>
          <div style={{height:8,backgroundColor:C.muted,borderRadius:999,overflow:"hidden"}}><div style={{height:"100%",width:"80%",background:`linear-gradient(90deg,${C.dusk},${C.amber})`,borderRadius:999}}/></div>
          <div style={{fontSize:12,color:C.slate,marginTop:6}}>Next: Free 12oz drink</div>
        </div>
      </div>
    </div>
  );
}

// ── DEAL DROP TUESDAY ──────────────────────────────────────────
function DealDropScreen({ dispatch }) {
  const [revealedDeals, setRevealedDeals] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });
  const [hasRevealed, setHasRevealed] = useState(false);

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      const nextDrop = new Date(now);
      nextDrop.setHours(23, 59, 0, 0);
      if (now > nextDrop) {
        nextDrop.setDate(nextDrop.getDate() + 1);
      }
      const diff = nextDrop - now;
      const hours = Math.floor(diff / 3600000);
      const minutes = Math.floor((diff % 3600000) / 60000);
      const seconds = Math.floor((diff % 60000) / 1000);

      setTimeLeft({ hours, minutes, seconds });
      if (diff <= 0 && !hasRevealed) {
        setRevealedDeals(true);
        setHasRevealed(true);
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [hasRevealed]);

  const dealDropCoupons = COUPONS_MOCK.slice(0, 3);
  const slots = revealedDeals ? dealDropCoupons : [{ id: 'slot-1' }, { id: 'slot-2' }, { id: 'slot-3' }];

  return (
    <div style={{ padding: 16, paddingBottom: 100 }}>
      <button onClick={() => dispatch({ type: "GO_HOME" })} style={{ backgroundColor: "transparent", border: "none", color: C.dusk, cursor: "pointer", fontSize: 16, marginBottom: 16, fontWeight: 600 }}>← Back</button>

      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 32, fontWeight: 800, color: C.ink, marginBottom: 8, fontFamily: "'DM Sans',sans-serif" }}>Deal Drop Tuesday</h1>
        <p style={{ fontSize: 14, color: C.slate, marginBottom: 20 }}>Exclusive deals revealed every Tuesday at 11:59 PM</p>

        <div style={{
          background: `linear-gradient(135deg, ${C.night} 60%, #3D3A8E)`,
          borderRadius: 20,
          padding: 24,
          textAlign: "center",
          color: C.white,
          marginBottom: 24,
        }}>
          <div style={{ fontSize: 12, color: C.amber, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>Time Until Reveal</div>
          <div style={{
            fontSize: 48,
            fontWeight: 800,
            fontFamily: "'JetBrains Mono',monospace",
            marginBottom: 12,
            fontVariantNumeric: "tabular-nums",
          }}>
            {String(timeLeft.hours).padStart(2, "0")}:{String(timeLeft.minutes).padStart(2, "0")}:{String(timeLeft.seconds).padStart(2, "0")}
          </div>
          <div style={{ fontSize: 13, color: "rgba(255,255,255,0.8)" }}>Deals reveal at midnight</div>
        </div>
      </div>

      <h2 style={{ fontSize: 18, fontWeight: 700, color: C.ink, marginBottom: 16 }}>Three Exclusive Deals</h2>

      <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 16, marginBottom: 20 }}>
        {slots.map((slot, idx) => (
          <div
            key={slot.id}
            style={{
              backgroundColor: revealedDeals ? C.card : C.muted,
              borderRadius: 16,
              padding: revealedDeals ? 0 : 24,
              border: revealedDeals ? `1px solid ${C.muted}` : "none",
              minHeight: revealedDeals ? "auto" : 120,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
              transition: "all 0.4s ease",
              cursor: "pointer",
              transform: revealedDeals ? "scale(1)" : "scale(0.98)",
              opacity: revealedDeals ? 1 : 0.7,
            }}
            onClick={() => revealedDeals && dispatch({ type: "VIEW_COUPON", couponId: slot.id })}
          >
            {revealedDeals && slot.title ? (
              <div style={{ width: "100%", padding: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: 12 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 15, fontWeight: 700, color: C.ink, marginBottom: 4 }}>{slot.title}</div>
                    <div style={{ fontSize: 12, color: C.slate }}>{slot.category}</div>
                  </div>
                  <div style={{ fontSize: 24, fontWeight: 700, color: C.amber }}>{slot.discount}</div>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <span style={{ fontSize: 11, backgroundColor: C.amberSoft, color: "#78350F", padding: "4px 8px", borderRadius: 4, fontWeight: 600 }}>
                    {slot.subtitle}
                  </span>
                </div>
              </div>
            ) : (
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 32, marginBottom: 8 }}>🎁</div>
                <div style={{ fontSize: 14, fontWeight: 600, color: C.slate }}>Secret Deal {idx + 1}</div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div style={{ backgroundColor: C.amberSoft, borderRadius: 12, padding: 16, marginBottom: 20 }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: "#78350F", display: "flex", gap: 8, alignItems: "center" }}>
          <span>ℹ️</span>
          <span>Deal Drop members get 24 hours early access before public availability</span>
        </div>
      </div>

      {revealedDeals && (
        <button
          onClick={() => dispatch({ type: "SET_TAB", tab: "home" })}
          style={{
            backgroundColor: C.amber,
            color: C.ink,
            border: "none",
            borderRadius: 20,
            padding: "12px 24px",
            fontSize: 14,
            fontWeight: 700,
            cursor: "pointer",
            fontFamily: "inherit",
            width: "100%",
          }}
        >
          Browse All Deals →
        </button>
      )}
    </div>
  );
}

// ── COUPON DETAIL ──────────────────────────────────────────────
function CouponDetailScreen({ couponId, state, dispatch, onToggleSave }) {
  const coupon=COUPONS.find(c=>c.id===couponId), b=coupon?BUSINESSES.find(x=>x.id===coupon.businessId):null;
  if(!coupon||!b) return null;
  const { reviews } = useReviews(b.id, REVIEWS_MOCK.filter(r=>r.businessId===b.id));
  const badges=deriveBadges(coupon), isOpen=deriveIsOpen(b.hours), closeTime=getTodayClose(b.hours), saved=state.savedCoupons.includes(coupon.id);
  return (
    <div style={{paddingBottom:100}}>
      <div style={{backgroundColor:C.night,padding:"12px 16px",display:"flex",justifyContent:"space-between",alignItems:"center",position:"sticky",top:0,zIndex:30}}>
        <button aria-label="Go back" onClick={()=>dispatch({type:"GO_BACK"})} style={{background:"none",border:"none",color:C.white,fontSize:20,cursor:"pointer"}}>←</button>
        <div style={{color:C.white,fontWeight:700,fontSize:15,fontFamily:"'DM Sans',sans-serif"}}>Offer Details</div>
        <div style={{display:"flex",gap:12}}><button aria-label={saved?"Unsave coupon":"Save coupon"} onClick={()=>onToggleSave(coupon.id)} style={{background:"none",border:"none",color:saved?C.error:C.white,fontSize:20,cursor:"pointer"}}>{saved?"♥":"♡"}</button><button aria-label="Share offer" style={{background:"none",border:"none",color:C.white,fontSize:18,cursor:"pointer"}}>⬆</button></div>
      </div>
      <div style={{height:180,background:`linear-gradient(135deg,${b.bg} 0%,${b.color}40 100%)`,display:"flex",alignItems:"center",justifyContent:"center",position:"relative"}}>
        <div style={{textAlign:"center"}}><Biz b={b} size={80}/><div style={{fontSize:11,color:b.color,fontWeight:600,marginTop:8}}>📸 Photos coming soon</div></div>
        <div style={{position:"absolute",top:12,right:12}}><span style={{backgroundColor:"rgba(0,0,0,0.4)",color:C.white,fontSize:11,padding:"3px 8px",borderRadius:6}}>1 / 6</span></div>
      </div>
      <div style={{padding:16}}>
        <div style={{marginBottom:10}}>
          <div style={{fontSize:18,fontWeight:800,color:C.ink,fontFamily:"'DM Sans',sans-serif"}}>{b.name}</div>
          <div style={{display:"flex",gap:8,alignItems:"center",marginTop:3}}>{b.isVerified&&<span style={{fontSize:12,color:C.emerald,fontWeight:600}}>✓ Verified Business</span>}<span style={{color:C.muted}}>·</span><Stars r={b.rating} size={12}/><span style={{fontSize:12,color:C.slate}}>({b.reviewCount})</span></div>
          <div style={{fontSize:12,color:C.slate,marginTop:3}}>📍 {b.distanceMiles} mi · {b.category}</div>
        </div>
        {/* Today at strip */}
        <div style={{backgroundColor:C.amberSoft,borderRadius:10,padding:"10px 14px",marginBottom:14,border:`1px solid ${C.amber}30`}}>
          <div style={{fontSize:12,fontWeight:700,color:"#78350F",marginBottom:8,textTransform:"uppercase",letterSpacing:"0.05em"}}>Today at {b.name.split(" ").slice(0,2).join(" ")}</div>
          <div style={{display:"flex",flexDirection:"column",gap:5}}>
            {coupon.isLive&&<div style={{fontSize:13,color:C.ink}}>🔥 Live deal — ends {coupon.validHours?.end}</div>}
            <div style={{fontSize:13,color:C.ink,display:"flex",alignItems:"center",gap:6}}>🎁 <span style={{color:C.slate}}>14 redeemed today</span> <SimLabel label="Prototype Data"/></div>
            <div style={{fontSize:13,color:C.ink}}>⭐ {b.rating} Verified Rating · {b.reviewCount} reviews</div>
            <div style={{fontSize:13,color:C.ink}}>☕ Double punches every Wednesday</div>
            {coupon.validHours&&<div style={{fontSize:13,color:C.ink}}>⏰ Happy hour starts at {coupon.validHours.start}</div>}
          </div>
        </div>
        {/* Offer */}
        <div style={{marginBottom:14}}><div style={{fontSize:32,fontWeight:800,color:C.amber,fontFamily:"'DM Sans',sans-serif",lineHeight:1.1}}>{coupon.discountValue}</div><div style={{fontSize:15,color:C.ink,marginTop:4,fontWeight:600}}>{coupon.title}</div>{badges.length>0&&<div style={{display:"flex",gap:6,flexWrap:"wrap",marginTop:8}}>{badges.map(b=><Badge key={b} type={b}/>)}</div>}</div>
        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}><div style={{width:10,height:10,borderRadius:"50%",backgroundColor:isOpen?C.emerald:C.error}}/><span style={{fontSize:14,fontWeight:600,color:isOpen?C.emerald:C.error}}>{isOpen?"Open":"Closed"}</span><span style={{fontSize:13,color:C.slate}}>{isOpen?`· Closes ${closeTime}`:""}</span></div>
        {coupon.validHours&&<div style={{fontSize:13,color:C.slate,marginBottom:12}}>Offer valid {coupon.validDays?.join(", ")} · {coupon.validHours.start} – {coupon.validHours.end}</div>}
        <div style={{marginBottom:14}}><div style={{fontSize:14,fontWeight:700,color:C.ink,marginBottom:6,fontFamily:"'DM Sans',sans-serif"}}>Details</div><div style={{fontSize:14,color:C.slate,lineHeight:1.6}}>{coupon.description}</div><button style={{background:"none",border:"none",color:C.dusk,fontSize:13,fontWeight:600,cursor:"pointer",padding:"6px 0",fontFamily:"inherit"}}>View full terms & conditions</button></div>
        {/* Owner message */}
        <div style={{backgroundColor:C.surface,borderRadius:10,padding:"10px 14px",marginBottom:14,borderLeft:`3px solid ${C.dusk}`}}>
          <div style={{fontSize:11,fontWeight:700,color:C.dusk,textTransform:"uppercase",letterSpacing:"0.05em",marginBottom:4}}>A note from the owner</div>
          <div style={{fontSize:13,color:C.ink,fontStyle:"italic",lineHeight:1.5}}>"{b.ownerMessage}"</div>
        </div>
        {/* Reviews */}
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}><div style={{fontSize:15,fontWeight:800,color:C.ink,fontFamily:"'DM Sans',sans-serif"}}>Verified Reviews</div><button style={{background:"none",border:"none",color:C.dusk,fontSize:13,fontWeight:600,cursor:"pointer",fontFamily:"inherit"}}>See all ({b.reviewCount})</button></div>
        <div style={{display:"flex",gap:14,alignItems:"center",marginBottom:14,backgroundColor:C.card,borderRadius:12,padding:14}}>
          <div style={{textAlign:"center"}}><div style={{fontSize:32,fontWeight:800,color:C.ink,fontFamily:"'DM Sans',sans-serif"}}>{b.rating}</div><Stars r={b.rating} size={14}/><div style={{fontSize:11,color:C.slate,marginTop:2}}>({b.reviewCount})</div></div>
          <div style={{flex:1}}>{[5,4,3,2,1].map(star=><div key={star} style={{display:"flex",alignItems:"center",gap:6,marginBottom:3}}><span style={{fontSize:11,color:C.slate,width:12}}>{star}</span><span style={{fontSize:10,color:C.amber}}>★</span><div style={{flex:1,height:5,backgroundColor:C.muted,borderRadius:999}}><div style={{height:"100%",width:star===5?"89%":star===4?"7%":star===3?"3%":"1%",backgroundColor:C.amber,borderRadius:999}}/></div><span style={{fontSize:11,color:C.slate,width:28,textAlign:"right"}}>{star===5?"89%":star===4?"7%":star===3?"3%":star===2?"1%":"0%"}</span></div>)}</div>
        </div>
        {reviews.slice(0,2).map(review=>(
          <div key={review.id} style={{...card,marginBottom:10,padding:14}}>
            <div style={{display:"flex",gap:10,marginBottom:8}}><div style={{width:36,height:36,borderRadius:"50%",backgroundColor:review.authorColor,color:"white",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,fontSize:13,flexShrink:0}}>{review.authorInitials}</div><div><div style={{fontWeight:700,fontSize:13,color:C.ink}}>{review.authorName}</div><div style={{display:"flex",gap:6,alignItems:"center"}}><Stars r={review.rating} size={12}/><span style={{fontSize:11,color:C.slate}}>{review.submittedAt}</span>{review.isVerified&&<span style={{fontSize:10,color:C.emerald,fontWeight:600}}>✓ Verified Visit</span>}</div></div></div>
            <div style={{fontSize:13,color:C.ink,lineHeight:1.5,marginBottom:8}}>{review.text}</div>
            <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:8}}>{review.tags.map(tag=><span key={tag} style={{backgroundColor:C.surface,color:C.slate,fontSize:11,padding:"2px 8px",borderRadius:999,border:`1px solid ${C.muted}`}}>{tag}</span>)}</div>
            {review.businessReply&&<div style={{backgroundColor:C.surface,borderRadius:8,padding:"8px 12px",borderLeft:`3px solid ${C.dusk}`}}><div style={{fontSize:11,fontWeight:700,color:C.dusk,marginBottom:3}}>Owner response</div><div style={{fontSize:12,color:C.ink}}>{review.businessReply}</div></div>}
          </div>
        ))}
        <div style={{display:"flex",flexDirection:"column",gap:10,marginTop:8}}>
          <button onClick={()=>dispatch({type:"START_REDEEM",couponId:coupon.id})} style={primaryBtn}>Redeem Now</button>
          <button onClick={()=>onToggleSave(coupon.id)} style={secondaryBtn}>{saved?"Saved ♥":"Save for Later"}</button>
        </div>
      </div>
    </div>
  );
}

// ── QR REDEMPTION ──────────────────────────────────────────────
function QRScreen({ couponId, dispatch, onCompleteRedemption }) {
  const coupon=COUPONS.find(c=>c.id===couponId), b=coupon?BUSINESSES.find(x=>x.id===coupon.businessId):null;
  const [stage,setStage]=useState("ready"), [secs,setSecs]=useState(180), [modal,setModal]=useState(false), [errorType,setErrorType]=useState(null);
  const timer=useRef(null), code="X4K9-R2";
  useEffect(()=>{ if(stage==="active"){ timer.current=setInterval(()=>setSecs(s=>{ if(s<=1){clearInterval(timer.current);setStage("expired");return 0;} return s-1; }),1000); } return()=>clearInterval(timer.current); },[stage]);
  const fmt=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`;
  const scan=()=>{
    clearInterval(timer.current);
    dispatch({type:"SET_LOADING"});
    setTimeout(()=>{
      const today=new Date().toISOString().split("T")[0];
      if(coupon.expiryDate<today) { setErrorType("expired"); }
      else if(coupon.status==="sold_out" || (coupon.remainingQty!==null && coupon.remainingQty<=0)) { setErrorType("sold_out"); }
      else if(Math.random()>0.7) { setErrorType("network_error"); }
      else { onCompleteRedemption(couponId,coupon?.amountSavedEstimate||2.5); }
      dispatch({type:"CLEAR_LOADING"});
    },1200);
  };
  if(!coupon||!b) return null;
  return (
    <div style={{minHeight:"100vh",backgroundColor:C.night,display:"flex",flexDirection:"column"}}>
      <div style={{padding:"12px 16px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <button aria-label="Go back" onClick={()=>dispatch({type:"GO_BACK"})} style={{background:"none",border:"none",color:C.white,fontSize:20,cursor:"pointer"}}>←</button>
        <div style={{color:C.white,fontWeight:700,fontSize:15,fontFamily:"'DM Sans',sans-serif",letterSpacing:"0.05em"}}>REDEEM</div>
        <button aria-label="Redemption info" style={{background:"none",border:"none",color:C.white,fontSize:18,cursor:"pointer"}}>ℹ</button>
      </div>
      <div style={{padding:"0 16px 12px",textAlign:"center"}}><div style={{color:C.white,fontWeight:700,fontSize:16,fontFamily:"'DM Sans',sans-serif"}}>{b.name}</div><div style={{color:"rgba(255,255,255,0.6)",fontSize:13,marginTop:2}}>{coupon.discountValue} · {coupon.title}</div></div>
      {stage==="ready"&&(
        <div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:32}}>
          <div style={{fontSize:64,marginBottom:20}}>🔒</div>
          <div style={{color:C.white,fontWeight:700,fontSize:18,textAlign:"center",marginBottom:8,fontFamily:"'DM Sans',sans-serif"}}>Ready to redeem?</div>
          <div style={{color:"rgba(255,255,255,0.6)",fontSize:14,textAlign:"center",lineHeight:1.6,marginBottom:32}}>Only tap Redeem when you're at the register. The QR code expires in 3 minutes.</div>
          <button onClick={()=>setStage("active")} style={{...primaryBtn,maxWidth:280}}>Redeem Now</button>
        </div>
      )}
      {stage==="active"&&(
        <div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"16px 20px"}}>
          <div style={{fontSize:11,color:C.amber,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.1em",marginBottom:16}}>🔴 LIVE · Show this code to the cashier</div>
          <div style={{padding:14,backgroundColor:C.white,borderRadius:14,animation:"qrPulse 2s ease-in-out infinite",marginBottom:18}}>{generateSVGQR(code)}</div>
          <div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:44,color:C.amber,letterSpacing:"0.05em",marginBottom:4}}>{fmt(secs)}</div>
          <div style={{color:"rgba(255,255,255,0.5)",fontSize:13,marginBottom:18}}>Code expires in {Math.ceil(secs/60)} {secs>60?"minutes":"minute"}</div>
          <div style={{textAlign:"center",marginBottom:24}}><div style={{color:"rgba(255,255,255,0.5)",fontSize:12,marginBottom:4}}>Backup code</div><div style={{fontFamily:"'JetBrains Mono',monospace",fontSize:26,fontWeight:600,color:C.amber,letterSpacing:"0.15em"}}>{code}</div><div style={{color:"rgba(255,255,255,0.4)",fontSize:11,marginTop:3}}>Enter if QR can't be scanned</div></div>
          <div style={{backgroundColor:"rgba(255,255,255,0.08)",borderRadius:12,padding:"14px 18px",width:"100%",maxWidth:340}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:4}}><div style={{color:"rgba(255,255,255,0.4)",fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.06em"}}>Prototype Control</div><SimLabel/></div>
            <div style={{color:"rgba(255,255,255,0.55)",fontSize:12,marginBottom:12}}>This simulates the merchant's staff validation app.</div>
            <button onClick={scan} style={{...primaryBtn,display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>Simulate Merchant Scan ›</button>
          </div>
        </div>
      )}
      {stage==="expired"&&(
        <div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:32}}>
          <div style={{fontSize:48,marginBottom:16}}>⏰</div>
          <div style={{color:C.error,fontWeight:700,fontSize:18,marginBottom:8,fontFamily:"'DM Sans',sans-serif"}}>Code expired</div>
          <div style={{color:"rgba(255,255,255,0.5)",fontSize:14,textAlign:"center",marginBottom:28}}>Generate a new code to continue.</div>
          <button onClick={()=>{setStage("active");setSecs(180);}} style={{...primaryBtn,maxWidth:280}}>Generate New Code</button>
        </div>
      )}
      {errorType&&<ErrorModal error={errorType} onDismiss={()=>{setErrorType(null);setStage("ready");setSecs(180);}} onRetry={()=>{setErrorType(null);scan();}} />}
      {modal&&!errorType&&(
        <div style={{position:"fixed",inset:0,backgroundColor:"rgba(26,23,64,0.88)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:50}}>
          <div style={{backgroundColor:C.card,borderRadius:20,padding:32,width:300,textAlign:"center"}}>
            <div style={{fontSize:48,color:C.emerald,marginBottom:12}}>✓</div>
            <div style={{fontSize:18,fontWeight:800,color:C.emerald,marginBottom:6,fontFamily:"'DM Sans',sans-serif"}}>Valid redemption</div>
            <div style={{fontSize:14,fontWeight:600,color:C.ink,marginBottom:4}}>{b.name}</div>
            <div style={{fontSize:13,color:C.slate,marginBottom:14}}>{coupon.discountValue} · {coupon.title}</div>
            <div style={{backgroundColor:C.surface,borderRadius:8,padding:"6px 12px",fontSize:12,color:C.slate,marginBottom:14}}>Code {code} matched</div>
            <div style={{fontSize:11,color:C.slate}}>This simulates the merchant's staff validation app.</div>
          </div>
        </div>
      )}
      <style>{`@keyframes qrPulse{0%,100%{box-shadow:0 0 0 3px #F59E0B,0 0 0 6px rgba(245,158,11,0.35),0 0 28px rgba(245,158,11,0.25);}50%{box-shadow:0 0 0 4px #F59E0B,0 0 0 10px rgba(245,158,11,0.18),0 0 40px rgba(245,158,11,0.15);}}`}</style>
    </div>
  );
}

// ── REDEMPTION SUCCESS ─────────────────────────────────────────
function SuccessScreen({ couponId, amountSaved, dispatch }) {
  const coupon=COUPONS.find(c=>c.id===couponId), b=coupon?BUSINESSES.find(x=>x.id===coupon.businessId):null;
  return (
    <div style={{minHeight:"100vh",background:`linear-gradient(160deg,${C.night} 0%,#1E1B4B 60%,${C.night} 100%)`,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:32}}>
      <div style={{width:80,height:80,borderRadius:"50%",backgroundColor:C.emerald,display:"flex",alignItems:"center",justifyContent:"center",fontSize:36,marginBottom:20,boxShadow:`0 0 0 10px ${C.emerald}25`}}>✓</div>
      <div style={{color:C.white,fontSize:22,fontWeight:800,fontFamily:"'DM Sans',sans-serif",marginBottom:4,textAlign:"center"}}>You saved</div>
      <div style={{fontSize:54,fontWeight:800,color:C.amber,fontFamily:"'DM Sans',sans-serif",marginBottom:4}}>${(amountSaved||1.60).toFixed(2)}</div>
      <div style={{color:"rgba(255,255,255,0.6)",fontSize:14,marginBottom:20}}>at {b?.name}</div>
      <div style={{backgroundColor:"rgba(255,255,255,0.1)",borderRadius:12,padding:"12px 24px",marginBottom:28,textAlign:"center"}}><div style={{color:"rgba(255,255,255,0.6)",fontSize:12}}>Total saved this year</div><div style={{color:C.white,fontSize:20,fontWeight:800,fontFamily:"'DM Sans',sans-serif"}}>${(146+(amountSaved||1.60)).toFixed(2)}</div></div>
      <div style={{backgroundColor:C.amberSoft,borderRadius:14,padding:"16px 20px",marginBottom:20,width:"100%",maxWidth:320}}>
        <div style={{fontSize:13,fontWeight:700,color:"#78350F",marginBottom:6,fontFamily:"'DM Sans',sans-serif"}}>Share your experience?</div>
        <div style={{fontSize:13,color:"#92400E",marginBottom:12,lineHeight:1.5}}>Leave an honest review and earn a reward. Your rating doesn't affect eligibility.</div>
        <button onClick={()=>dispatch({type:"START_REVIEW",couponId})} style={{...primaryBtn,backgroundColor:C.amber}}>Leave a Review → Earn Reward</button>
      </div>
      <button onClick={()=>dispatch({type:"GO_HOME"})} style={{...secondaryBtn,maxWidth:320,color:"rgba(255,255,255,0.7)",borderColor:"rgba(255,255,255,0.3)"}}>Back to Home</button>
    </div>
  );
}

// ── SUBMIT REVIEW ──────────────────────────────────────────────
function ReviewScreen({ couponId, dispatch, onSubmitReview }) {
  const coupon=COUPONS.find(c=>c.id===couponId), b=coupon?BUSINESSES.find(x=>x.id===coupon.businessId):null;
  const [rating,setRating]=useState(0), [text,setText]=useState(""), [tags,setTags]=useState([]), [done,setDone]=useState(false);
  const allTags=["Easy redemption","Friendly staff","Great value","Terms were clear","Long wait","Coupon issue"];
  const submit=()=>{
    if(rating===0||text.length<10) return;
    setDone(true);
    setTimeout(()=>{
      // Call handler with review data
      const authorColors=["#7C3AED","#059669","#DC2626","#0891B2","#059B5D"];
      const authorColor=authorColors[Math.floor(Math.random()*authorColors.length)];
      const authorName="You";
      const authorInitials="YOU";
      onSubmitReview(b.id, couponId, rating, text, tags, authorName, authorInitials, authorColor);
    },1600);
  };
  if(done) return (
    <div style={{minHeight:"100vh",backgroundColor:C.surface,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:32}}>
      <div style={{fontSize:52,marginBottom:16}}>🎁</div>
      <div style={{fontSize:20,fontWeight:800,color:C.ink,marginBottom:8,fontFamily:"'DM Sans',sans-serif",textAlign:"center"}}>Review submitted!</div>
      <div style={{fontSize:14,color:C.slate,textAlign:"center",marginBottom:20}}>Your feedback helps the community.</div>
      <div style={{backgroundColor:C.amberSoft,borderRadius:12,padding:"14px 18px",textAlign:"center",maxWidth:300}}><div style={{fontSize:13,color:"#78350F",fontWeight:600}}>+1 Bonus Punch added to your Barrel & Bean card</div><div style={{fontSize:12,color:"#92400E",marginTop:4}}>Reward for verified feedback. Rating not required to be positive.</div></div>
    </div>
  );
  return (
    <div style={{paddingBottom:100}}>
      <div style={{backgroundColor:C.night,padding:"12px 16px",display:"flex",alignItems:"center",gap:12,position:"sticky",top:0,zIndex:30}}>
        <button aria-label="Go back" onClick={()=>dispatch({type:"GO_BACK"})} style={{background:"none",border:"none",color:C.white,fontSize:20,cursor:"pointer"}}>←</button>
        <div style={{color:C.white,fontWeight:700,fontSize:15,fontFamily:"'DM Sans',sans-serif"}}>Leave a Review</div>
      </div>
      <div style={{padding:16}}>
        <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:20}}>{b&&<Biz b={b} size={44}/>}<div><div style={{fontWeight:700,fontSize:15,color:C.ink,fontFamily:"'DM Sans',sans-serif"}}>{b?.name}</div><div style={{fontSize:12,color:C.slate}}>Verified Visit · {coupon?.title}</div></div></div>
        <div style={{marginBottom:20}}><div style={{fontSize:14,fontWeight:600,color:C.ink,marginBottom:8}}>Your rating</div><div style={{display:"flex",gap:10}}>{[1,2,3,4,5].map(s=><button key={s} onClick={()=>setRating(s)} style={{background:"none",border:"none",cursor:"pointer",fontSize:34,color:s<=rating?C.amber:C.muted}}>★</button>)}</div></div>
        <div style={{marginBottom:16}}><div style={{fontSize:14,fontWeight:600,color:C.ink,marginBottom:6}}>Your experience</div><textarea value={text} onChange={e=>setText(e.target.value)} placeholder="Tell other shoppers what you thought…" style={{width:"100%",height:100,borderRadius:10,border:`1.5px solid ${C.muted}`,padding:"10px 12px",fontSize:14,fontFamily:"inherit",resize:"none",color:C.ink,backgroundColor:C.card,boxSizing:"border-box"}}/></div>
        <div style={{marginBottom:20}}><div style={{fontSize:14,fontWeight:600,color:C.ink,marginBottom:8}}>Quick tags</div><div style={{display:"flex",flexWrap:"wrap",gap:8}}>{allTags.map(tag=><button key={tag} onClick={()=>setTags(t=>t.includes(tag)?t.filter(x=>x!==tag):[...t,tag])} style={{backgroundColor:tags.includes(tag)?C.dusk:C.surface,color:tags.includes(tag)?C.white:C.slate,border:`1.5px solid ${tags.includes(tag)?C.dusk:C.muted}`,borderRadius:999,padding:"6px 14px",fontSize:13,cursor:"pointer",fontFamily:"inherit"}}>{tag}</button>)}</div></div>
        <div style={{backgroundColor:C.surface,borderRadius:10,padding:"10px 14px",marginBottom:20,border:`1px solid ${C.muted}`}}><div style={{fontSize:12,color:C.slate,lineHeight:1.5}}>🎁 <strong>Reward for submitting verified feedback.</strong> Rating does not affect eligibility. Barrel & Bean has selected: <strong>+1 bonus punch on your next visit</strong>.</div></div>
        <button onClick={submit} disabled={rating===0||text.length<10} style={{...primaryBtn,opacity:(rating===0||text.length<10)?0.45:1,cursor:(rating===0||text.length<10)?"not-allowed":"pointer"}}>Submit Review & Earn Reward</button>
      </div>
    </div>
  );
}

// ── ERROR & LOADING COMPONENTS ────────────────────────────────
function ErrorModal({ error, onRetry, onDismiss }) {
  const errorMessages = {
    "expired": { title: "Code Expired", message: "This code is no longer valid. Please use the backup code or contact support.", icon: "⏰" },
    "already_redeemed": { title: "Already Redeemed", message: "You've already redeemed this reward. Check your wallet for details.", icon: "✓" },
    "sold_out": { title: "Offer Sold Out", message: "Sorry, this offer has reached its redemption limit. Try another deal!", icon: "📭" },
    "network_error": { title: "Network Error", message: "Unable to connect. Please check your connection and try again.", icon: "⚠" },
    "merchant_mismatch": { title: "Wrong Merchant", message: "This code is for a different merchant. Make sure you're at the right location.", icon: "📍" },
  };
  const e = errorMessages[error] || { title: "Error", message: "Something went wrong. Please try again.", icon: "❌" };
  return (
    <div style={{position:"fixed",top:0,left:0,right:0,bottom:0,backgroundColor:"rgba(0,0,0,0.5)",display:"flex",alignItems:"flex-end",zIndex:100}} role="dialog" aria-labelledby="error-title">
      <div style={{width:"100%",backgroundColor:C.card,borderRadius:"20px 20px 0 0",padding:"24px 20px",maxWidth:430,margin:"0 auto"}}>
        <div style={{fontSize:40,textAlign:"center",marginBottom:12}}>{e.icon}</div>
        <div id="error-title" style={{fontSize:18,fontWeight:700,color:C.ink,textAlign:"center",marginBottom:8,fontFamily:"'DM Sans',sans-serif"}}>{e.title}</div>
        <div style={{fontSize:14,color:C.slate,textAlign:"center",marginBottom:20,lineHeight:1.5}} aria-live="polite" aria-atomic="true">{e.message}</div>
        <div style={{display:"flex",gap:10}}>
          {onRetry&&<button onClick={onRetry} style={{...primaryBtn,flex:1}}>Try Again</button>}
          <button onClick={onDismiss} style={{...secondaryBtn,flex:1}}>Dismiss</button>
        </div>
        {error==="expired"&&<button onClick={onDismiss} style={{...secondaryBtn,marginTop:10}}>Use Backup Code Instead</button>}
      </div>
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div style={{padding:16}}>
      {[1,2,3].map(i=>(
        <div key={i} style={{...card,opacity:0.6,background:"linear-gradient(90deg, #F8F7FF 0%, #E2E1F0 50%, #F8F7FF 100%)",backgroundSize:"200% 100%",animation:"pulse 2s infinite"}}>
          <div style={{height:12,borderRadius:6,marginBottom:8,backgroundColor:C.muted}}/>
          <div style={{height:20,borderRadius:6,marginBottom:8,backgroundColor:C.muted}}/>
          <div style={{height:12,borderRadius:6,backgroundColor:C.muted,width:"60%"}}/>
        </div>
      ))}
      <style>{`@keyframes pulse { 0%, 100% { opacity: 0.6; } 50% { opacity: 1; } }`}</style>
    </div>
  );
}

// ── PROFILE ────────────────────────────────────────────────────
function ProfileScreen({ state, dispatch }) {
  const user=state.user||{email:"User",name:"Profile"};
  const initial=(user.name||user.email||"U").charAt(0).toUpperCase();
  return (
    <div style={{paddingBottom:80,backgroundColor:C.surface,minHeight:"100vh"}}>
      <div style={{backgroundColor:C.night,padding:"24px 16px 20px",textAlign:"center"}}><div style={{width:64,height:64,borderRadius:"50%",backgroundColor:C.amber,display:"flex",alignItems:"center",justifyContent:"center",fontSize:26,fontWeight:800,color:C.ink,fontFamily:"'DM Sans',sans-serif",margin:"0 auto 10px"}}>{initial}</div><div style={{color:C.white,fontWeight:700,fontSize:17,fontFamily:"'DM Sans',sans-serif"}}>{user.name||user.email}</div><div style={{color:"rgba(255,255,255,0.5)",fontSize:13}}>Member since July 2026</div></div>
      <div style={{padding:16}}>
        <div style={{...card,marginBottom:12}}>
          <div style={{fontSize:14,fontWeight:700,color:C.ink,marginBottom:12,fontFamily:"'DM Sans',sans-serif"}}>Savings Timeline</div>
          <div style={{fontSize:12,fontWeight:700,color:C.slate,marginBottom:8,textTransform:"uppercase",letterSpacing:"0.05em"}}>This Week</div>
          {[{name:"Barrel & Bean",amount:"$2.40"},{name:"Verde Kitchen",amount:"$12.00"},{name:"Studio 1836 Salon",amount:"$15.00"}].map((item,i)=>(
            <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"7px 0",borderBottom:i<2?`1px solid ${C.muted}`:"none"}}><span style={{fontSize:14,color:C.ink}}>✓ {item.name}</span><span style={{fontSize:14,fontWeight:700,color:C.emerald,fontFamily:"'DM Sans',sans-serif"}}>{item.amount}</span></div>
          ))}
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:10,paddingTop:10,borderTop:`2px solid ${C.muted}`}}><span style={{fontSize:15,fontWeight:700,color:C.ink}}>Total</span><span style={{fontSize:18,fontWeight:800,color:C.ink,fontFamily:"'DM Sans',sans-serif"}}>$29.40</span></div>
        </div>
        <div style={{...card,marginBottom:12}}>
          <div style={{fontSize:13,fontWeight:700,color:C.ink,marginBottom:12}}>About DealZone</div>
          <div style={{fontSize:13,color:C.slate,lineHeight:1.6}}>Local deals, rewards, and verified reviews — Stage 3 prototype, all 10 customer flows.</div>
        </div>
        <button onClick={async()=>{try{if(isSupabaseConfigured)await signOut();}finally{dispatch({type:"SIGN_OUT"});}}} style={{...primaryBtn,backgroundColor:C.error}}>Sign Out</button>
        <div style={{fontSize:12,color:C.slate,textAlign:"center",marginTop:16}}>DealZone Prototype · Stage 4 · Backend & Auth</div>
      </div>
    </div>
  );
}

// ── COMMUNITY SCREEN ────────────────────────────────────────────
function CommunityScreen({ dispatch }) {
  const [sort,setSort]=useState("newest"), [selectedReview,setSelectedReview]=useState(null);
  const allReviews=REVIEWS_MOCK.slice().sort((a,b)=>{
    if(sort==="newest") return new Date(b.submittedAt) - new Date(a.submittedAt);
    if(sort==="helpful") return b.helpfulVotes - a.helpfulVotes;
    return b.rating - a.rating;
  });
  const trendingBusinesses=BUSINESSES.slice().sort((a,b)=>b.rating-a.rating).slice(0,3);
  const review=selectedReview?REVIEWS_MOCK.find(r=>r.id===selectedReview):null;
  const reviewBiz=review?BUSINESSES.find(b=>b.id===review.businessId):null;
  return (
    <div style={{paddingBottom:80}}>
      <div style={{backgroundColor:C.night,padding:"16px 16px 0",position:"sticky",top:0,zIndex:30}}>
        <div style={{color:C.white,fontSize:17,fontWeight:800,fontFamily:"'DM Sans',sans-serif",marginBottom:12}}>Community</div>
        <div style={{display:"flex",gap:8,marginBottom:12}}>
          {["newest","helpful","rating"].map(s=>(
            <button key={s} aria-label={`Sort by ${s==="newest"?"newest reviews":s==="helpful"?"most helpful reviews":"highest rated reviews"}`} aria-pressed={sort===s} onClick={()=>setSort(s)} style={{background:"none",border:`1px solid ${sort===s?C.amber:"rgba(255,255,255,0.3)"}`,color:C.white,borderRadius:8,padding:"8px 12px",fontSize:12,fontWeight:600,cursor:"pointer",fontFamily:"inherit",whiteSpace:"nowrap"}}>{s==="newest"?"Newest":s==="helpful"?"👍 Helpful":"⭐ Highest"}</button>
          ))}
        </div>
      </div>
      <div style={{padding:16}}>
        <div style={{fontSize:14,fontWeight:700,color:C.ink,marginBottom:12,fontFamily:"'DM Sans',sans-serif"}}>Trending This Week</div>
        <div style={{display:"flex",gap:10,marginBottom:20,overflowX:"auto",paddingBottom:8}}>
          {trendingBusinesses.map(b=>(
            <div key={b.id} style={{...card,flex:"0 0 140px",padding:12,borderRadius:12,textAlign:"center"}}>
              <Biz b={b} size={48}/>
              <div style={{fontSize:12,fontWeight:700,color:C.ink,marginTop:8,fontFamily:"'DM Sans',sans-serif"}}>{b.name}</div>
              <Stars r={b.rating}/>
              <div style={{fontSize:11,color:C.slate,marginTop:4}}>{b.reviewCount} reviews</div>
            </div>
          ))}
        </div>
        <div style={{fontSize:14,fontWeight:700,color:C.ink,marginBottom:12,fontFamily:"'DM Sans',sans-serif"}}>Recent Reviews</div>
        {allReviews.map(r=>{ const biz=BUSINESSES.find(b=>b.id===r.businessId); return (
          <div key={r.id} onClick={()=>setSelectedReview(r.id)} style={{...card,marginBottom:12,cursor:"pointer",transition:"all 0.2s"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"start",marginBottom:8}}>
              <div style={{display:"flex",gap:8,alignItems:"flex-start"}}>
                <div style={{width:36,height:36,borderRadius:"50%",backgroundColor:r.authorColor,display:"flex",alignItems:"center",justifyContent:"center",color:"white",fontWeight:700,fontSize:12,flexShrink:0}}>{r.authorInitials}</div>
                <div>
                  <div style={{fontWeight:700,fontSize:13,color:C.ink,fontFamily:"'DM Sans',sans-serif"}}>{r.authorName}</div>
                  <div style={{fontSize:11,color:C.slate}}>{r.submittedAt}</div>
                </div>
              </div>
              <div style={{display:"flex",gap:4,alignItems:"center"}}>
                <Stars r={r.rating}/>
                {r.isVerified&&<span style={{fontSize:10,color:C.emerald,fontWeight:700,whiteSpace:"nowrap"}}>✓ Verified</span>}
              </div>
            </div>
            <div style={{fontSize:12,color:C.slate,marginBottom:8,lineHeight:1.5}}>{r.text}</div>
            <div style={{fontSize:12,color:C.ink,marginBottom:8,fontWeight:600}}>{biz?.name}</div>
            <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:8}}>
              {r.tags.map((tag,i)=><span key={i} style={{backgroundColor:C.amberSoft,color:"#78350F",borderRadius:6,padding:"4px 8px",fontSize:11,fontWeight:600}}>{tag}</span>)}
            </div>
            <div style={{fontSize:11,color:C.slate,fontWeight:600}}>👍 {r.helpfulVotes} found this helpful</div>
          </div>
        );})}
      </div>
      {selectedReview&&<div style={{position:"fixed",top:0,left:0,right:0,bottom:0,backgroundColor:"rgba(0,0,0,0.5)",display:"flex",alignItems:"flex-end",zIndex:100,maxWidth:430,margin:"0 auto"}} role="dialog" aria-label="Review details">
        <div style={{width:"100%",backgroundColor:C.card,borderRadius:"20px 20px 0 0",padding:"24px 20px",maxWidth:430,margin:"0 auto"}}>
          <button aria-label="Close review" onClick={()=>setSelectedReview(null)} style={{position:"absolute",top:12,right:12,background:"none",border:"none",fontSize:24,cursor:"pointer",color:C.slate}}>✕</button>
          {review&&reviewBiz&&<>
            <div style={{display:"flex",gap:12,marginBottom:16}}>
              <div style={{width:48,height:48,borderRadius:"50%",backgroundColor:review.authorColor,display:"flex",alignItems:"center",justifyContent:"center",color:"white",fontWeight:700,fontSize:14}}>{review.authorInitials}</div>
              <div>
                <div style={{fontWeight:700,fontSize:14,color:C.ink,fontFamily:"'DM Sans',sans-serif"}}>{review.authorName}</div>
                <div style={{fontSize:12,color:C.slate}}>{review.submittedAt}</div>
                <div style={{fontSize:12,fontWeight:600,marginTop:2}}>at <strong>{reviewBiz.name}</strong></div>
              </div>
            </div>
            <div style={{display:"flex",gap:8,alignItems:"center",marginBottom:12}}>
              <Stars r={review.rating}/>
              {review.isVerified&&<span style={{backgroundColor:C.emeraldSoft,color:"#065F46",borderRadius:6,padding:"2px 8px",fontSize:11,fontWeight:600}}>✓ Verified Visit</span>}
            </div>
            <div style={{fontSize:14,color:C.ink,lineHeight:1.6,marginBottom:12}}>{review.text}</div>
            <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:12}}>
              {review.tags.map((tag,i)=><span key={i} style={{backgroundColor:C.amberSoft,color:"#78350F",borderRadius:6,padding:"4px 8px",fontSize:11,fontWeight:600}}>{tag}</span>)}
            </div>
            {review.businessReply&&<div style={{backgroundColor:C.surface,borderRadius:12,padding:12,marginBottom:12,borderLeft:`4px solid ${C.emerald}`}}>
              <div style={{fontSize:11,color:C.slate,fontWeight:600,marginBottom:6}}>Business Reply</div>
              <div style={{fontSize:12,color:C.ink,lineHeight:1.5}}>{review.businessReply}</div>
            </div>}
            <div style={{display:"flex",gap:10}}>
              <button onClick={()=>setSelectedReview(null)} style={{...secondaryBtn,flex:1}}>Close</button>
            </div>
          </>}
        </div>
      </div>}
    </div>
  );
}

// ── ZONES SCREEN ────────────────────────────────────────────────
function ZonesScreen({ dispatch }) {
  const [filter,setFilter]=useState("all"), [sort,setSort]=useState("popularity");
  const categories=["all",...new Set(ZONES.flatMap(z=>z.categories))];
  let filtered=filter==="all"?ZONES:ZONES.filter(z=>z.categories.includes(filter));
  filtered=sort==="popularity"?filtered.sort((a,b)=>b.popularity-a.popularity):filtered.sort((a,b)=>b.dealCount-a.dealCount);
  return (
    <div style={{paddingBottom:80}}>
      <div style={{backgroundColor:C.night,padding:"12px 16px 14px",position:"sticky",top:0,zIndex:30}}>
        <div style={{color:C.white,fontSize:17,fontWeight:800,fontFamily:"'DM Sans',sans-serif",marginBottom:12}}>Deal Zones</div>
        <div style={{display:"flex",gap:8,overflowX:"auto",paddingBottom:8}}>
          {categories.map(cat=>(
            <button key={cat} aria-label={`Filter by ${cat} category`} aria-pressed={filter===cat} onClick={()=>setFilter(cat)} style={{backgroundColor:filter===cat?C.amber:"rgba(255,255,255,0.1)",color:filter===cat?C.ink:"rgba(255,255,255,0.7)",border:"none",borderRadius:20,padding:"6px 14px",fontSize:12,fontWeight:600,cursor:"pointer",fontFamily:"inherit",whiteSpace:"nowrap"}}>{cat.charAt(0).toUpperCase()+cat.slice(1)}</button>
          ))}
        </div>
        <div style={{display:"flex",gap:8,marginTop:10}}>
          <button aria-label="Sort by popularity" aria-pressed={sort==="popularity"} onClick={()=>setSort("popularity")} style={{flex:1,background:"none",border:`1px solid ${sort==="popularity"?C.amber:"rgba(255,255,255,0.3)"}`,color:C.white,borderRadius:8,padding:"8px 12px",fontSize:12,fontWeight:600,cursor:"pointer",fontFamily:"inherit"}}>{sort==="popularity"?"⭐ Most Popular":"Popular"}</button>
          <button aria-label="Sort by number of deals" aria-pressed={sort==="deals"} onClick={()=>setSort("deals")} style={{flex:1,background:"none",border:`1px solid ${sort==="deals"?C.amber:"rgba(255,255,255,0.3)"}`,color:C.white,borderRadius:8,padding:"8px 12px",fontSize:12,fontWeight:600,cursor:"pointer",fontFamily:"inherit"}}>{sort==="deals"?"🎁 Most Deals":"Deals"}</button>
        </div>
      </div>
      <div style={{padding:16}}>
        {filtered.map(zone=>(
          <div key={zone.id} onClick={()=>dispatch({type:"VIEW_ZONE",zoneId:zone.id})} style={{...card,marginBottom:14,cursor:"pointer",transition:"transform 0.2s",transform:"translateY(0)"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"start",marginBottom:10}}>
              <div style={{flex:1}}>
                <div style={{fontSize:16,fontWeight:800,color:C.ink,fontFamily:"'DM Sans',sans-serif"}}>{zone.name}</div>
                <div style={{fontSize:13,color:C.slate,marginTop:2}}>{zone.description}</div>
              </div>
              <div style={{fontSize:20,marginLeft:10}}>📍</div>
            </div>
            <div style={{display:"flex",gap:12,fontSize:13,color:C.slate,marginBottom:10}}>
              <span>🎁 {zone.dealCount} deals</span>
              <span>🏪 {zone.businessCount} businesses</span>
            </div>
            <div style={{display:"flex",gap:8,alignItems:"center"}}>
              <div style={{flex:1,height:4,backgroundColor:C.muted,borderRadius:999,overflow:"hidden"}}><div style={{height:"100%",width:`${zone.popularity}%`,backgroundColor:C.amber,borderRadius:999}}/></div>
              <span style={{fontSize:11,color:C.slate,fontWeight:600}}>{zone.popularity}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── ZONE DETAIL SCREEN ──────────────────────────────────────────
function ZoneDetailScreen({ zoneId, state, dispatch }) {
  const zone=ZONES.find(z=>z.id===zoneId);
  const zoneBusinesses=BUSINESSES.filter(b=>b.dealZoneId===zoneId);
  const zoneCoupons=COUPONS.filter(c=>c.status==="active"&&zoneBusinesses.some(b=>b.id===c.businessId));
  if(!zone) return null;
  return (
    <div style={{paddingBottom:80}}>
      <div style={{backgroundColor:C.night,padding:"12px 16px",display:"flex",justifyContent:"space-between",alignItems:"center",position:"sticky",top:0,zIndex:30}}>
        <button aria-label="Go back" onClick={()=>dispatch({type:"GO_BACK"})} style={{background:"none",border:"none",color:C.white,fontSize:20,cursor:"pointer"}}>←</button>
        <div style={{color:C.white,fontWeight:700,fontSize:15,fontFamily:"'DM Sans',sans-serif"}}>{zone.name}</div>
        <div style={{width:20}}/>
      </div>
      <div style={{backgroundColor:`linear-gradient(135deg,${C.night} 0%,#3D3A8E)`,padding:"20px 16px",color:C.white}}>
        <div style={{fontSize:13,color:"rgba(255,255,255,0.7)",marginBottom:4}}>📍 {zone.distanceMiles} mi away</div>
        <div style={{fontSize:16,fontWeight:800,fontFamily:"'DM Sans',sans-serif",marginBottom:8}}>{zone.description}</div>
        <div style={{display:"flex",gap:16,fontSize:13}}>
          <div><div style={{fontWeight:600}}>{zone.dealCount}</div><div style={{color:"rgba(255,255,255,0.7)",fontSize:11}}>Active Deals</div></div>
          <div><div style={{fontWeight:600}}>{zoneBusinesses.length}</div><div style={{color:"rgba(255,255,255,0.7)",fontSize:11}}>Businesses</div></div>
          <div><div style={{fontWeight:600}}>{zone.popularity}%</div><div style={{color:"rgba(255,255,255,0.7)",fontSize:11}}>Popular</div></div>
        </div>
      </div>
      <div style={{padding:"16px 16px 0"}}>
        <div style={{fontSize:14,fontWeight:700,color:C.ink,marginBottom:12,fontFamily:"'DM Sans',sans-serif"}}>Featured Businesses</div>
        {zoneBusinesses.map(b=>{const bCoupons=zoneCoupons.filter(c=>c.businessId===b.id); return (
          <div key={b.id} style={{...card,marginBottom:12}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"start",marginBottom:8}}>
              <div style={{display:"flex",gap:10,alignItems:"center"}}><Biz b={b} size={44}/><div><div style={{fontWeight:700,fontSize:14,color:C.ink,fontFamily:"'DM Sans',sans-serif"}}>{b.name}</div><div style={{fontSize:12,color:C.slate}}>{b.category} · {b.distanceMiles} mi</div></div></div>
              {b.isVerified&&<span style={{fontSize:12,color:C.emerald,fontWeight:600}}>✓</span>}
            </div>
            <div style={{fontSize:12,color:C.slate,marginBottom:10}}><Stars r={b.rating}/> {b.rating} · {b.reviewCount} reviews</div>
            {bCoupons.length>0&&<div style={{display:"flex",gap:8,marginBottom:8}}>
              {bCoupons.slice(0,2).map(c=>(
                <button key={c.id} onClick={()=>dispatch({type:"VIEW_COUPON",couponId:c.id})} style={{backgroundColor:C.amberSoft,color:"#78350F",border:"none",borderRadius:6,padding:"4px 10px",fontSize:11,fontWeight:600,cursor:"pointer",fontFamily:"inherit"}}>{c.discountValue}</button>
              ))}
              {bCoupons.length>2&&<span style={{fontSize:11,color:C.slate,padding:"4px 10px"}}>+{bCoupons.length-2} more</span>}
            </div>}
            <button onClick={()=>dispatch({type:"VIEW_COUPON",couponId:bCoupons[0]?.id})} disabled={bCoupons.length===0} style={{...secondaryBtn,fontSize:12,padding:"8px 12px",opacity:bCoupons.length===0?0.45:1,cursor:bCoupons.length===0?"not-allowed":"pointer"}}>View Deals</button>
          </div>
        );})}
      </div>
    </div>
  );
}

function StubScreen({ title, icon, message }) {
  return <div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:40,textAlign:"center",minHeight:"60vh"}}><div style={{fontSize:52,marginBottom:16}}>{icon}</div><div style={{fontSize:18,fontWeight:800,color:C.ink,fontFamily:"'DM Sans',sans-serif",marginBottom:8}}>{title}</div><div style={{fontSize:14,color:C.slate,lineHeight:1.6}}>{message}</div></div>;
}

// ── NAV ────────────────────────────────────────────────────────
function CustomerNav({ active, dispatch }) {
  const tabs=[{id:"home",icon:"🏠",label:"Home"},{id:"zones",icon:"🗺",label:"Zones"},{id:"rewards",icon:"🎁",label:"Rewards"},{id:"community",icon:"💬",label:"Community"},{id:"profile",icon:"👤",label:"Profile"}];
  return <div style={bottomNav}>{tabs.map(t=><button key={t.id} onClick={()=>dispatch({type:"SET_TAB",tab:t.id})} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",padding:"10px 4px 6px",background:"none",border:"none",cursor:"pointer",fontFamily:"inherit"}}><span style={{fontSize:20,marginBottom:2}}>{t.icon}</span><span style={{fontSize:10,fontWeight:600,color:active===t.id?C.amber:C.slate}}>{t.label}</span>{active===t.id&&<div style={{width:4,height:4,borderRadius:"50%",backgroundColor:C.amber,marginTop:3}}/>}</button>)}</div>;
}

function MerchantNav({ active, dispatch }) {
  const tabs=[{id:"analytics",icon:"📊",label:"Analytics"},{id:"coupons",icon:"🎟️",label:"Coupons"},{id:"validator",icon:"✓",label:"Validator"},{id:"reviews",icon:"⭐",label:"Reviews"},{id:"settings",icon:"⚙️",label:"Settings"}];
  return <div style={bottomNav}>{tabs.map(t=><button key={t.id} onClick={()=>dispatch({type:"SET_MERCHANT_TAB",tab:t.id})} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",padding:"10px 4px 6px",background:"none",border:"none",cursor:"pointer",fontFamily:"inherit"}}><span style={{fontSize:20,marginBottom:2}}>{t.icon}</span><span style={{fontSize:10,fontWeight:600,color:active===t.id?C.amber:C.slate}}>{t.label}</span>{active===t.id&&<div style={{width:4,height:4,borderRadius:"50%",backgroundColor:C.amber,marginTop:3}}/>}</button>)}</div>;
}

function AdminNav({ active, dispatch }) {
  const tabs=[{id:"dashboard",icon:"📊",label:"Dashboard"},{id:"users",icon:"👥",label:"Users"},{id:"businesses",icon:"🏪",label:"Businesses"},{id:"moderation",icon:"⚖️",label:"Moderation"},{id:"redemptions",icon:"💰",label:"Redemptions"},{id:"settings",icon:"⚙️",label:"Settings"}];
  return <div style={bottomNav}>{tabs.map(t=><button key={t.id} onClick={()=>dispatch({type:"SET_ADMIN_TAB",tab:t.id})} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",padding:"10px 4px 6px",background:"none",border:"none",cursor:"pointer",fontFamily:"inherit"}}><span style={{fontSize:18,marginBottom:2}}>{t.icon}</span><span style={{fontSize:9,fontWeight:600,color:active===t.id?C.dusk:C.slate}}>{t.label}</span>{active===t.id&&<div style={{width:4,height:4,borderRadius:"50%",backgroundColor:C.dusk,marginTop:3}}/>}</button>)}</div>;
}

// ── REDUCER ────────────────────────────────────────────────────
const loadFromLocalStorage=()=>{
  try{
    const saved=localStorage.getItem("dealzone-state");
    if(saved){
      const parsed=JSON.parse(saved);
      return{
        ...parsed,
        earnedRewards:EARNED_REWARDS,
        // A previously saved prototype session must never bypass real auth.
        isAuthenticated:isSupabaseConfigured?false:Boolean(parsed.isAuthenticated),
        user:isSupabaseConfigured?null:parsed.user
      };
    }
  }catch(e){
    console.error("Failed to load state from localStorage",e);
  }
  return{screen:"home",activeTab:"home",couponId:null,rewardId:null,punchCardId:null,zoneId:null,amountSaved:0,savedCoupons:[],redemptions:[],earnedRewards:EARNED_REWARDS,isLoading:false,error:null,unreadNotifications:0,isAuthenticated:!isSupabaseConfigured,user:isSupabaseConfigured?null:{name:"Demo User",email:"demo@dealzone.local"},authScreen:"splash",authEmail:null,isMerchant:false,merchantProfile:null,merchantActiveTab:"analytics",merchantSignupMode:null,merchantSignupError:null,merchantSignupLoading:false,isAdmin:false,adminProfile:null,adminActiveTab:"dashboard",hasCompletedOnboarding:false,onboardingStep:1,selectedZoneOnboarding:null,selectedCategoriesOnboarding:[]};
};
const init=loadFromLocalStorage();
function reducer(s,a) {
  switch(a.type) {
    case "SIGN_UP_SUCCESS": return {...s,isAuthenticated:true,user:a.user,screen:"onboarding",activeTab:"home",hasCompletedOnboarding:false,onboardingStep:1};
    case "SIGN_IN_SUCCESS": return {...s,isAuthenticated:true,user:a.user,screen:s.hasCompletedOnboarding?"home":"onboarding",activeTab:"home",onboardingStep:s.hasCompletedOnboarding?1:1};
    case "SIGN_OUT": return {...s,isAuthenticated:false,user:null,screen:"home",activeTab:"home"};
    case "SWITCH_AUTH_SCREEN": return {...s,authScreen:a.authScreen,authEmail:a.authEmail||s.authEmail};
    case "SET_TAB": return {...s,activeTab:a.tab,screen:a.tab,error:null,zoneId:null};
    case "VIEW_DEAL_DROP": return {...s,screen:"deal-drop",error:null,zoneId:null};
    case "VIEW_COUPON": return {...s,screen:"coupon-detail",couponId:a.couponId,error:null};
    case "VIEW_ZONE": return {...s,screen:"zone-detail",zoneId:a.zoneId,error:null};
    case "START_REDEEM": return {...s,screen:"qr-redeem",couponId:a.couponId,error:null};
    case "COMPLETE_REDEEM": return {...s,screen:"redeem-success",couponId:a.couponId,amountSaved:a.amountSaved,redemptions:[...s.redemptions,a.couponId],error:null};
    case "START_REVIEW": return {...s,screen:"submit-review",couponId:a.couponId,error:null};
    case "SUBMIT_REVIEW": return {...s,screen:"rewards",activeTab:"rewards",error:null};
    case "VIEW_PUNCH_CARD": return {...s,screen:"punch-card-detail",punchCardId:a.punchCardId,error:null};
    case "REDEEM_REWARD": return {...s,screen:"redeem-reward",rewardId:a.rewardId,error:null};
    case "VIEW_REWARD": return {...s,screen:"reward-barcode",rewardId:a.rewardId,error:null};
    case "CLOSE_REWARD": return {...s,screen:"rewards",activeTab:"rewards",rewardId:null,error:null};
    case "TOGGLE_SAVE": return {...s,savedCoupons:s.savedCoupons.includes(a.couponId)?s.savedCoupons.filter(id=>id!==a.couponId):[...s.savedCoupons,a.couponId]};
    case "GO_BACK": return {...s,screen:s.punchCardId?"rewards":s.zoneId?"zones":s.activeTab,zoneId:null,punchCardId:null,rewardId:null,error:null};
    case "GO_HOME": return {...s,screen:"home",activeTab:"home",error:null,zoneId:null};
    case "SHOW_ERROR": return {...s,error:a.errorType,isLoading:false};
    case "DISMISS_ERROR": return {...s,error:null};
    case "SET_LOADING": return {...s,isLoading:true,error:null};
    case "CLEAR_LOADING": return {...s,isLoading:false};
    case "SET_MERCHANT_MODE": return {...s,isMerchant:true,merchantProfile:a.profile};
    case "SET_MERCHANT_TAB": return {...s,merchantActiveTab:a.tab,screen:a.tab,error:null};
    case "EXIT_MERCHANT_MODE": return {...s,isMerchant:false,merchantProfile:null,merchantActiveTab:"analytics",screen:"home",activeTab:"home"};
    case "START_MERCHANT_SIGNUP": return {...s,authScreen:a.mode==="new"?"merchant-new":"merchant-existing",merchantSignupMode:a.mode,merchantSignupError:null};
    case "SHOW_BUSINESS_PROFILE": return {...s,authScreen:"business-profile",merchantSignupError:null};
    case "SET_MERCHANT_SIGNUP_LOADING": return {...s,merchantSignupLoading:a.loading};
    case "SET_MERCHANT_SIGNUP_ERROR": return {...s,merchantSignupError:a.error};
    case "SET_ONBOARDING_ZONE": return {...s,selectedZoneOnboarding:a.zoneId,onboardingStep:2};
    case "SET_ONBOARDING_CATEGORIES": return {...s,selectedCategoriesOnboarding:a.categories,onboardingStep:3};
    case "COMPLETE_ONBOARDING": return {...s,hasCompletedOnboarding:true,screen:"home",activeTab:"home",onboardingStep:1};
    case "SET_ADMIN_MODE": return {...s,isAdmin:true,adminProfile:a.profile};
    case "EXIT_ADMIN_MODE": return {...s,isAdmin:false,adminProfile:null,adminActiveTab:"dashboard",screen:"home",activeTab:"home"};
    case "SET_ADMIN_TAB": return {...s,adminActiveTab:a.tab,screen:a.tab,error:null};
    default: return s;
  }
}

// ── APP ROOT ───────────────────────────────────────────────────
export default function App() {
  const [state,setState]=useState(init);

  // Integrate core data from Supabase with graceful fallback to mock data
  const { businesses: BUSINESSES } = useBusinesses(BUSINESSES_MOCK);
  const { coupons: COUPONS } = useAllCoupons(COUPONS_MOCK);
  const { zones: ZONES } = useZones(ZONES_MOCK);
  const { saveCoupon, unsaveCoupon } = useSaveCoupon();
  const { createRedemption } = useCreateRedemption();
  const { createReview } = useCreateReview();

  // Use mock data for reviews, punch cards, and earned rewards for now
  const REVIEWS = REVIEWS_MOCK;
  const PUNCH_CARDS = PUNCH_CARDS_MOCK;
  const EARNED_REWARDS = EARNED_REWARDS_MOCK;

  // Handler for saving/unsaving coupons with Supabase sync
  const handleToggleSaveCoupon = (couponId) => {
    const wasAlreadySaved = state.savedCoupons.includes(couponId);
    dispatch({ type: "TOGGLE_SAVE", couponId });

    const coupon = COUPONS.find(c => c.id === couponId);
    const message = wasAlreadySaved
      ? `Removed from saved (${coupon?.title || 'Offer'})`
      : `Saved! Check your rewards tab`;
    notify(message, wasAlreadySaved ? 'info' : 'success', 3000);

    // If user is authenticated, also sync to Supabase
    if (state.isAuthenticated && state.user && isSupabaseConfigured) {
      if (wasAlreadySaved) {
        unsaveCoupon(state.user.id || state.user.email, couponId).catch(err => {
          console.error("Failed to unsave coupon in Supabase:", err);
          notify("Failed to save changes", 'error', 4000);
        });
      } else {
        saveCoupon(state.user.id || state.user.email, couponId).catch(err => {
          console.error("Failed to save coupon in Supabase:", err);
          notify("Failed to save changes", 'error', 4000);
        });
      }
    }
  };

  // Handler for completing redemptions with Supabase sync
  const handleCompleteRedemption = (couponId, amountSaved) => {
    dispatch({ type: "COMPLETE_REDEEM", couponId, amountSaved });
    notify(`You saved $${amountSaved.toFixed(2)}! 🎉`, 'success', 4000);

    // If user is authenticated, also record in Supabase
    if (state.isAuthenticated && state.user && isSupabaseConfigured) {
      const coupon = COUPONS.find(c => c.id === couponId);
      if (coupon) {
        createRedemption(
          state.user.id || state.user.email,
          couponId,
          coupon.businessId,
          amountSaved
        ).catch(err => {
          console.error("Failed to record redemption in Supabase:", err);
          notify("Failed to record redemption", 'error', 4000);
        });
      }
    }
  };

  // Handler for submitting reviews with Supabase sync
  const handleSubmitReview = (businessId, couponId, rating, text, tags, authorName, authorInitials, authorColor) => {
    dispatch({ type: "SUBMIT_REVIEW", couponId });
    notify(`Thanks for your review! 🙌`, 'success', 4000);

    // If user is authenticated, also save to Supabase
    if (state.isAuthenticated && state.user && isSupabaseConfigured) {
      createReview(
        state.user.id || state.user.email,
        businessId,
        rating,
        text,
        tags,
        authorName,
        authorInitials,
        authorColor
      ).catch(err => {
        console.error("Failed to save review to Supabase:", err);
        notify("Failed to save review", 'error', 4000);
      });
    }
  };

  useEffect(()=>{
    if(!isSupabaseConfigured) return;
    let active=true;
    supabase.auth.getSession().then(({data})=>{
      if(active&&data.session){
        const u=data.session.user;
        setState(prev=>reducer(prev,{type:"SIGN_IN_SUCCESS",user:{email:u.email,name:u.user_metadata?.name||u.email?.split("@")[0]}}));
      }
    });
    const {data:{subscription}}=supabase.auth.onAuthStateChange((_event,session)=>{
      if(!active)return;
      if(session){const u=session.user;setState(prev=>reducer(prev,{type:"SIGN_IN_SUCCESS",user:{email:u.email,name:u.user_metadata?.name||u.email?.split("@")[0]}}));}
      else setState(prev=>reducer(prev,{type:"SIGN_OUT"}));
    });
    return()=>{active=false;subscription.unsubscribe();};
  },[]);

  useEffect(()=>{
    if(!isSupabaseConfigured || !state.isAuthenticated || !state.user) return;

    const checkMerchantRole = async () => {
      try {
        const { data, error } = await supabase
          .from('users')
          .select('*')
          .eq('email', state.user.email)
          .single();

        if (error) {
          console.warn('Could not fetch user profile for role check:', error);
          return;
        }

        if (data && data.role === 'admin') {
          setState(prev => reducer(prev, {
            type: "SET_ADMIN_MODE",
            profile: { ...data, name: data.name || state.user.name, email: data.email }
          }));
        } else if (data && data.role === 'merchant') {
          setState(prev => reducer(prev, {
            type: "SET_MERCHANT_MODE",
            profile: { ...data, name: data.name || state.user.name, email: data.email }
          }));
        }
      } catch (error) {
        console.error('Failed to check user role:', error);
      }
    };

    checkMerchantRole();
  },[state.isAuthenticated, state.user?.email]);

  useEffect(()=>{
    try{
      const stateToSave={screen:state.screen,activeTab:state.activeTab,couponId:state.couponId,rewardId:state.rewardId,zoneId:state.zoneId,amountSaved:state.amountSaved,savedCoupons:state.savedCoupons,redemptions:state.redemptions,isLoading:state.isLoading,error:state.error,unreadNotifications:state.unreadNotifications,isAuthenticated:state.isAuthenticated,user:state.user,authScreen:state.authScreen,authEmail:state.authEmail,isMerchant:state.isMerchant,merchantProfile:state.merchantProfile,merchantActiveTab:state.merchantActiveTab,isAdmin:state.isAdmin,adminProfile:state.adminProfile,adminActiveTab:state.adminActiveTab};
      localStorage.setItem("dealzone-state",JSON.stringify(stateToSave));
    }catch(e){
      console.error("Failed to save state to localStorage",e);
    }
  },[state]);
  const { notifications, notify, removeNotification } = useNotification();
  const dispatch=a=>setState(prev=>reducer(prev,a));
  const {screen,activeTab,couponId,amountSaved,isAuthenticated,authScreen,authEmail,isMerchant,merchantActiveTab,merchantSignupLoading,merchantSignupError,isAdmin,adminActiveTab}=state;

  const handleBusinessProfileSubmit=async(profile)=>{
    dispatch({type:"SET_MERCHANT_SIGNUP_LOADING",loading:true});
    try{
      if(!isSupabaseConfigured){
        notify("Connect Supabase to create a business account", 'error', 4000);
        dispatch({type:"SET_MERCHANT_SIGNUP_ERROR",error:"Connect Supabase to create a business account"});
        dispatch({type:"SET_MERCHANT_SIGNUP_LOADING",loading:false});
        return;
      }
      const currentUser=await getCurrentUser();
      if(!currentUser){
        notify("You must be logged in", 'error', 4000);
        dispatch({type:"SET_MERCHANT_SIGNUP_ERROR",error:"You must be logged in"});
        dispatch({type:"SET_MERCHANT_SIGNUP_LOADING",loading:false});
        return;
      }
      await updateUserRole(currentUser.id,"merchant");
      const business=await createBusiness(currentUser.id,profile);
      await createMerchantAnalytics(business.id);
      notify(`Welcome to the merchant dashboard! 🏪`, 'success', 3000);
      dispatch({type:"SET_MERCHANT_MODE",profile:{...state.user,role:"merchant",owner_id:currentUser.id}});
      dispatch({type:"SET_MERCHANT_TAB",tab:"analytics"});
      dispatch({type:"SET_MERCHANT_SIGNUP_LOADING",loading:false});
    }catch(err){
      const errorMsg=err?.message||"Failed to create business";
      notify(errorMsg, 'error', 4000);
      dispatch({type:"SET_MERCHANT_SIGNUP_ERROR",error:errorMsg});
      dispatch({type:"SET_MERCHANT_SIGNUP_LOADING",loading:false});
    }
  };

  const render=()=>{
    if(!isAuthenticated){
      if(authScreen==="splash") return <SplashScreen onGetStarted={()=>dispatch({type:"SWITCH_AUTH_SCREEN",authScreen:"signup"})} onSignIn={()=>dispatch({type:"SWITCH_AUTH_SCREEN",authScreen:"signin"})} onMerchant={()=>dispatch({type:"SWITCH_AUTH_SCREEN",authScreen:"merchant-signup"})}/>;
      if(authScreen==="verify") return <EmailVerificationScreen email={authEmail}/>;
      if(authScreen==="merchant-signup") return <MerchantSignUpOptionScreen onNewMerchant={()=>dispatch({type:"START_MERCHANT_SIGNUP",mode:"new"})} onExistingMerchant={()=>dispatch({type:"START_MERCHANT_SIGNUP",mode:"existing"})} onBack={()=>dispatch({type:"SWITCH_AUTH_SCREEN",authScreen:"splash"})}/>;
      if(authScreen==="merchant-new") return <SignUpScreen onSignUpSuccess={(user)=>{if(user.session){dispatch({type:"SWITCH_AUTH_SCREEN",authScreen:"business-profile",authEmail:user.email});}else{dispatch({type:"SWITCH_AUTH_SCREEN",authScreen:"verify",authEmail:user.email});}}} onSwitchToSignIn={()=>dispatch({type:"SWITCH_AUTH_SCREEN",authScreen:"signin"})}/>;
      if(authScreen==="business-profile") return <BusinessProfileScreen userEmail={authEmail} onProfileSubmit={handleBusinessProfileSubmit} onBack={()=>dispatch({type:"SWITCH_AUTH_SCREEN",authScreen:"splash"})} isLoading={merchantSignupLoading} error={merchantSignupError}/>;
      if(authScreen==="merchant-existing") return <SignInScreen onSignInSuccess={(session)=>dispatch({type:"SWITCH_AUTH_SCREEN",authScreen:"business-profile",authEmail:session?.user?.email})} onSwitchToSignUp={()=>dispatch({type:"SWITCH_AUTH_SCREEN",authScreen:"signup"})}/>;
      return authScreen==="signup"?<SignUpScreen onSignUpSuccess={(user)=>{if(user.session){dispatch({type:"SIGN_UP_SUCCESS",user:{email:user.email,name:user.name}});}else{dispatch({type:"SWITCH_AUTH_SCREEN",authScreen:"verify",authEmail:user.email});}}} onSwitchToSignIn={()=>dispatch({type:"SWITCH_AUTH_SCREEN",authScreen:"signin"})}/>:<SignInScreen onSignInSuccess={(session)=>dispatch({type:"SIGN_IN_SUCCESS",user:{email:session?.user?.email,name:session?.user?.user_metadata?.name||session?.user?.email?.split("@")[0]}})} onSwitchToSignUp={()=>dispatch({type:"SWITCH_AUTH_SCREEN",authScreen:"signup"})}/>;
    }
    if(isAdmin){
      const { adminActiveTab } = state;
      switch(adminActiveTab){
        case "dashboard": return <AdminDashboardScreen dispatch={dispatch}/>;
        case "users": return <AdminUsersScreen dispatch={dispatch}/>;
        case "businesses": return <AdminBusinessesScreen dispatch={dispatch}/>;
        case "moderation": return <AdminModerationScreen dispatch={dispatch}/>;
        case "redemptions": return <AdminRedemptionsScreen dispatch={dispatch}/>;
        case "settings": return <AdminSettingsScreen state={state} dispatch={dispatch}/>;
        default: return <AdminDashboardScreen dispatch={dispatch}/>;
      }
    }
    if(isMerchant){
      const merchantBusinessId=state.merchantProfile?.owner_id;
      switch(merchantActiveTab){
        case "analytics": return <MerchantAnalyticsScreen businessId={merchantBusinessId} dispatch={dispatch}/>;
        case "coupons": return <MerchantCouponsScreen businessId={merchantBusinessId} dispatch={dispatch}/>;
        case "validator": return <MerchantValidatorScreen businessId={merchantBusinessId} dispatch={dispatch}/>;
        case "reviews": return <MerchantReviewsScreen businessId={merchantBusinessId} dispatch={dispatch}/>;
        case "settings": return <MerchantSettingsScreen businessId={merchantBusinessId} state={state} dispatch={dispatch}/>;
        default: return <MerchantAnalyticsScreen businessId={merchantBusinessId} dispatch={dispatch}/>;
      }
    }
    switch(screen){
      case "onboarding": return <OnboardingScreen state={state} dispatch={dispatch}/>;
      case "home": return <HomeScreen state={state} dispatch={dispatch} onToggleSave={handleToggleSaveCoupon}/>;
      case "deal-drop": return <DealDropScreen dispatch={dispatch}/>;
      case "zones": return <ZonesScreen dispatch={dispatch}/>;
      case "zone-detail": return <ZoneDetailScreen zoneId={state.zoneId} state={state} dispatch={dispatch}/>;
      case "rewards": return <RewardsScreen state={state} dispatch={dispatch}/>;
      case "community": return <CommunityScreen dispatch={dispatch}/>;
      case "profile": return <ProfileScreen state={state} dispatch={dispatch}/>;
      case "coupon-detail": return <CouponDetailScreen couponId={couponId} state={state} dispatch={dispatch} onToggleSave={handleToggleSaveCoupon}/>;
      case "qr-redeem": return <QRScreen couponId={couponId} dispatch={dispatch} onCompleteRedemption={handleCompleteRedemption}/>;
      case "redeem-success": return <SuccessScreen couponId={couponId} amountSaved={amountSaved} dispatch={dispatch}/>;
      case "submit-review": return <ReviewScreen couponId={couponId} dispatch={dispatch} onSubmitReview={handleSubmitReview}/>;
      case "reward-barcode": return <RewardBarcodeScreen rewardId={state.rewardId} dispatch={dispatch}/>;
      case "punch-card-detail": return <PunchCardDetailScreen punchCardId={state.punchCardId} state={state} dispatch={dispatch}/>;
      case "redeem-reward": return <RedeemRewardScreen rewardId={state.rewardId} dispatch={dispatch}/>;
      default: return <HomeScreen state={state} dispatch={dispatch} onToggleSave={handleToggleSaveCoupon}/>;
    }
  };
  return (
    <div style={{fontFamily:"'Inter',-apple-system,sans-serif",backgroundColor:C.surface,minHeight:"100vh",maxWidth:430,margin:"0 auto",position:"relative",overflowX:"hidden"}}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;600;700;800&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600&display=swap');*{box-sizing:border-box;margin:0;padding:0}::-webkit-scrollbar{width:0}button{font-family:'Inter',sans-serif}input,textarea,select{font-size:16px}input:focus,textarea:focus,select:focus{outline:none}`}</style>
      <NotificationCenter notifications={notifications} onRemove={removeNotification}/>
      <div style={{backgroundColor:C.white,padding:"8px 16px",textAlign:"center",borderBottom:`1px solid ${C.muted}`,display:"flex",alignItems:"center",justifyContent:"center"}}>
        <Logo size={40}/>
      </div>
      {render()}
      {isAuthenticated&&isAdmin&&<AdminNav active={state.adminActiveTab} dispatch={dispatch}/>}
      {isAuthenticated&&isMerchant&&!isAdmin&&<MerchantNav active={merchantActiveTab} dispatch={dispatch}/>}
      {isAuthenticated&&!isMerchant&&!isAdmin&&screen!=="qr-redeem"&&screen!=="redeem-success"&&screen!=="submit-review"&&screen!=="punch-card-detail"&&screen!=="redeem-reward"&&<CustomerNav active={activeTab} dispatch={dispatch}/>}
    </div>
  );
}
