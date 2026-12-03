"use client";

import { useState } from "react";
import { login } from "@/app/(auth)/login/actions";

function MailIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg>;
}
function LockIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2" /></svg>;
}
function EyeIcon({ hidden }: { hidden: boolean }) {
  return hidden
    ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 3 18 18M10.6 10.6a2 2 0 0 0 2.8 2.8" /><path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c5 0 8.5 4.5 9 7-.2 1.1-1 2.3-2.1 3.4M6.2 6.2C3.8 7.7 2.3 10 2 12c.5 2.5 4 7 10 7 1.3 0 2.5-.3 3.6-.8" /></svg>
    : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg>;
}

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form action={login} className="form login-form">
      <div className="field login-field">
        <label htmlFor="login-email">Email login</label>
        <div className="login-input-wrap">
          <span className="login-field-icon"><MailIcon /></span>
          <input id="login-email" name="email" type="email" required autoComplete="email" placeholder="nama@gmail.com" />
        </div>
      </div>
      <div className="field login-field">
        <label htmlFor="login-password">Password</label>
        <div className="login-input-wrap">
          <span className="login-field-icon"><LockIcon /></span>
          <input id="login-password" name="password" type={showPassword ? "text" : "password"} required autoComplete="current-password" />
          <button className="login-password-toggle" type="button" aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"} onClick={() => setShowPassword((value) => !value)}>
            <EyeIcon hidden={!showPassword} />
          </button>
        </div>
      </div>
      <p className="login-forgot"><a href="/forgot-password">Lupa password?</a></p>
      <button className="btn login-submit" type="submit">
        <span aria-hidden="true">↪</span>
        Masuk ke Workspace
      </button>
      <a className="btn secondary login-guest" href="/guest">
        <span className="login-action-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg></span>
        Entry as Guest
      </a>
    </form>
  );
}
