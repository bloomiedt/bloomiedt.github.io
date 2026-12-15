import type { SocialId } from '../data/linktree.ts'
import Icon from './Icon.tsx'
import styles from './LinkButton.module.css'

interface LinkButtonProps {
  id: SocialId
  label: string
  url: string
}

function LinkButton({ id, label, url }: LinkButtonProps) {
  return (
    <a className={styles.button} href={url} target="_blank" rel="noopener noreferrer">
      <span className={`${styles.badge} ${styles[id]}`}>
        <Icon name={id} size={20} />
      </span>
      <span className={styles.label}>{label}</span>
      <Icon name="arrowDiagonal" size={18} className={styles.arrow} />
    </a>
  )
}

export default LinkButton
