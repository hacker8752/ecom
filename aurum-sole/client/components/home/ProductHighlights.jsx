import Image from 'next/image';
import Link from 'next/link';
import styles from './ProductHighlights.module.css';

export default function ProductHighlights() {
  const highlights = [
    {
      id: 'oxford-classic',
      name: 'The Oxford Classic',
      price: '$450',
      image: '/images/product_1.png',
      link: '/products/oxford-classic'
    },
    {
      id: 'chelsea-noir',
      name: 'Chelsea Noir Boot',
      price: '$520',
      image: '/images/product_2.png',
      link: '/products/chelsea-noir'
    },
    {
      id: 'monk-strap',
      name: 'Signature Monk Strap',
      price: '$480',
      image: '/images/formal_collection.png',
      link: '/products/monk-strap'
    }
  ];

  return (
    <section className={`section-padding ${styles.highlightsSection}`}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>NEW ARRIVALS</h2>
          <Link href="/collections" className={styles.viewAll}>
            VIEW ALL <span className={styles.arrow}>&rarr;</span>
          </Link>
        </div>

        <div className={styles.carouselContainer}>
          <div className={styles.track}>
            {highlights.map((item) => (
              <div key={item.id} className={styles.item}>
                <Link href={item.link} className={styles.imageCard}>
                  <Image 
                    src={item.image}
                    alt={item.name}
                    fill
                    className={styles.image}
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  {/* Subtle hover overlay for 'Quick View' effect */}
                  <div className={styles.overlay}>
                     <span className={styles.quickViewText}>VIEW DETALS</span>
                  </div>
                </Link>
                <div className={styles.details}>
                  <Link href={item.link} className={styles.productName}>
                    {item.name}
                  </Link>
                  <span className={styles.productPrice}>{item.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
