"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCartStore } from '@/store/cartStore';
import styles from './Cart.module.css';

export default function CartPage() {
  const [mounted, setMounted] = useState(false);
  const items = useCartStore((state) => state.items);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const getSubtotal = useCartStore((state) => state.getSubtotal);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null; // Prevent hydration mismatch

  return (
    <div className={`container ${styles.cartContainer}`}>
      <h1 className={styles.title}>YOUR BAG</h1>

      {items.length === 0 ? (
        <div className={styles.emptyState}>
          <p>Your bag is currently empty.</p>
          <Link href="/collections" className={styles.exploreBtn}> EXPLORE COLLECTIONS </Link>
        </div>
      ) : (
        <div className={styles.cartGrid}>
          {/* Cart Items List */}
          <div className={styles.itemsList}>
            {items.map((item) => (
              <div key={`${item.id}-${item.size}`} className={styles.cartItem}>
                <div className={styles.itemImageWrapper}>
                  <Image src={item.image} alt={item.name} fill className={styles.itemImage} />
                </div>
                
                <div className={styles.itemDetails}>
                  <div className={styles.itemHeader}>
                    <div>
                      <span className={styles.itemCategory}>{item.category}</span>
                      <h3 className={styles.itemName}>{item.name}</h3>
                      <p className={styles.itemSize}>Size: {item.size}</p>
                    </div>
                    <span className={styles.itemPrice}>{item.price}</span>
                  </div>

                  <div className={styles.itemActions}>
                    <div className={styles.quantityControl}>
                      <button 
                        onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                        className={styles.qtyBtn}
                      >-</button>
                      <span className={styles.qtySpan}>{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                        className={styles.qtyBtn}
                      >+</button>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id, item.size)}
                      className={styles.removeBtn}
                    >
                      REMOVE
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Cart Summary Panel */}
          <div className={styles.summaryPanel}>
            <h2 className={styles.summaryTitle}>ORDER SUMMARY</h2>
            
            <div className={styles.summaryRow}>
              <span>Subtotal</span>
              <span>${getSubtotal().toFixed(2)}</span>
            </div>
            <div className={styles.summaryRow}>
              <span>Estimated Shipping</span>
              <span>Complimentary</span>
            </div>
            
            <div className={styles.totalRow}>
              <span>Total</span>
              <span>${getSubtotal().toFixed(2)}</span>
            </div>

            <Link href="/checkout" className={styles.checkoutBtn}>
              PROCEED TO SECURE CHECKOUT
            </Link>

            <p className={styles.secureText}>
               <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
              </svg>
              Encrypted Checkout
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
