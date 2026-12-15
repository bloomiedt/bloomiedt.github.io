import { assetUrl } from '../utils/assetUrl.ts'
import styles from './Banner.module.css'

interface BannerProps {
  src: string
  alt: string
  credit: string
}

function Banner({ src, alt, credit }: BannerProps) {
  return (
    <div className={styles.banner}>
      <img className={styles.photo} src={assetUrl(src)} alt={`${alt} (${credit})`} />
      <div className={styles.fade} aria-hidden="true" />
      <span className={styles.credit} aria-hidden="true">
        {credit}
      </span>
    </div>
  )
}

export default Banner
