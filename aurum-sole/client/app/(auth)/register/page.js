"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import styles from './Register.module.css'; // Will be the same CSS conceptually

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.id]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Form Validation Mock
    if (formData.password.length < 8) {
      setLoading(false);
      setError('Password must be at least 8 characters long.');
      return;
    }

    try {
      const res = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await res.json();

      if (res.ok) {
        // Store token in localStorage
        localStorage.setItem('token', data.token);
        setLoading(false);
        router.push('/'); // Redirect to home
      } else {
        setLoading(false);
        setError(data.message || 'Registration failed');
      }
    } catch (err) {
      setLoading(false);
      setError('An error occurred. Please try again.');
    }
  };

  return (
    <div className={styles.authBox}>
      <div className={styles.header}>
        <h1 className={styles.title}>The Membership</h1>
        <p className={styles.subtitle}>Unlock early access to limited artisanal drops and private styling sessions.</p>
      </div>

      <form className={styles.form} onSubmit={handleSubmit}>
        {error && <div className={styles.error}>{error}</div>}

        <div className={styles.row}>
          <div className={styles.inputGroup}>
            <label htmlFor="firstName" className={styles.label}>First Name</label>
            <input 
              type="text" 
              id="firstName" 
              className={styles.input} 
              value={formData.firstName}
              onChange={handleChange}
              required
            />
          </div>
          <div className={styles.inputGroup}>
            <label htmlFor="lastName" className={styles.label}>Last Name</label>
            <input 
              type="text" 
              id="lastName" 
              className={styles.input} 
              value={formData.lastName}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className={styles.inputGroup}>
          <label htmlFor="email" className={styles.label}>Email Address</label>
          <input 
            type="email" 
            id="email" 
            className={styles.input} 
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.inputGroup}>
          <label htmlFor="password" className={styles.label}>Password</label>
          <input 
            type="password" 
            id="password" 
            className={styles.input}
            value={formData.password}
            onChange={handleChange}
            required 
            placeholder="Min. 8 characters"
          />
        </div>

        <button type="submit" className={styles.submitBtn} disabled={loading}>
          {loading ? 'CREATING ACCOUNT...' : 'CREATE ACCOUNT'}
        </button>
      </form>

      <div className={styles.footer}>
        <span className={styles.footerText}>Already have an account? </span>
        <Link href="/login" className={styles.footerLink}>Sign In Here</Link>
      </div>
    </div>
  );
}
