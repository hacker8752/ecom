import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerContent}`}>
        <div className={styles.brandCol}>
          <Link href="/" className={styles.logo}>
            AURUM SOLE
          </Link>
          <p className={styles.tagline}>
            Handcrafted luxury footwear for the modern individual. Walk in Gold.
          </p>
          <div className={styles.socials}>
            {/* Instagram placeholder icon */}
            <a href="#" className={styles.socialLink} aria-label="Instagram">
               <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
             {/* Twitter placeholder icon */}
            <a href="#" className={styles.socialLink} aria-label="Twitter">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
              </svg>
            </a>
          </div>
        </div>

        <div className={styles.linksCol}>
          <h4 className={styles.colTitle}>COLLECTION</h4>
          <Link href="/collections/formal" className={styles.link}>Formal</Link>
          <Link href="/collections/street" className={styles.link}>Street</Link>
          <Link href="/collections/limited" className={styles.link}>Limited Edition</Link>
          <Link href="/collections/care" className={styles.link}>Shoe Care</Link>
        </div>

        <div className={styles.linksCol}>
          <h4 className={styles.colTitle}>SERVICES</h4>
          <Link href="/account" className={styles.link}>My Account</Link>
          <Link href="/track-order" className={styles.link}>Track Order</Link>
          <Link href="/returns" className={styles.link}>Returns & Exchanges</Link>
          <Link href="/faq" className={styles.link}>FAQ</Link>
        </div>

        <div className={styles.linksCol}>
          <h4 className={styles.colTitle}>LEGAL</h4>
          <Link href="/privacy" className={styles.link}>Privacy Policy</Link>
          <Link href="/terms" className={styles.link}>Terms of Service</Link>
          <Link href="/shipping" className={styles.link}>Shipping Policy</Link>
        </div>
      </div>

      <div className={styles.footerBottom}>
        <div className={`container ${styles.bottomContent}`}>
          <p>&copy; {currentYear} Aurum Sole. All rights reserved.</p>
          <div className={styles.badges}>
            <span>🔒 Secure Payment</span>
            <span>✨ Handcrafted</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
