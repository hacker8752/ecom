import Image from 'next/image';
import Link from 'next/link';
import styles from './FeaturedCollections.module.css';

export default function FeaturedCollections() {
  const collections = [
    {
      id: 'formal',
      title: 'FORMAL',
      image: '/images/formal_collection.png',
      link: '/collections/formal'
    },
    {
      id: 'street',
      title: 'STREET',
      image: '/images/street_collection.png',
      link: '/collections/street'
    },
    {
      id: 'limited',
      title: 'LIMITED EDITION',
      image: '/images/limited_collection.png',
      link: '/collections/limited'
    }
  ];

  return (
    <section className={`section-padding ${styles.collectionsSection}`}>
      <div className="container">
        <h2 className={styles.sectionTitle}>
          <span className={styles.titleLine}></span>
          THE COLLECTION
          <span className={styles.titleLine}></span>
        </h2>
        
        <div className={styles.grid}>
          {collections.map((collection) => (
            <Link key={collection.id} href={collection.link} className={styles.card}>
              <div className={styles.imageWrapper}>
                <Image 
                  src={collection.image}
                  alt={`${collection.title} Collection`}
                  fill
                  className={styles.image}
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className={styles.overlay}></div>
              </div>
              <div className={styles.cardContent}>
                <h3 className={styles.cardTitle}>{collection.title}</h3>
                <span className={styles.exploreLink}>EXPLORE &rarr;</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
