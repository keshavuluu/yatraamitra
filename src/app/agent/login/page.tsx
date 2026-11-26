import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AgentLoginForm } from "./AgentLoginForm";
import styles from "./page.module.css";

export default function AgentLoginPage() {
  return (
    <>
      <Header />
      <main className={styles.page}>
        <div className={styles.loginLayout}>
          <div className={styles.intro}>
            <p className={styles.eyebrow}>YatraaMitra partner network</p>
            <h1>Your next journey<br /><span>starts here.</span></h1>
            <p>One place to keep your travel business moving. Sign in to manage your bookings and partner activities.</p>
            <div className={styles.introLine} aria-hidden="true"><span /><i>✈</i><span /></div>
          </div>
          <AgentLoginForm />
        </div>
      </main>
      <Footer />
    </>
  );
}
