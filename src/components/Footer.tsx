import Flower from './Flower.tsx'
import styles from './Footer.module.css'

interface FooterProps {
  name: string
}

function Footer({ name }: FooterProps) {
  return (
    <footer className={styles.footer}>
      <p className={styles.line}>
        <Flower />
        <span>{name}</span>
        <Flower />
      </p>
    </footer>
  )
}

export default Footer
