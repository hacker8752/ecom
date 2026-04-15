import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './SearchOverlay.module.css';

// Mock data for search
const mockProducts = [
  { id: '1', name: 'The Oxford Classic', category: 'Formal', price: '$450', image: '/images/product_1.png' },
  { id: '2', name: 'Chelsea Noir Boot', category: 'Street', price: '$520', image: '/images/product_2.png' },
  { id: '3', name: 'Signature Monk Strap', category: 'Formal', price: '$480', image: '/images/formal_collection.png' },
  { id: '4', name: 'Urban Phantom Sneaker', category: 'Street', price: '$340', image: '/images/street_collection.png' },
  { id: '5', name: 'Avant-Garde Concept', category: 'Limited', price: '$850', image: '/images/limited_collection.png' },
];

export default function SearchOverlay({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setTimeout(() => inputRef.current?.focus(), 100);
      setQuery('');
      setResults([]);
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => { document.body.style.overflow = 'auto'; };
  }, [isOpen]);

  useEffect(() => {
    if (query.trim().length > 1) {
      const filtered = mockProducts.filter(p => 
        p.name.toLowerCase().includes(query.toLowerCase()) || 
        p.category.toLowerCase().includes(query.toLowerCase())
      );
      setResults(filtered);
    } else {
      setResults([]);
    }
  }, [query]);

  if (!isOpen) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.backdrop} onClick={onClose}></div>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.searchWrapper}>
            <svg className={styles.searchIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
            <input 
              ref={inputRef}
              type="text" 
              className={styles.searchInput}
              placeholder="Search by product, category, or collection..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close search">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className={styles.content}>
          {query.trim().length > 1 && results.length === 0 ? (
            <div className={styles.noResults}>
              <p>No results found for "{query}"</p>
            </div>
          ) : query.trim().length > 1 ? (
             <div className={styles.resultsGrid}>
                {results.map(product => (
                  <Link href={`/products/${product.id}`} key={product.id} className={styles.productCard} onClick={onClose}>
                    <div className={styles.imageWrapper}>
                      <Image src={product.image} alt={product.name} fill className={styles.productImage} sizes="100px" />
                    </div>
                    <div className={styles.productInfo}>
                      <span className={styles.category}>{product.category}</span>
                      <h4 className={styles.productName}>{product.name}</h4>
                      <span className={styles.price}>{product.price}</span>
                    </div>
                  </Link>
                ))}
             </div>
          ) : (
            <div className={styles.suggestions}>
              <h3 className={styles.suggestionsTitle}>POPULAR SEARCHES</h3>
              <div className={styles.tags}>
                <button onClick={() => setQuery('Formal')} className={styles.tag}>Formal Wear</button>
                <button onClick={() => setQuery('Limited')} className={styles.tag}>Limited Edition</button>
                <button onClick={() => setQuery('Boot')} className={styles.tag}>Boots</button>
                <button onClick={() => setQuery('Oxford')} className={styles.tag}>Oxfords</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
