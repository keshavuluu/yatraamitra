import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { sanitizeNextPath } from "@/lib/customer-auth";
import { CustomerAuthForm } from "./CustomerAuthForm";
import styles from "./page.module.css";

type CustomerLoginPageProps = {
  searchParams: Promise<{ next?: string; error?: string }>;
};

export default async function CustomerLoginPage({ searchParams }: CustomerLoginPageProps) {
  const params = await searchParams;

  return (
    <>
      <Header />
      <main className={styles.page}>
        <section className={styles.card}>
          <p className={styles.eyebrow}>Your next journey</p>
          <h1>Customer account</h1>
          <p className={styles.intro}>Sign in or create an account to continue with your holiday booking.</p>
          {params.error === "confirmation" && (
            <p className={styles.notice} role="alert">We couldn’t confirm that sign-up link. Please try signing in or sign up again.</p>
          )}
          {params.error === "not-customer" && (
            <p className={styles.notice} role="alert">This is not a customer account. Use the correct customer email or create an account.</p>
          )}
          <CustomerAuthForm nextPath={sanitizeNextPath(params.next)} />
        </section>
      </main>
      <Footer />
    </>
  );
}
