import type { Cover } from '../data/linktree.ts'
import { labels } from '../data/linktree.ts'
import { assetUrl } from '../utils/assetUrl.ts'
import styles from './CoverCard.module.css'
import Icon from './Icon.tsx'

interface CoverCardProps {
  cover: Cover
  isNew: boolean
}

function CoverCard({ cover, isNew }: CoverCardProps) {
  const { video, photo } = cover.credit ?? {}

  return (
    <a className={styles.card} href={cover.url} target="_blank" rel="noopener noreferrer">
      <span className={styles.media}>
        {/* A missing thumbnail leaves only the placeholder color */}
        <img
          className={styles.thumbnail}
          src={assetUrl(cover.thumbnail)}
          alt=""
          loading="lazy"
          onError={(event) => {
            event.currentTarget.style.visibility = 'hidden'
          }}
        />
        <span className={styles.play} aria-hidden="true">
          <Icon name="play" size={16} />
        </span>
        {isNew && <span className={styles.badge}>{labels.newBadge}</span>}
      </span>
      <span className={styles.song}>{cover.song}</span>
      <span className={styles.description}>{cover.description}</span>
      {(video || photo) && (
        <span className={styles.credit}>
          {video && (
            <span className={styles.creditItem}>
              <Icon name="camera" size={12} />
              <span className="visually-hidden">{labels.recording}</span>
              {video}
            </span>
          )}
          {video && photo && <span aria-hidden="true">|</span>}
          {photo && (
            <span className={styles.creditItem}>
              <Icon name="photo" size={12} />
              <span className="visually-hidden">{labels.photo}</span>
              {photo}
            </span>
          )}
        </span>
      )}
    </a>
  )
}

export default CoverCard
