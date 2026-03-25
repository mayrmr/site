import { FC } from 'react'

import Link from '@/components/Link/Link'

import styles from './FeaturedCard.module.scss'

interface Props {
  feature?: string | null
  title?: string
  text?: string
  button?: ApiLink
}

const FeaturedCard: FC<Props> = ({ feature, title, text, button }) => (
  <div data-feature={!!feature} className={styles.card}>
    {feature && <span className={styles.cardFeature}>{feature}</span>}
    <h3 className={styles.cardTitle} data-feature={!!feature}>
      {title}
    </h3>
    <p className={styles.cardText} data-feature={!!feature}>
      {text}
    </p>
    <Link
      className={styles.cardButton}
      data-feature={!!feature}
      href={button?.url}
    >
      {button?.label}
    </Link>
  </div>
)

export default FeaturedCard
