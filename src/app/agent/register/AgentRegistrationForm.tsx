"use client";

import { FormEvent, useState } from "react";
import styles from "./page.module.css";

const proofTypes = "image/*,.pdf,.doc,.docx,.odt";

export function AgentRegistrationForm() {
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function submitApplication(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("");
    setIsSubmitting(true);
    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/agent/register", {
        method: "POST",
        body: formData
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Could not submit the application.");

      form.reset();
      setStatus(`Application submitted successfully. Reference: ${result.reference}`);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Could not submit the application.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={submitApplication}>
      <section className={styles.formSection} aria-labelledby="agency-heading">
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNumber}>01</span>
          <div>
            <p className={styles.sectionKicker}>Tell us about your business</p>
            <h2 id="agency-heading">Business / agency details</h2>
            <p className={styles.sectionDescription}>Introduce your agency and tell us what your business does.</p>
          </div>
        </div>
        <div className={styles.fieldsGrid}>
          <label className={`${styles.field} ${styles.fullWidth}`}>
            <span>Agency name <b>*</b></span>
            <input name="agencyName" autoComplete="organization" required maxLength={160} placeholder="Registered or trading name" />
          </label>
          <label className={`${styles.field} ${styles.fullWidth}`}>
            <span>Agency address <b>*</b></span>
            <textarea name="agencyAddress" autoComplete="street-address" required maxLength={500} rows={3} placeholder="Street address, area and postal code" />
          </label>
          <label className={`${styles.field} ${styles.fullWidth}`}>
            <span>Tell us about your business or agency <b>*</b></span>
            <textarea name="businessDescription" required maxLength={1500} rows={5} placeholder="Share your agency’s background, the travelers you serve, and anything else you’d like us to know." />
          </label>
        </div>
      </section>

      <section className={styles.formSection} aria-labelledby="personal-heading">
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNumber}>02</span>
          <div>
            <p className={styles.sectionKicker}>About you</p>
            <h2 id="personal-heading">Personal details</h2>
            <p className={styles.sectionDescription}>Your primary contact information for the partnership.</p>
          </div>
        </div>
        <div className={styles.fieldsGrid}>
          <label className={styles.field}>
            <span>Full name as per Aadhaar <b>*</b></span>
            <input name="fullName" autoComplete="name" required maxLength={120} placeholder="Enter your full name" />
          </label>
          <label className={styles.field}>
            <span>Phone number <b>*</b></span>
            <input name="phone" type="tel" autoComplete="tel" required maxLength={20} placeholder="+91 00000 00000" />
          </label>
          <label className={styles.field}>
            <span>Email address <b>*</b></span>
            <input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@agency.com" />
          </label>
          <label className={styles.field}>
            <span>City <b>*</b></span>
            <input name="city" autoComplete="address-level2" required maxLength={100} placeholder="Your city" />
          </label>
          <label className={styles.field}>
            <span>State / province <b>*</b></span>
            <input name="state" autoComplete="address-level1" required maxLength={100} placeholder="Your state" />
          </label>
          <label className={styles.field}>
            <span>Country <b>*</b></span>
            <input name="country" autoComplete="country-name" required maxLength={100} defaultValue="India" />
          </label>
        </div>
      </section>

      <section className={styles.formSection} aria-labelledby="documents-heading">
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNumber}>03</span>
          <div>
            <p className={styles.sectionKicker}>Verification information</p>
            <h2 id="documents-heading">Registration details & proof</h2>
            <p className={styles.sectionDescription}>Enter your registration details and select matching proof files if available.</p>
          </div>
        </div>
        <div className={styles.fieldsGrid}>
          <label className={styles.field}>
            <span>PAN number <b>*</b></span>
            <input name="panNumber" required maxLength={10} autoCapitalize="characters" placeholder="ABCDE1234F" />
          </label>
          <label className={styles.field}>
            <span>Aadhaar card number <b>*</b></span>
            <input name="aadhaarNumber" required inputMode="numeric" maxLength={12} placeholder="12-digit Aadhaar number" />
          </label>
          <label className={styles.field}>
            <span>GST number</span>
            <input name="gstNumber" maxLength={15} autoCapitalize="characters" placeholder="GSTIN (if registered)" />
          </label>
          <label className={styles.field}>
            <span>CAN / agency registration number</span>
            <input name="registrationNumber" maxLength={80} placeholder="Registration or CAN number" />
          </label>
          <label className={styles.field}>
            <span>Account holder name <b>*</b></span>
            <input name="accountHolder" autoComplete="name" required maxLength={120} placeholder="Name on bank account" />
          </label>
          <label className={styles.field}>
            <span>Bank name <b>*</b></span>
            <input name="bankName" required maxLength={120} placeholder="Name of bank" />
          </label>
          <label className={styles.uploadField}>
            <span>PAN proof</span>
            <input name="panProof" type="file" accept={proofTypes} />
            <small>Choose an image or document.</small>
          </label>
          <label className={styles.uploadField}>
            <span>Aadhaar proof</span>
            <input name="aadhaarProof" type="file" accept={proofTypes} />
            <small>Choose an image or document.</small>
          </label>
          <label className={styles.uploadField}>
            <span>GST proof</span>
            <input name="gstProof" type="file" accept={proofTypes} />
            <small>Choose an image or document.</small>
          </label>
          <label className={styles.uploadField}>
            <span>CAN / registration proof</span>
            <input name="registrationProof" type="file" accept={proofTypes} />
            <small>Choose an image or document.</small>
          </label>
        </div>
        {status && <p className={styles.status} role="status">{status}</p>}
        <div className={styles.submitRow}>
          <p>Fields marked <b>*</b> are required.</p>
          <button type="submit" className={styles.submitButton} disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Submit application"} <span aria-hidden="true">→</span>
          </button>
        </div>
      </section>
    </form>
  );
}
