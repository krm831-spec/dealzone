import { useState } from "react";
import { signIn, signUp, supabase, isSupabaseConfigured } from "../services/api";

const C = { ink: "#1A1740", night: "#1E1B4B", dusk: "#4C46A8", amber: "#F59E0B", amberSoft: "#FEF3C7", emerald: "#10B981", emeraldSoft: "#D1FAE5", surface: "#F8F7FF", card: "#FFFFFF", slate: "#64748B", muted: "#E2E1F0", error: "#EF4444", errorSoft: "#FEE2E2" };

const primaryBtn = { backgroundColor: C.night, color: C.card, fontWeight: 700, fontSize: 16, padding: "14px 20px", borderRadius: 999, border: "none", cursor: "pointer", width: "100%", fontFamily: "inherit" };
const secondaryBtn = { backgroundColor: "transparent", color: C.night, fontWeight: 600, fontSize: 15, padding: "12px 20px", borderRadius: 999, border: `2px solid ${C.night}`, cursor: "pointer", width: "100%", fontFamily: "inherit" };
const amberBtn = { backgroundColor: C.amber, color: C.night, fontWeight: 700, fontSize: 16, padding: "14px 20px", borderRadius: 999, border: "none", cursor: "pointer", width: "100%", fontFamily: "inherit" };
const oauthBtn = { backgroundColor: C.card, color: C.night, fontWeight: 600, fontSize: 14, padding: "12px 20px", borderRadius: 999, border: `1px solid ${C.muted}`, cursor: "pointer", flex: 1, fontFamily: "inherit", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 };

export function SplashScreen({ onGetStarted, onSignIn, onMerchant }) {
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: 24, justifyContent: "space-between", background: `linear-gradient(135deg, ${C.night} 0%, ${C.dusk} 100%)`, color: C.card, minHeight: "100vh" }}>
      <div style={{ textAlign: "center", marginTop: 60 }}>
        <div style={{ fontSize: 72, fontWeight: 800, marginBottom: 16, fontFamily: "'DM Sans',sans-serif" }}>DZ</div>
      </div>

      <div style={{ textAlign: "center", marginBottom: 40 }}>
        <h1 style={{ fontSize: 42, fontWeight: 800, marginBottom: 16, fontFamily: "'DM Sans',sans-serif" }}>
          Deal<span style={{ color: C.amber }}>Zone</span>
        </h1>
        <p style={{ fontSize: 18, fontWeight: 600, marginBottom: 8, lineHeight: 1.4 }}>Deals find you.</p>
        <p style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", lineHeight: 1.6 }}>
          Unlock exclusive local offers and rewards wherever you go.
        </p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <button onClick={onGetStarted} style={{ ...amberBtn }}>
          Get Started
        </button>
        <button onClick={onMerchant} style={{ ...secondaryBtn, backgroundColor: "rgba(255,255,255,0.1)", borderColor: C.card, color: C.card }}>
          🏪 Are You a Business?
        </button>
        <p style={{ textAlign: "center", fontSize: 14, color: "rgba(255,255,255,0.8)" }}>
          Already have an account?{" "}
          <span onClick={onSignIn} style={{ color: C.amber, fontWeight: 700, cursor: "pointer" }}>
            Log in
          </span>
        </p>
      </div>
    </div>
  );
}

