import { FC } from 'react'

import HTMLContent from '@/components/HTMLContent/HTMLContent'

import styles from './Heading.module.scss'

interface Props {
  title?: string | null
  subtitle?: string | null
  text?: string | null
  centered?: boolean
  dark?: boolean
  orangeSubtitle?: boolean
}

const Heading: FC<Props> = ({
  title,
  subtitle,
  text,
  centered,
  dark,
  orangeSubtitle,
}) => (
  <div className={styles.wrapper} data-centered={!!centered}>
    {title && (
      <strong className={styles.title} data-dark={!!dark}>
        {title}
      </strong>
    )}

    {subtitle && (
      <h1
        className={styles.subtitle}
        data-dark={!!dark}
        data-orange={!!orangeSubtitle}
      >
        {subtitle}
      </h1>
    )}

    {text && (
      <div className={styles.text} data-dark={!!dark}>
        <HTMLContent content={text} className={styles.text} />
      </div>
    )}
  </div>
)

export default Heading
