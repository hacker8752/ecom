import Link from 'next/link';

export default function AuthLayout({ children }) {
  return (
    <div className="auth-layout">
      {/* Absolute Logo */}
      <Link href="/" className="auth-logo">
        AURUM SOLE
      </Link>
      
      <div className="auth-container">
        {children}
      </div>

      <style>{`
        .auth-layout {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: var(--color-charcoal);
          position: relative;
          color: var(--color-cream);
          padding: var(--space-lg);
        }

        .auth-logo {
          position: absolute;
          top: var(--space-xl);
          left: 50%;
          transform: translateX(-50%);
          font-family: var(--font-display);
          font-size: 20px;
          font-weight: 700;
          letter-spacing: 0.15em;
          color: var(--color-gold);
          text-transform: uppercase;
        }

        .auth-container {
          width: 100%;
          max-width: 450px;
          animation: fadeUp var(--transition-base);
        }
      `}</style>
    </div>
  );
}