export function SignUpScreen({ onSignUpSuccess, onSwitchToSignIn }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSignUp = async (e) => {
    e.preventDefault();
    setError("");

    if (!name || !email || !password) {
      setError("Please fill in all fields");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords don't match");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }

    if (!isSupabaseConfigured) {
      setError("Connect Supabase to create a real account. Demo mode is still available from the existing prototype.");
      return;
    }
    setLoading(true);
    try {
      const result = await signUp(email, password, name);
      onSignUpSuccess({ name, email, session: result.session });
    } catch (err) {
      setError(err?.message || "We couldn't create your account. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: 24, paddingTop: 16 }}>
      <button onClick={onSwitchToSignIn} style={{ alignSelf: "flex-start", background: "none", border: "none", fontSize: 28, cursor: "pointer", padding: 0 }}>
        ←
      </button>

      <div style={{ marginBottom: 32, textAlign: "center", marginTop: 16 }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>🎯</div>
        <h1 style={{ fontSize: 24, fontWeight: 800, color: C.night, marginBottom: 8, fontFamily: "'DM Sans',sans-serif" }}>
          Create your account
        </h1>
        <p style={{ fontSize: 14, color: C.slate }}>Sign up to unlock exclusive deals and earn rewards.</p>
      </div>

      <form onSubmit={handleSignUp} style={{ display: "flex", flexDirection: "column", gap: 14, flex: 1 }}>
        <div>
          <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: C.night, marginBottom: 8 }}>
            Full Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your full name"
            style={{
              width: "100%",
              padding: "12px 16px",
              fontSize: 15,
              border: `2px solid ${C.muted}`,
              borderRadius: 8,
              fontFamily: "inherit",
              boxSizing: "border-box",
            }}
          />
        </div>

        <div>
          <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: C.night, marginBottom: 8 }}>
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            style={{
              width: "100%",
              padding: "12px 16px",
              fontSize: 15,
              border: `2px solid ${C.muted}`,
              borderRadius: 8,
              fontFamily: "inherit",
              boxSizing: "border-box",
            }}
          />
        </div>

        <div>
          <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: C.night, marginBottom: 8 }}>
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Create a password"
            style={{
              width: "100%",
              padding: "12px 16px",
              fontSize: 15,
              border: `2px solid ${C.muted}`,
              borderRadius: 8,
              fontFamily: "inherit",
              boxSizing: "border-box",
            }}
          />
        </div>

        <div>
          <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: C.night, marginBottom: 8 }}>
            Confirm Password
          </label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm your password"
            style={{
              width: "100%",
              padding: "12px 16px",
              fontSize: 15,
              border: `2px solid ${C.muted}`,
              borderRadius: 8,
              fontFamily: "inherit",
              boxSizing: "border-box",
            }}
          />
          <p style={{ fontSize: 12, color: C.slate, marginTop: 6 }}>Must be at least 8 characters</p>
        </div>

        {error && (
          <div style={{ backgroundColor: C.errorSoft, color: C.error, padding: 12, borderRadius: 8, fontSize: 13, fontWeight: 600 }}>
            {error}
          </div>
        )}

        <div style={{ flex: 1 }} />

        <button type="submit" disabled={loading} style={{ ...primaryBtn, opacity: loading ? 0.6 : 1, cursor: loading ? "not-allowed" : "pointer" }}>
          {loading ? "Creating Account..." : "Sign Up"}
        </button>

        <p style={{ textAlign: "center", fontSize: 14, color: C.slate }}>
          Already have an account?{" "}
          <span onClick={onSwitchToSignIn} style={{ color: C.amber, fontWeight: 700, cursor: "pointer" }}>
            Log in
          </span>
        </p>
      </form>
    </div>
  );
}

