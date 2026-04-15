"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import styles from './Login.module.css';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (res.ok) {
        // Store token in localStorage
        localStorage.setItem('token', data.token);
        setLoading(false);
        router.push('/'); // Redirect to home
      } else {
        setLoading(false);
        setError(data.message || 'Login failed');
      }
    } catch (err) {
      setLoading(false);
      setError('An error occurred. Please try again.');
    }
  };

  return (
    <div className={styles.authBox}>
      <div className={styles.header}>
        <h1 className={styles.title}>Welcome Back</h1>
        <p className={styles.subtitle}>Sign in to access your exclusive benefits, orders, and more.</p>
      </div>

      <form className={styles.form} onSubmit={handleSubmit}>
        {error && <div className={styles.error}>{error}</div>}

        <div className={styles.inputGroup}>
          <label htmlFor="email" className={styles.label}>Email Address</label>
          <input 
            type="email" 
            id="email" 
            className={styles.input} 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className={styles.inputGroup}>
          <div className={styles.labelRow}>
             <label htmlFor="password" className={styles.label}>Password</label>
             <Link href="/forgot-password" className={styles.forgotLink}>Forgot?</Link>
          </div>
          <input 
            type="password" 
            id="password" 
            className={styles.input}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required 
          />
        </div>

        <button type="submit" className={styles.submitBtn} disabled={loading}>
          {loading ? 'SIGNING IN...' : 'SIGN IN'}
        </button>
      </form>

      <div className={styles.footer}>
        <span className={styles.footerText}>Don't have an account? </span>
        <Link href="/register" className={styles.footerLink}>Register Here</Link>
      </div>
    </div>
  );
}
