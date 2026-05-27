import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

import { useAuth } from "../context/AuthContext";

const draftKey = "glow_signup_draft";

export const AuthPage = () => {
  const { session, profile, sendVerificationEmail, upsertProfile, signInWithPassword, signUpWithPassword } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const destination = (location.state as { from?: string } | null)?.from ?? "/dashboard";

  const params = new URLSearchParams(location.search);
  const qMode = (params.get("mode") as "signin" | "signup" | null) ?? null;
  const routeParams = useParams();
  const mode = (routeParams.mode as "signin" | "signup" | null) ?? qMode ?? "signup";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [verificationSent, setVerificationSent] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const draft = localStorage.getItem(draftKey);
    if (draft) {
      try {
        const parsed = JSON.parse(draft) as { name?: string; email?: string; phone?: string };
        setName(parsed.name ?? "");
        setEmail(parsed.email ?? "");
        setPhone(parsed.phone ?? "");
      } catch {
        localStorage.removeItem(draftKey);
      }
    }
  }, []);

  useEffect(() => {
    if (!session || !profile) {
      return;
    }

    navigate(profile.role === "admin" ? "/admin" : destination, { replace: true });
  }, [destination, navigate, profile, session]);

  const sendLink = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError(null);
    setMessage(null);

    try {
      const normalizedEmail = email.trim().toLowerCase();
      localStorage.setItem(
        draftKey,
        JSON.stringify({
          name: name.trim(),
          email: normalizedEmail,
          phone: phone.trim(),
        }),
      );

      if (mode === "signup") {
        // Create account with password; server will send verification email
        await signUpWithPassword(normalizedEmail, password, name.trim(), phone.trim());
        setVerificationSent(true);
        setMessage("Verification email sent. Open your inbox and click the link to continue.");
      } else {
        // fallback: magic link sign-in
        await sendVerificationEmail(normalizedEmail);
        setVerificationSent(true);
        setMessage("Verification email sent. Open your inbox and click the link to continue.");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to send verification email");
    } finally {
      setBusy(false);
    }
  };

  const signIn = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError(null);

    try {
      await signInWithPassword(email.trim().toLowerCase(), password);
      navigate(destination, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to sign in");
    } finally {
      setBusy(false);
    }
  };

  const completeProfile = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError(null);

    try {
      await upsertProfile({ name, phone });
      localStorage.removeItem(draftKey);
      navigate(destination, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to complete signup");
    } finally {
      setBusy(false);
    }
  };

  const userEmail = session?.user?.email ?? email;

  return (
    <section className="section-shell py-10">
      <div className="mx-auto w-full max-w-xl panel space-y-6">
        <header>
          <p className="badge">{mode === "signin" ? "Sign In" : "Email Verification"}</p>
          <h1 className="mt-2 font-display text-4xl text-brand-900">{mode === "signin" ? "Welcome back" : "Create your account"}</h1>
          <p className="mt-1 text-sm text-slate-600">{mode === "signin" ? "Sign in with your email and password." : "Signup with email verification only. Phone is used for service contact, not OTP."}</p>
        </header>

        {!session && mode === "signup" && (
          <form className="space-y-3" onSubmit={sendLink}>
            <input className="input" placeholder="Full name" value={name} onChange={(event) => setName(event.target.value)} required />
            <input
              className="input"
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
            <input
              className="input"
              placeholder="Phone number"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              required
            />
            <div className="relative">
              <input
                className="input pr-10"
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
              <button
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500"
                onClick={() => setShowPassword((v) => !v)}
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
            <button className="btn-primary w-full" type="submit" disabled={busy || !email.trim() || !name.trim() || !phone.trim() || !password.trim()}>
              {busy ? "Sending verification..." : "Create account & Send Verification"}
            </button>
          </form>
        )}

        {!session && mode === "signin" && (
          <form className="space-y-3" onSubmit={signIn}>
            <input
              className="input"
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
            <div className="relative">
              <input
                className="input pr-10"
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
              <button
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500"
                onClick={() => setShowPassword((v) => !v)}
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
            <button className="btn-primary w-full" type="submit" disabled={busy || !email.trim() || !password.trim()}>
              {busy ? "Signing in..." : "Sign In"}
            </button>
          </form>
        )}

        {session && !profile && (
          <form className="space-y-3" onSubmit={completeProfile}>
            <input className="input" placeholder="Full name" value={name} onChange={(event) => setName(event.target.value)} required />
            <input className="input" value={userEmail} disabled />
            <input
              className="input"
              placeholder="Phone number"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              required
            />
            <button className="btn-primary w-full" type="submit" disabled={busy || !name.trim() || !phone.trim()}>
              {busy ? "Finishing signup..." : "Complete Signup"}
            </button>
          </form>
        )}

        {verificationSent && !session && (
          <p className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700">
            Verification link sent to <strong>{email}</strong>. After clicking it, return to this page if needed.
          </p>
        )}

        {message && <p className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700">{message}</p>}
        {error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      </div>
    </section>
  );
};