export function SignInScreen({ onSignInSuccess, onSwitchToSignUp }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSignIn = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please enter email and password");
      return;
    }

    if (!isSupabaseConfigured) {
      setError("Connect Supabase to sign in with a real account.");
      return;
    }
    setLoading(true);
    try {
      const result = await signIn(email, password);
      onSignInSuccess(result.session);
    } catch (err) {
      setError(err?.message || "Email or password was not accepted.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: 24, paddingTop: 16 }}>
      <button onClick={onSwitchToSignUp} style={{ alignSelf: "flex-start", background: "none", border: "none", fontSize: 28, cursor: "pointer", padding: 0 }}>
        ←
      </button>

      <div style={{ marginBottom: 32, textAlign: "center", marginTop: 16 }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>🎯</div>
        <h1 style={{ fontSize: 24, fontWeight: 800, color: C.night, marginBottom: 8, fontFamily: "'DM Sans',sans-serif" }}>
          Welcome back!
        </h1>
        <p style={{ fontSize: 14, color: C.slate }}>Log in to continue finding the best local deals.</p>
      </div>

      <form onSubmit={handleSignIn} style={{ display: "flex", flexDirection: "column", gap: 14, flex: 1 }}>
        <div>
          <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: C.night, marginBottom: 8 }}>
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            style={{
              width: "100%",
              padding: "12px 16px",
              fontSize: 15,
              border: `2px solid ${C.muted}`,
              borderRadius: 8,
              fontFamily: "inherit",
              boxSizing: "border-box",
            }}
          />
        </div>

        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <label style={{ fontSize: 13, fontWeight: 600, color: C.night }}>Password</label>
            <span onClick={() => {}} style={{ fontSize: 12, color: C.amber, fontWeight: 600, cursor: "pointer" }}>
              Forgot password?
            </span>
          </div>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            style={{
              width: "100%",
              padding: "12px 16px",
              fontSize: 15,
              border: `2px solid ${C.muted}`,
              borderRadius: 8,
              fontFamily: "inherit",
              boxSizing: "border-box",
            }}
          />
        </div>

        {error && (
          <div style={{ backgroundColor: C.errorSoft, color: C.error, padding: 12, borderRadius: 8, fontSize: 13, fontWeight: 600 }}>
            {error}
          </div>
        )}

        <div style={{ flex: 1 }} />

        <button type="submit" disabled={loading} style={{ ...primaryBtn, opacity: loading ? 0.6 : 1, cursor: loading ? "not-allowed" : "pointer" }}>
          {loading ? "Signing In..." : "Log In"}
        </button>

        <div style={{ display: "flex", gap: 8, alignItems: "center", margin: "8px 0" }}>
          <div style={{ flex: 1, height: 1, backgroundColor: C.muted }} />
          <span style={{ fontSize: 12, color: C.slate, fontWeight: 600 }}>or continue with</span>
          <div style={{ flex: 1, height: 1, backgroundColor: C.muted }} />
        </div>

        <div style={{ display: "flex", gap: 12 }}>
          <button style={{ ...oauthBtn }}>
            <span style={{ fontSize: 20 }}>G</span> Google
          </button>
          <button style={{ ...oauthBtn }}>
            <span style={{ fontSize: 18 }}>🍎</span> Apple
          </button>
        </div>

        <p style={{ textAlign: "center", fontSize: 14, color: C.slate }}>
          Don't have an account?{" "}
          <span onClick={onSwitchToSignUp} style={{ color: C.amber, fontWeight: 700, cursor: "pointer" }}>
            Sign up
          </span>
        </p>
      </form>
    </div>
  );
}

