"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./page.module.css";

export function AgentDashboardActions() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function logout() {
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch("/api/agent/auth/logout", { method: "POST" });
      if (!response.ok) {
        const result = await response.json();
        setError(result.error ?? "Could not log out.");
        return;
      }
      router.replace("/agent/login");
      router.refresh();
    } catch {
      setError("Logout service is unavailable. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className={styles.actions}>
      <button type="button" onClick={logout} disabled={isLoading}>
        {isLoading ? "Signing out..." : "Sign out"}
      </button>
      {error && <span role="alert">{error}</span>}
    </div>
  );
}
