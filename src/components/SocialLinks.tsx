import type { SocialLink } from '../data/linktree.ts'
import LinkButton from './LinkButton.tsx'
import styles from './SocialLinks.module.css'

interface SocialLinksProps {
  links: SocialLink[]
  label: string
}

function SocialLinks({ links, label }: SocialLinksProps) {
  return (
    <nav className={styles.nav} aria-label={label}>
      {links.map((link) => (
        <LinkButton key={link.id} {...link} />
      ))}
    </nav>
  )
}

export default SocialLinks
