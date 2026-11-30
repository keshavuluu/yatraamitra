"use client";

import { ClipboardEvent, FormEvent, KeyboardEvent, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { company } from "@/config/company";
import styles from "./page.module.css";

type LoginMode = "otp" | "password";

export function AgentLoginForm() {
  const router = useRouter();
  const [mode, setMode] = useState<LoginMode>("otp");
  const [phone, setPhone] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [otpRequested, setOtpRequested] = useState(false);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [otpError, setOtpError] = useState("");
  const [otpMessage, setOtpMessage] = useState("");
  const [resendSeconds, setResendSeconds] = useState(0);
  const otpInputs = useRef<Array<HTMLInputElement | null>>([]);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [usernameError, setUsernameError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (resendSeconds === 0) return;
    const timer = window.setTimeout(() => setResendSeconds((seconds) => seconds - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [resendSeconds]);

  async function requestOtp() {
    const digits = phone.replace(/\D/g, "");
    if (digits.length !== 10) {
      setPhoneError("Enter a valid 10-digit mobile number.");
      return;
    }

    setPhoneError("");
    setOtp(["", "", "", ""]);
    setOtpError("");
    setOtpMessage("");
    setIsLoading(true);
    try {
      const response = await fetch("/api/agent/auth/otp", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ phone: digits })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Could not send an OTP.");
      setOtpRequested(true);
      setResendSeconds(30);
      setOtpMessage(result.message ?? "OTP sent.");
    } catch (error) {
      setOtpError(error instanceof Error ? error.message : "OTP service is unavailable.");
    } finally {
      setIsLoading(false);
    }
  }

  async function resendOtp() {
    setOtpError("");
    setOtpMessage("");
    setIsLoading(true);
    try {
      const response = await fetch("/api/agent/auth/otp/resend", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ phone })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Could not resend the OTP.");
      setResendSeconds(30);
      setOtpMessage(result.message ?? "OTP resent.");
    } catch (error) {
      setOtpError(error instanceof Error ? error.message : "OTP service is unavailable.");
    } finally {
      setIsLoading(false);
    }
  }

  function updateOtp(index: number, value: string) {
    const digits = value.replace(/\D/g, "");
    const nextOtp = [...otp];
    if (digits.length > 1) {
      const pastedDigits = digits.slice(0, otp.length - index).split("");
      pastedDigits.forEach((digit, offset) => {
        nextOtp[index + offset] = digit;
      });
      setOtp(nextOtp);
      setOtpError("");
      otpInputs.current[Math.min(index + pastedDigits.length, otp.length - 1)]?.focus();
      return;
    }

    nextOtp[index] = digits;
    setOtp(nextOtp);
    setOtpError("");
    if (digits && index < 3) otpInputs.current[index + 1]?.focus();
  }

  function handleOtpPaste(event: ClipboardEvent<HTMLInputElement>, index: number) {
    event.preventDefault();
    updateOtp(index, event.clipboardData.getData("text"));
  }

  function handleOtpKeyDown(event: KeyboardEvent<HTMLInputElement>, index: number) {
    if (event.key === "Backspace" && !otp[index] && index > 0) {
      otpInputs.current[index - 1]?.focus();
    }
    if (event.key === "ArrowLeft" && index > 0) otpInputs.current[index - 1]?.focus();
    if (event.key === "ArrowRight" && index < otp.length - 1) otpInputs.current[index + 1]?.focus();
  }

  async function verifyOtp() {
    if (!/^\d{6}$/.test(otp.join(""))) {
      setOtpError("Enter the complete 6-digit OTP.");
      setOtpMessage("");
      return;
    }
    setOtpError("");
    setOtpMessage("");
    setIsLoading(true);
    try {
      const response = await fetch("/api/agent/auth/otp/verify", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ phone, otp: otp.join("") })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "OTP verification failed.");
      router.replace("/agent/dashboard");
      router.refresh();
    } catch (error) {
      setOtpError(error instanceof Error ? error.message : "Agent authentication is unavailable.");
    } finally {
      setIsLoading(false);
    }
  }

  async function submitPassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const hasUsername = username.trim().length > 0;
    const hasPassword = password.length > 0;
    setUsernameError(hasUsername ? "" : "Enter your email address.");
    setPasswordError(hasPassword ? "" : "Enter your password.");
    setPasswordMessage("");
    if (!hasUsername || !hasPassword) return;

    setIsLoading(true);
    try {
      const response = await fetch("/api/agent/auth/password", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email: username.trim(), password, rememberMe })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Email or password is incorrect.");
      router.replace("/agent/dashboard");
      router.refresh();
    } catch (error) {
      setPasswordMessage(error instanceof Error ? error.message : "Agent authentication is unavailable.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section className={styles.card} aria-label="Agent login">
      <div className={styles.cardHeader}>
        <Image src={company.logoPath} alt="YatraaMitra" width={220} height={80} priority className={styles.logo} />
        <h2>Agent Login</h2>
        <p>Welcome back! Login to manage your bookings</p>
      </div>

      <div className={styles.tabs} role="tablist" aria-label="Choose a login method">
        <button
          type="button"
          role="tab"
          aria-selected={mode === "otp"}
          aria-controls="otp-panel"
          id="otp-tab"
          className={mode === "otp" ? styles.activeTab : ""}
          onClick={() => setMode("otp")}
        >
          Login with OTP
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "password"}
          aria-controls="password-panel"
          id="password-tab"
          className={mode === "password" ? styles.activeTab : ""}
          onClick={() => setMode("password")}
        >
          Login with Password
        </button>
      </div>

      {mode === "otp" ? (
        <div id="otp-panel" role="tabpanel" aria-labelledby="otp-tab" className={styles.panel}>
          <label className={styles.label} htmlFor="agent-phone">Phone Number</label>
          <div className={`${styles.phoneInput} ${phoneError ? styles.inputError : ""}`}>
            <span className={styles.countryCode}>+91</span>
            <input
              id="agent-phone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              placeholder="Enter 10-digit Mobile Number"
              value={phone}
              maxLength={10}
              onChange={(event) => {
                const nextPhone = event.target.value.replace(/\D/g, "").slice(0, 10);
                setPhone(nextPhone);
                setPhoneError("");
                setOtpRequested(false);
                setOtp(["", "", "", ""]);
                setResendSeconds(0);
                setOtpError("");
                setOtpMessage("");
              }}
              aria-invalid={Boolean(phoneError)}
              aria-describedby={phoneError ? "phone-error" : undefined}
            />
          </div>
          {phoneError && <p className={styles.error} id="phone-error" role="alert">{phoneError}</p>}

          {!otpRequested ? (
            <button type="button" className={styles.primaryButton} onClick={requestOtp} disabled={isLoading}>
              {isLoading ? <><span className={styles.spinner} aria-hidden="true" />Sending...</> : "Send OTP"}
            </button>
          ) : (
            <>
              <div className={styles.otpHeading}>
                <span className={styles.label}>Enter 6-digit OTP</span>
                <span className={styles.sentTo}>+91 {phone}</span>
              </div>
              <div className={styles.otpBoxes} aria-label="6-digit OTP">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    ref={(element) => { otpInputs.current[index] = element; }}
                    type="text"
                    inputMode="numeric"
                    autoComplete={index === 0 ? "one-time-code" : "off"}
                    aria-label={`OTP digit ${index + 1}`}
                    maxLength={1}
                    value={digit}
                    onChange={(event) => updateOtp(index, event.target.value)}
                    onKeyDown={(event) => handleOtpKeyDown(event, index)}
                    onPaste={(event) => handleOtpPaste(event, index)}
                    aria-invalid={Boolean(otpError)}
                    className={otpError ? styles.otpBoxError : ""}
                  />
                ))}
              </div>
              {otpError && <p className={styles.error} role="alert">{otpError}</p>}
              <div className={styles.resendRow}>
                {resendSeconds > 0 ? (
                  <span>Resend OTP in <strong>00:{String(resendSeconds).padStart(2, "0")}</strong></span>
                ) : (
                  <button type="button" onClick={resendOtp} disabled={isLoading}>Resend OTP</button>
                )}
              </div>
              <button type="button" className={styles.primaryButton} onClick={verifyOtp} disabled={isLoading}>
                {isLoading ? <><span className={styles.spinner} aria-hidden="true" />Verifying...</> : "Verify & Login"}
              </button>
            </>
          )}
          {!otpRequested && otpError && <p className={styles.error} role="alert">{otpError}</p>}
          {otpMessage && <p className={styles.notice} role="status">{otpMessage}</p>}
        </div>
      ) : (
        <form id="password-panel" role="tabpanel" aria-labelledby="password-tab" className={styles.panel} onSubmit={submitPassword} noValidate>
          <label className={styles.label} htmlFor="agent-username">Email ID</label>
          <input
            id="agent-username"
            className={`${styles.textInput} ${usernameError ? styles.inputError : ""}`}
            type="email"
            autoComplete="username"
            placeholder="Enter your email address"
            value={username}
            onChange={(event) => {
              setUsername(event.target.value);
              setUsernameError("");
              setPasswordMessage("");
            }}
            aria-invalid={Boolean(usernameError)}
            aria-describedby={usernameError ? "username-error" : undefined}
          />
          {usernameError && <p className={styles.error} id="username-error" role="alert">{usernameError}</p>}

          <label className={`${styles.label} ${styles.passwordLabel}`} htmlFor="agent-password">Password</label>
          <div className={`${styles.passwordInput} ${passwordError ? styles.inputError : ""}`}>
            <input
              id="agent-password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                setPasswordError("");
                setPasswordMessage("");
              }}
              aria-invalid={Boolean(passwordError)}
              aria-describedby={passwordError ? "password-error" : undefined}
            />
            <button
              type="button"
              className={styles.eyeButton}
              onClick={() => setShowPassword((visible) => !visible)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
            >
              {showPassword ? (
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3l18 18M10.6 10.7a2 2 0 002.7 2.7M9.9 5.2A10.7 10.7 0 0112 5c5.2 0 8.5 4.7 9.5 6.5a1 1 0 010 1 15 15 0 01-3 3.6M6.2 6.3a16 16 0 00-3.7 5.2 1 1 0 000 1C3.5 14.3 6.8 19 12 19c1 0 2-.2 2.8-.5" /></svg>
              ) : (
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12s3.2-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.2 6.5-9.5 6.5S2.5 12 2.5 12z" /><circle cx="12" cy="12" r="2.7" /></svg>
              )}
            </button>
          </div>
          {passwordError && <p className={styles.error} id="password-error" role="alert">{passwordError}</p>}

          <div className={styles.passwordOptions}>
            <label className={styles.remember}>
              <input type="checkbox" checked={rememberMe} onChange={(event) => setRememberMe(event.target.checked)} />
              <span>Remember Me</span>
            </label>
            <a href={`${company.emailLink}?subject=Agent%20password%20help`}>Forgot Password?</a>
          </div>

          <button type="submit" className={styles.primaryButton} disabled={isLoading}>
            {isLoading ? <><span className={styles.spinner} aria-hidden="true" />Logging in...</> : "Login"}
          </button>
          {passwordMessage && <p className={styles.notice} role="status">{passwordMessage}</p>}
        </form>
      )}

      <div className={styles.divider}><span>OR</span></div>
      <p className={styles.registerPrompt}>New Agent? <Link href="/agent/register">Create Account</Link></p>
      <p className={styles.support}>Need Help? Call Support: <a href={company.phoneLink}>{company.phone}</a></p>
    </section>
  );
}
