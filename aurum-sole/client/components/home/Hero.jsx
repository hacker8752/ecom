import Image from 'next/image';
import Link from 'next/link';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      {/* Background with slight grain overlay */}
      <div className={styles.background}>
        <div className={styles.grain}></div>
      </div>
      
      <div className={`container ${styles.content}`}>
        <div className={styles.textContainer}>
          <h1 className={styles.headline}>
            <span style={{ whiteSpace: 'nowrap' }}>
              <span className={styles.stagger}>W</span>
              <span className={styles.stagger}>A</span>
              <span className={styles.stagger}>L</span>
              <span className={styles.stagger}>K</span>
              <span className={styles.stagger}>I</span>
              <span className={styles.stagger}>N</span>
              <span className={styles.stagger}>G</span>
            </span>
            <span>&nbsp;</span>
            <span style={{ whiteSpace: 'nowrap' }}>
              <span className={styles.stagger} style={{color: 'var(--color-gold)'}}>G</span>
              <span className={styles.stagger} style={{color: 'var(--color-gold)'}}>O</span>
              <span className={styles.stagger} style={{color: 'var(--color-gold)'}}>L</span>
              <span className={styles.stagger} style={{color: 'var(--color-gold)'}}>D</span>
            </span>
          </h1>
          
          <p className={styles.subline}>
            Handcrafted luxury for the modern individual.
          </p>
          
          <Link href="/collections" className={styles.ctaButton}>
            EXPLORE THE COLLECTION <span className={styles.arrow}>&rarr;</span>
          </Link>
        </div>

        <div className={styles.imageContainer}>
          <Image 
            src="/images/hero_shoe.png"
            alt="Aurum Sole Luxury Oxford Shoe"
            width={800}
            height={600}
            priority
            className={styles.heroImage}
          />
        </div>
        
        <div className={styles.scrollIndicator}>
          <span className={styles.scrollText}>SCROLL</span>
          <div className={styles.scrollLine}></div>
        </div>
      </div>
    </section>
  );
}
