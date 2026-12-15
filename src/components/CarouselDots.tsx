import { labels } from '../data/linktree.ts'
import styles from './CarouselDots.module.css'

interface CarouselDotsProps {
  ids: string[]
  activeIndex: number
  onSelect: (index: number) => void
}

function CarouselDots({ ids, activeIndex, onSelect }: CarouselDotsProps) {
  return (
    <div className={styles.dots}>
      {ids.map((id, index) => (
        <button
          key={id}
          type="button"
          className={styles.dot}
          aria-label={`${labels.goToCover} ${index + 1}`}
          aria-current={index === activeIndex ? 'true' : undefined}
          onClick={() => onSelect(index)}
        />
      ))}
    </div>
  )
}

export default CarouselDots
