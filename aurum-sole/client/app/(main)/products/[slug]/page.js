"use client";

import { useState, useEffect, use } from 'react';
import Image from 'next/image';
import styles from '../ProductDetail.module.css';

export default function ProductDetailPage({ params }) {
  // Use 'use' to unwrap the params promise in Next.js 15
  const { slug } = use(params);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState('');
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/products/${slug}`);
        if (!res.ok) throw new Error('Product not found');
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [slug]);

  if (loading) return <div className="container section-padding">Loading masterpiece details...</div>;
  if (!product) return <div className="container section-padding">Product not found.</div>;

  return (
    <div className={styles.productPage}>
      <div className={`container ${styles.container}`}>
        {/* Left: Gallery */}
        <section className={styles.gallery}>
          <div className={styles.mainImage}>
            <Image 
              src={product.images[activeImage] || '/images/product_placeholder.png'} 
              alt={product.name}
              fill
              priority
              className={styles.image}
              sizes="(max-width: 1024px) 100vw, 60vw"
            />
          </div>
          <div className={styles.thumbnails}>
            {product.images.map((img, idx) => (
              <div 
                key={idx} 
                className={`${styles.thumb} ${activeImage === idx ? styles.activeThumb : ''}`}
                onClick={() => setActiveImage(idx)}
              >
                <Image src={img} alt={`Thumbnail ${idx}`} fill className={styles.image} />
              </div>
            ))}
          </div>
        </section>

        {/* Right: Info */}
        <section className={styles.info}>
          <div className={styles.header}>
            <span className={styles.category}>{product.category?.name}</span>
            <h1 className={styles.title}>{product.name}</h1>
            <p className={styles.price}>${product.price}</p>
          </div>

          <p className={styles.description}>{product.description}</p>

          <div className={styles.variants}>
            <div className={styles.variantGroup}>
              <h4 className={styles.variantLabel}>Select Size (UK/IN)</h4>
              <div className={styles.sizeGrid}>
                {product.variants.sizes.map(size => (
                  <button 
                    key={size}
                    className={`${styles.sizeBtn} ${selectedSize === size ? styles.activeSize : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.purchase}>
            <button className={styles.addToCart} disabled={!selectedSize}>
              {selectedSize ? 'ADD TO CART' : 'SELECT SIZE'}
            </button>
            <button className={styles.wishlistBtn}>
              <span>ADD TO WISHLIST</span>
            </button>
          </div>

          <div className={styles.accordion}>
            <div className={styles.accordionItem}>
              <div className={styles.accordionHeader}>
                <span>Materials & Care</span>
                <span>+</span>
              </div>
            </div>
            <div className={styles.accordionItem}>
              <div className={styles.accordionHeader}>
                <span>Shipping & Returns</span>
                <span>+</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