export function EmailVerificationScreen({ email }) {
  const [loading, setLoading] = useState(false);

  const [message, setMessage] = useState("");
  const handleResend = async () => {
    setLoading(true);
    setMessage("");
    try {
      const { error } = await supabase.auth.resend({ type: "signup", email });
      if (error) throw error;
      setMessage("Verification email sent.");
    } catch (err) {
      setMessage(err?.message || "We couldn't resend the email.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: 24, justifyContent: "space-between", background: `linear-gradient(135deg, ${C.night} 0%, ${C.dusk} 100%)`, color: C.card, minHeight: "100vh", textAlign: "center" }}>
      <div />

      <div>
        <div style={{ fontSize: 80, marginBottom: 24 }}>✉️</div>

        <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 12, fontFamily: "'DM Sans',sans-serif" }}>
          Check your email
        </h1>

        <p style={{ fontSize: 15, color: "rgba(255,255,255,0.9)", marginBottom: 24, lineHeight: 1.6 }}>
          We've sent a verification link to <strong>{email}</strong>
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 32, textAlign: "left" }}>
          <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
            <span style={{ fontSize: 20 }}>✉️</span>
            <div>
              <p style={{ fontWeight: 600, marginBottom: 4 }}>Click the link</p>
              <p style={{ fontSize: 13, color: "rgba(255,255,255,0.7)" }}>Click the link in the email to verify your account.</p>
            </div>
          </div>

          <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
            <span style={{ fontSize: 20 }}>⏱️</span>
            <div>
              <p style={{ fontWeight: 600, marginBottom: 4 }}>Link expires soon</p>
              <p style={{ fontSize: 13, color: "rgba(255,255,255,0.7)" }}>The link will expire in 15 minutes.</p>
            </div>
          </div>

          <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
            <span style={{ fontSize: 20 }}>🛡️</span>
            <div>
              <p style={{ fontWeight: 600, marginBottom: 4 }}>Check spam</p>
              <p style={{ fontSize: 13, color: "rgba(255,255,255,0.7)" }}>If you don't see the email, check your spam folder.</p>
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <button onClick={handleResend} disabled={loading} style={{ ...amberBtn, opacity: loading ? 0.6 : 1, cursor: loading ? "not-allowed" : "pointer" }}>
          {loading ? "Resending..." : "Resend Email"}
        </button>
        {message && <p style={{ fontSize: 13, color: C.card }}>{message}</p>}
        <p style={{ fontSize: 14, color: C.amber, fontWeight: 600, cursor: "pointer" }}>Change Email Address</p>
      </div>
    </div>
  );
}

export function MerchantSignUpOptionScreen({ onNewMerchant, onExistingMerchant, onBack }) {
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: 24, paddingTop: 16 }}>
      <button onClick={onBack} style={{ alignSelf: "flex-start", background: "none", border: "none", fontSize: 28, cursor: "pointer", padding: 0 }}>
        ←
      </button>

      <div style={{ marginBottom: 32, textAlign: "center", marginTop: 16 }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>🏪</div>
        <h1 style={{ fontSize: 24, fontWeight: 800, color: C.night, marginBottom: 8, fontFamily: "'DM Sans',sans-serif" }}>
          Set Up Your Business
        </h1>
        <p style={{ fontSize: 14, color: C.slate }}>Manage coupons, validate redemptions, track customer engagement</p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
        <div onClick={onNewMerchant} style={{ padding: 20, border: `2px solid ${C.muted}`, borderRadius: 12, cursor: "pointer", transition: "all 0.2s" }} onMouseEnter={(e) => e.currentTarget.style.borderColor = C.amber} onMouseLeave={(e) => e.currentTarget.style.borderColor = C.muted}>
          <div style={{ fontSize: 32, marginBottom: 12 }}>✨</div>
          <h3 style={{ fontSize: 16, fontWeight: 700, color: C.night, marginBottom: 6 }}>New Business</h3>
          <p style={{ fontSize: 13, color: C.slate, lineHeight: 1.5 }}>Create a new account and register your business</p>
        </div>

        <div onClick={onExistingMerchant} style={{ padding: 20, border: `2px solid ${C.muted}`, borderRadius: 12, cursor: "pointer", transition: "all 0.2s" }} onMouseEnter={(e) => e.currentTarget.style.borderColor = C.amber} onMouseLeave={(e) => e.currentTarget.style.borderColor = C.muted}>
          <div style={{ fontSize: 32, marginBottom: 12 }}>📱</div>
          <h3 style={{ fontSize: 16, fontWeight: 700, color: C.night, marginBottom: 6 }}>Existing Customer</h3>
          <p style={{ fontSize: 13, color: C.slate, lineHeight: 1.5 }}>Convert your account to manage a business</p>
        </div>
      </div>
    </div>
  );
}

