import styles from './BackgroundDecor.module.css'
import StarHalftone from './StarHalftone.tsx'

/** Decorative layer behind the content. */
function BackgroundDecor() {
  return (
    <div className={styles.layer} aria-hidden="true">
      <StarHalftone className={styles.halftoneTop} />
      <StarHalftone className={styles.halftoneBottom} />
      <svg className={styles.blurStar} viewBox="0 0 24 24">
        <path d="M12 2.8l2.8 5.8 6.4.9-4.6 4.5 1.1 6.3L12 17.3l-5.7 3 1.1-6.3-4.6-4.5 6.4-.9z" />
      </svg>
      <svg className={styles.plus} viewBox="0 0 24 24">
        <path d="M12 3v18M3 12h18" />
      </svg>
    </div>
  )
}

export default BackgroundDecor
