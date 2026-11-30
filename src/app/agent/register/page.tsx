import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AgentRegistrationForm } from "./AgentRegistrationForm";
import styles from "./page.module.css";

export default function AgentRegisterPage() {
  return (
    <>
      <Header />
      <main className={styles.page}>
        <section className={styles.hero}>
          <div className={styles.heroInner}>
            <p className={styles.eyebrow}>YatraaMitra partner network</p>
            <h1>Let’s grow your travel business <span>together.</span></h1>
            <p className={styles.heroText}>Tell us about your agency, share your contact details, and provide registration information to start your partner application.</p>
            <div className={styles.steps} aria-label="Application sections">
              <span><i>01</i> Business</span>
              <span><i>02</i> Personal</span>
              <span><i>03</i> Registration & proof</span>
            </div>
          </div>
          <div className={styles.heroAccent} aria-hidden="true" />
        </section>

        <div className={styles.formWrap}>
          <div className={styles.privacyNote} role="note">
            <span className={styles.lockIcon} aria-hidden="true">⌑</span>
            <p><strong>Secure application submission</strong><br />Your details and verification documents are submitted for review. Supporting documents must be no larger than 5 MB each.</p>
          </div>
          <AgentRegistrationForm />
        </div>
      </main>
      <Footer />
    </>
  );
}
