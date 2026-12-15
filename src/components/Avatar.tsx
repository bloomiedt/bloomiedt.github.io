import { assetUrl } from '../utils/assetUrl.ts'
import styles from './Avatar.module.css'

interface AvatarProps {
  src: string
  alt: string
}

function Avatar({ src, alt }: AvatarProps) {
  return (
    <h1 className={styles.avatar}>
      <img className={styles.logo} src={assetUrl(src)} alt={alt} />
    </h1>
  )
}

export default Avatar
