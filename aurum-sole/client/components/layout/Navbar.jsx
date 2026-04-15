"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import styles from './Navbar.module.css';
import SearchOverlay from '@/components/ui/SearchOverlay';
import { useCartStore } from '@/store/cartStore';

export default function Navbar() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [mounted, setMounted] = useState(false);
  
  // Zustand Store
  const getTotalItems = useCartStore((state) => state.getTotalItems);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
    // Check if token exists on mount and set login state
    const token = localStorage.getItem('token');
    setIsLoggedIn(!!token);
  }, []);

  const handleAuthClick = (e) => {
    if (isLoggedIn) {
      e.preventDefault();
      localStorage.removeItem('token');
      setIsLoggedIn(false);
      router.push('/');
    }
  };

  return (
    <>
      <header className={styles.header}>
        <div className={`container ${styles.navContainer}`}>
          {/* Mobile Menu Icon */}
          <button className={styles.mobileMenuBtn} aria-label="Menu">
            <span className={styles.hamburger}></span>
          </button>

          {/* Logo (Left) */}
          <Link href="/" className={styles.logo}>
            AURUM SOLE
          </Link>

          {/* Desktop Navigation Links (Center) */}
          <nav className={styles.navLinks}>
            <Link href="/collections" className={styles.navLink}>COLLECTIONS</Link>
            <Link href="/our-story" className={styles.navLink}>OUR STORY</Link>
          </nav>

          {/* Icons (Right) */}
          <div className={styles.navActions}>
            <button 
              className={styles.actionBtn} 
              aria-label="Search"
              onClick={() => setIsSearchOpen(true)}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
              </svg>
            </button>
            <Link href={isLoggedIn ? "#" : "/login"} className={styles.actionBtn} aria-label={isLoggedIn ? "Logout" : "Account"} onClick={handleAuthClick} title={isLoggedIn ? "Logout" : "Account"}>
               <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                {isLoggedIn ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                )}
              </svg>
            </Link>
            <Link href="/cart" className={styles.actionBtn} aria-label="Cart">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
              </svg>
              {mounted && getTotalItems() > 0 && (
                <span className={styles.cartCount}>{getTotalItems()}</span>
              )}
            </Link>
          </div>
        </div>
      </header>

      <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}
