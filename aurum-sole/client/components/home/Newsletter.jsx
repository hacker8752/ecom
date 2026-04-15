"use client";

import styles from './Newsletter.module.css';

export default function Newsletter() {
  return (
    <section className={`section-padding ${styles.newsletterSection}`}>
      <div className={`container ${styles.container}`}>
        <div className={styles.content}>
          <h2 className={styles.title}>JOIN THE INNER CIRCLE</h2>
          <p className={styles.description}>
            Subscribe to receive exclusive access to limited drops, 
            private events, and bespoke styling advice.
          </p>
          
          <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
            <div className={styles.inputGroup}>
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className={styles.input}
                required
              />
              <button type="submit" className={styles.submitBtn}>
                SUBSCRIBE
              </button>
            </div>
            <p className={styles.disclaimer}>
              By subscribing, you agree to our Terms of Service and Privacy Policy.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
