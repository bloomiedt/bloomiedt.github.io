import { useEffect, useRef, useState } from 'react'
import type { Cover } from '../data/linktree.ts'
import { labels } from '../data/linktree.ts'
import CarouselDots from './CarouselDots.tsx'
import CoverCard from './CoverCard.tsx'
import styles from './CoverCarousel.module.css'

const VISIBLE_RATIO = 0.6

interface CoverCarouselProps {
  covers: Cover[]
}

function CoverCarousel({ covers }: CoverCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const cards = Array.from(track.children)
    const visible = new Set<number>()
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = cards.indexOf(entry.target)
          if (entry.intersectionRatio >= VISIBLE_RATIO) visible.add(index)
          else visible.delete(index)
        })
        if (visible.size > 0) setActiveIndex(Math.min(...visible))
      },
      { root: track, threshold: VISIBLE_RATIO },
    )

    cards.forEach((card) => observer.observe(card))
    return () => observer.disconnect()
  }, [covers])

  const scrollToCover = (index: number) => {
    const track = trackRef.current
    const cards = track?.children as HTMLCollectionOf<HTMLElement> | undefined
    if (!track || !cards?.[index]) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    track.scrollTo({
      left: cards[index].offsetLeft - cards[0].offsetLeft,
      behavior: reduceMotion ? 'auto' : 'smooth',
    })
  }

  return (
    <>
      <div
        ref={trackRef}
        className={styles.track}
        role="region"
        aria-roledescription={labels.carousel}
        aria-label={labels.coversTitle}
      >
        {covers.map((cover, index) => (
          <CoverCard key={cover.id} cover={cover} isNew={index === 0} />
        ))}
      </div>
      {covers.length > 1 && (
        <CarouselDots
          ids={covers.map((cover) => cover.id)}
          activeIndex={activeIndex}
          onSelect={scrollToCover}
        />
      )}
    </>
  )
}

export default CoverCarousel
