import styles from './Testimonials.module.css';

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      quote: "The craftsmanship is evident the moment you open the box. These aren't just shoes; they're wearable art.",
      author: "Julian H.",
      role: "Creative Director"
    },
    {
      id: 2,
      quote: "I've worn luxury brands for over a decade. Aurum Sole surpasses them in comfort and rivals them in style.",
      author: "Marcus T.",
      role: "Investment Banker"
    },
    {
      id: 3,
      quote: "The attention to detail on the Signature Monk Strap is breathtaking. Customer for life.",
      author: "David R.",
      role: "Architect"
    }
  ];

  return (
    <section className={`section-padding ${styles.testimonialsSection}`}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>WORD OF MOUTH</h2>
          <div className={styles.stars}>
            {[1, 2, 3, 4, 5].map((star) => (
              <svg key={star} viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
            ))}
          </div>
          <p className={styles.subtitle}>4.9/5 Average Rating</p>
        </div>

        <div className={styles.grid}>
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className={styles.card}>
              <svg className={styles.quoteIcon} viewBox="0 0 24 24" fill="currentColor">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
              </svg>
              <p className={styles.quote}>"{testimonial.quote}"</p>
              <div className={styles.authorInfo}>
                <span className={styles.author}>{testimonial.author}</span>
                <span className={styles.role}>{testimonial.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