export function BusinessProfileScreen({ onProfileSubmit, onBack, isLoading, error, userEmail }) {
  const [businessName, setBusinessName] = useState("");
  const [category, setCategory] = useState("restaurant");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [description, setDescription] = useState("");
  const [localError, setLocalError] = useState("");

  const categories = ["restaurant", "cafe", "retail", "salon", "gym", "entertainment", "grocery", "pharmacy", "other"];

  const handleSubmit = (e) => {
    e.preventDefault();
    setLocalError("");

    if (!businessName.trim() || !address.trim()) {
      setLocalError("Business name and address are required");
      return;
    }

    onProfileSubmit({
      name: businessName,
      category,
      address,
      phone,
      description,
      ownerEmail: userEmail,
    });
  };

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: 24, paddingTop: 16 }}>
      <button onClick={onBack} style={{ alignSelf: "flex-start", background: "none", border: "none", fontSize: 28, cursor: "pointer", padding: 0 }}>
        ←
      </button>

      <div style={{ marginBottom: 32, textAlign: "center", marginTop: 16 }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>📋</div>
        <h1 style={{ fontSize: 24, fontWeight: 800, color: C.night, marginBottom: 8, fontFamily: "'DM Sans',sans-serif" }}>
          Business Details
        </h1>
        <p style={{ fontSize: 14, color: C.slate }}>Tell us about your business</p>
      </div>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14, flex: 1 }}>
        <div>
          <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: C.night, marginBottom: 8 }}>
            Business Name *
          </label>
          <input type="text" value={businessName} onChange={(e) => setBusinessName(e.target.value)} placeholder="e.g., Coffee Corner" style={{ width: "100%", padding: "12px 16px", fontSize: 15, border: `2px solid ${C.muted}`, borderRadius: 8, fontFamily: "inherit", boxSizing: "border-box" }} />
        </div>

        <div>
          <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: C.night, marginBottom: 8 }}>
            Category
          </label>
          <select value={category} onChange={(e) => setCategory(e.target.value)} style={{ width: "100%", padding: "12px 16px", fontSize: 15, border: `2px solid ${C.muted}`, borderRadius: 8, fontFamily: "inherit", boxSizing: "border-box" }}>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: C.night, marginBottom: 8 }}>
            Address *
          </label>
          <input type="text" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="e.g., 123 Main St, City, State 12345" style={{ width: "100%", padding: "12px 16px", fontSize: 15, border: `2px solid ${C.muted}`, borderRadius: 8, fontFamily: "inherit", boxSizing: "border-box" }} />
        </div>

        <div>
          <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: C.night, marginBottom: 8 }}>
            Phone
          </label>
          <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="(555) 123-4567" style={{ width: "100%", padding: "12px 16px", fontSize: 15, border: `2px solid ${C.muted}`, borderRadius: 8, fontFamily: "inherit", boxSizing: "border-box" }} />
        </div>

        <div>
          <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: C.night, marginBottom: 8 }}>
            Description
          </label>
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Tell customers what makes your business special..." style={{ width: "100%", padding: "12px 16px", fontSize: 15, border: `2px solid ${C.muted}`, borderRadius: 8, fontFamily: "inherit", boxSizing: "border-box", resize: "vertical", minHeight: 80 }} />
        </div>

        {error && (
          <div style={{ backgroundColor: C.errorSoft, color: C.error, padding: 12, borderRadius: 8, fontSize: 13, fontWeight: 600 }}>
            {error}
          </div>
        )}
        {localError && (
          <div style={{ backgroundColor: C.errorSoft, color: C.error, padding: 12, borderRadius: 8, fontSize: 13, fontWeight: 600 }}>
            {localError}
          </div>
        )}

        <div style={{ flex: 1 }} />

        <button type="submit" disabled={isLoading} style={{ ...primaryBtn, opacity: isLoading ? 0.6 : 1, cursor: isLoading ? "not-allowed" : "pointer" }}>
          {isLoading ? "Creating Business..." : "Create Business Profile"}
        </button>
      </form>
    </div>
  );
}
