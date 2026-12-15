import { labels } from '../data/linktree.ts'
import Flower from './Flower.tsx'
import styles from './Footer.module.css'

interface FooterProps {
  name: string
  developer: { name: string; url: string }
}

function Footer({ name, developer }: FooterProps) {
  return (
    <footer className={styles.footer}>
      <p className={styles.line}>
        <Flower />
        <span>{name}</span>
        <Flower />
      </p>
      <p className={styles.signature}>
        {labels.developedWith}
        <a
          className={styles.heart}
          href={developer.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${labels.developerLink} ${developer.name}`}
        >
          ♡
        </a>
      </p>
    </footer>
  )
}

export default Footer
