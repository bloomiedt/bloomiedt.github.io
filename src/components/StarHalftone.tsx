import { useId } from 'react'

const STAR =
  'M12 2.8l2.8 5.8 6.4.9-4.6 4.5 1.1 6.3L12 17.3l-5.7 3 1.1-6.3-4.6-4.5 6.4-.9z'

interface StarHalftoneProps {
  className?: string
}

function StarHalftone({ className }: StarHalftoneProps) {
  // Unique ids, so that two stars on a page do not share definitions
  const id = useId()
  const dots = `${id}-dots`
  const soft = `${id}-soft`
  const mask = `${id}-mask`

  const star = (color: string) => (
    <path
      d={STAR}
      fill={color}
      stroke={color}
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
  )

  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <pattern id={dots} width="5" height="5" patternUnits="userSpaceOnUse">
          <circle cx="2.5" cy="2.5" r="1.4" fill="var(--color-pink)" />
        </pattern>
        <filter id={soft} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <mask id={mask}>
          <g transform="scale(4.1667)" filter={`url(#${soft})`}>
            {star('white')}
          </g>
        </mask>
      </defs>
      <g transform="scale(4.1667)" filter={`url(#${soft})`} opacity="0.3">
        {star('var(--color-pink)')}
      </g>
      <rect width="100" height="100" fill={`url(#${dots})`} mask={`url(#${mask})`} />
    </svg>
  )
}

export default StarHalftone
