import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { AgentDashboardActions } from "./AgentDashboardActions";
import styles from "./page.module.css";

export const dynamic = "force-dynamic";

export default async function AgentDashboardPage() {
  const supabase = await createSupabaseServerClient();
  const { data: claimsData, error: claimsError } = await supabase.auth.getClaims();
  const agentId = claimsData?.claims?.sub;

  if (claimsError || !agentId) {
    redirect("/agent/login");
  }

  const { data: agent, error: agentError } = await supabase
    .from("agents")
    .select("full_name, agency_name, status")
    .eq("id", agentId)
    .maybeSingle();

  if (agentError) throw new Error("Unable to load agent account.");
  if (!agent || agent.status !== "approved") redirect("/agent/login");

  const [bookingsResult, walletResult] = await Promise.all([
    supabase
      .from("agent_bookings")
      .select("id, booking_reference, destination, status, travel_date, created_at")
      .order("created_at", { ascending: false })
      .limit(10),
    supabase
      .from("agent_wallets")
      .select("balance, currency")
      .eq("agent_id", agentId)
      .maybeSingle()
  ]);

  if (bookingsResult.error) throw new Error("Unable to load agent bookings.");
  if (walletResult.error) throw new Error("Unable to load agent wallet.");

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>YatraaMitra Partner Portal</p>
          <h1>Welcome, {agent.full_name}</h1>
          <p className={styles.agency}>{agent.agency_name}</p>
        </div>
        <AgentDashboardActions />
      </header>

      <section className={styles.summary} aria-label="Agent account summary">
        <article className={styles.summaryCard}>
          <span>Wallet balance</span>
          <strong>
            {new Intl.NumberFormat("en-IN", {
              style: "currency",
              currency: walletResult.data?.currency ?? "INR"
            }).format(Number(walletResult.data?.balance ?? 0))}
          </strong>
        </article>
        <article className={styles.summaryCard}>
          <span>Recent bookings</span>
          <strong>{bookingsResult.data.length}</strong>
        </article>
      </section>

      <section className={styles.bookings}>
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>Your activity</p>
            <h2>Recent bookings</h2>
          </div>
        </div>
        {bookingsResult.data.length ? (
          <div className={styles.tableWrap}>
            <table>
              <thead>
                <tr>
                  <th>Booking</th>
                  <th>Destination</th>
                  <th>Travel date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {bookingsResult.data.map((booking) => (
                  <tr key={booking.id}>
                    <td>{booking.booking_reference}</td>
                    <td>{booking.destination}</td>
                    <td>{booking.travel_date ? new Date(booking.travel_date).toLocaleDateString("en-IN") : "—"}</td>
                    <td><span className={styles.status}>{booking.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className={styles.emptyState}>Your bookings will appear here when available.</p>
        )}
      </section>
    </main>
  );
}
