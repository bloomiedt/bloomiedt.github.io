import styles from './Flower.module.css'

const PETALS = [
  [12, 6],
  [17.2, 9],
  [17.2, 15],
  [12, 18],
  [6.8, 15],
  [6.8, 9],
]

interface FlowerProps {
  size?: number
  petal?: string
  center?: string
}

function Flower({
  size = 16,
  petal = 'var(--color-pink)',
  center = 'var(--color-green)',
}: FlowerProps) {
  return (
    <svg
      className={styles.flower}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <g fill={petal}>
        {PETALS.map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="4.6" />
        ))}
      </g>
      <circle cx="12" cy="12" r="3.4" fill={center} />
    </svg>
  )
}

export default Flower
