"use client";

import { FormEvent, useState } from "react";
import styles from "./page.module.css";

type AuthMode = "login" | "signup";

export function CustomerAuthForm({ nextPath }: { nextPath: string }) {
  const [mode, setMode] = useState<AuthMode>("login");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");

    if (mode === "signup" && fullName.trim().length < 2) {
      setError("Enter your full name.");
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Enter a valid email address.");
      return;
    }
    if (mode === "signup" && password.length < 8) {
      setError("Use a password with at least 8 characters.");
      return;
    }
    if (!password) {
      setError("Enter your password.");
      return;
    }

    setIsLoading(true);
    try {
      const endpoint = mode === "signup"
        ? `/api/customer/auth/signup?next=${encodeURIComponent(nextPath)}`
        : "/api/customer/auth/login";
      const body = mode === "signup"
        ? { fullName: fullName.trim(), email: email.trim(), password }
        : { email: email.trim(), password };
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(body)
      });
      const result = await response.json();

      if (!response.ok) throw new Error(result.error ?? "Could not continue.");
      if (result.requiresEmailConfirmation) {
        setMessage("Check your email and confirm your account, then return here to sign in.");
        return;
      }
      window.location.assign(nextPath);
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : "Authentication is unavailable.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      <div className={styles.tabs} role="tablist" aria-label="Customer account option">
        <button type="button" role="tab" aria-selected={mode === "login"} className={mode === "login" ? styles.activeTab : ""} onClick={() => { setMode("login"); setError(""); setMessage(""); }}>
          Log in
        </button>
        <button type="button" role="tab" aria-selected={mode === "signup"} className={mode === "signup" ? styles.activeTab : ""} onClick={() => { setMode("signup"); setError(""); setMessage(""); }}>
          Sign up
        </button>
      </div>
      <form className={styles.form} onSubmit={submit} noValidate>
        {mode === "signup" && (
          <label>
            <span>Full name</span>
            <input autoComplete="name" value={fullName} onChange={(event) => setFullName(event.target.value)} />
          </label>
        )}
        <label>
          <span>Email address</span>
          <input type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} />
        </label>
        <label>
          <span>Password {mode === "signup" && <small>(at least 8 characters)</small>}</span>
          <input type="password" autoComplete={mode === "signup" ? "new-password" : "current-password"} value={password} onChange={(event) => setPassword(event.target.value)} />
        </label>
        {error && <p className={styles.error} role="alert">{error}</p>}
        {message && <p className={styles.notice} role="status">{message}</p>}
        <button type="submit" className={styles.submitButton} disabled={isLoading}>
          {isLoading ? "Please wait..." : mode === "login" ? "Log in and continue" : "Create account"}
        </button>
      </form>
    </>
  );
}
