import Image from 'next/image';
import Link from 'next/link';
import styles from './BrandStory.module.css';

export default function BrandStory() {
  return (
    <section className={`section-padding ${styles.storySection}`}>
      <div className={`container ${styles.container}`}>
        <div className={styles.imageContainer}>
          <div className={styles.imageWrapper}>
            <Image 
              src="/images/brand_story.png"
              alt="Artisan crafting Aurum Sole shoes"
              fill
              className={styles.image}
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          {/* Decorative element */}
          <div className={styles.goldAccent}></div>
        </div>
        
        <div className={styles.contentContainer}>
          <span className={styles.label}>OUR HERITAGE</span>
          <h2 className={styles.title}>
            Bespoke.<br />
            <span style={{ color: 'var(--color-gold)' }}>Uncompromised.</span><br />
            Timeless.
          </h2>
          <p className={styles.description}>
            Every pair of Aurum Sole shoes is a testament to the art of shoemaking. 
            We source only the finest full-grain Italian leathers and employ 
            generations-old techniques to ensure unparalleled comfort, durability, 
            and an aesthetic that commands the room.
          </p>
          <div className={styles.features}>
            <div className={styles.featureItem}>
              <span className={styles.featureNumber}>01</span>
              <span className={styles.featureText}>Hand-stitched precision</span>
            </div>
            <div className={styles.featureItem}>
              <span className={styles.featureNumber}>02</span>
              <span className={styles.featureText}>Ethically sourced leather</span>
            </div>
            <div className={styles.featureItem}>
              <span className={styles.featureNumber}>03</span>
              <span className={styles.featureText}>Lifetime refurbishment</span>
            </div>
          </div>
          <Link href="/our-story" className={styles.ctaButton}>
            READ OUR STORY
          </Link>
        </div>
      </div>
    </section>
  );
}
