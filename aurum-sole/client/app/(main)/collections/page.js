"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './Collections.module.css';

export default function CollectionsPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [prodRes, catRes] = await Promise.all([
          fetch('http://localhost:5000/api/products'),
          fetch('http://localhost:5000/api/categories')
        ]);
        
        const prodData = await prodRes.json();
        const catData = await catRes.json();
        
        setProducts(prodData);
        setCategories(catData);
      } catch (err) {
        console.error('Error fetching data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const filteredProducts = activeCategory === 'all' 
    ? products 
    : products.filter(p => p.category?.slug === activeCategory);

  return (
    <div className={styles.collectionsPage}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>The Collections</h1>
          <p className={styles.heroSubtitle}>EXQUISITE CRAFTSMANSHIP FOR THE MODERN VOYAGER</p>
        </div>
      </section>

      <div className="container">
        <div className={styles.mainContent}>
          {/* Sidebar / Filters */}
          <aside className={styles.sidebar}>
            <div className={styles.filterGroup}>
              <h3 className={styles.filterTitle}>Categories</h3>
              <ul className={styles.filterList}>
                <li className={styles.filterItem}>
                  <button 
                    className={`${styles.filterBtn} ${activeCategory === 'all' ? styles.activeFilter : ''}`}
                    onClick={() => setActiveCategory('all')}
                  >
                    All Styles
                  </button>
                </li>
                {categories.map(cat => (
                  <li key={cat._id} className={styles.filterItem}>
                    <button 
                      className={`${styles.filterBtn} ${activeCategory === cat.slug ? styles.activeFilter : ''}`}
                      onClick={() => setActiveCategory(cat.slug)}
                    >
                      {cat.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className={styles.filterGroup}>
              <h3 className={styles.filterTitle}>Price Range</h3>
              <ul className={styles.filterList}>
                <li className={styles.filterItem}><button className={styles.filterBtn}>Under $400</button></li>
                <li className={styles.filterItem}><button className={styles.filterBtn}>$400 - $600</button></li>
                <li className={styles.filterItem}><button className={styles.filterBtn}>Over $600</button></li>
              </ul>
            </div>
          </aside>

          {/* Product Grid */}
          <main className={styles.productGrid}>
            {loading ? (
              <p>Loading the finest selection...</p>
            ) : filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <Link href={`/products/${product.slug}`} key={product._id} className={styles.productCard}>
                  <div className={styles.imageWrapper}>
                    <Image 
                      src={product.images[0] || '/images/product_placeholder.png'} 
                      alt={product.name}
                      fill
                      className={styles.image}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className={styles.overlay}>
                      <span className={styles.viewText}>DISCOVER</span>
                    </div>
                  </div>
                  <div className={styles.productInfo}>
                    <h3 className={styles.productName}>{product.name}</h3>
                    <span className={styles.productPrice}>${product.price}</span>
                  </div>
                </Link>
              ))
            ) : (
              <p>No products found in this category.</p>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
