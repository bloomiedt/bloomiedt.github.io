import type { Cover } from '../data/linktree.ts'
import { labels } from '../data/linktree.ts'
import CoverCarousel from './CoverCarousel.tsx'
import styles from './CoversSection.module.css'
import Flower from './Flower.tsx'
import Icon from './Icon.tsx'

interface CoversSectionProps {
  covers: Cover[]
  allCoversUrl: string
}

function CoversSection({ covers, allCoversUrl }: CoversSectionProps) {
  return (
    <section className={styles.card} aria-label={labels.coversSection}>
      <div className={styles.header}>
        <h2 className={styles.title}>
          <Flower />
          {labels.coversTitle}
        </h2>
        <a
          className={styles.all}
          href={allCoversUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {labels.allCovers}
          <Icon name="arrow" size={14} />
        </a>
      </div>
      <CoverCarousel covers={covers} />
    </section>
  )
}

export default CoversSection
