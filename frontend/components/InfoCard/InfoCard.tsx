import { FC } from 'react'

import { stripHtml } from '@/util/formatters'

import InfoIcons from '@/components/InfoIcons/InfoIcons'
import { Props as InfoIconsProps } from '@/components/InfoIcons/InfoIcons'
import Link from '@/components/Link/Link'

import styles from './InfoCard.module.scss'

interface Props {
  url: string
  title?: string
  subtitle?: string
  pill?: string | null
  content?: string
  icons: InfoIconsProps
  list?: { title: string; items?: (string | undefined)[] }
}

const InfoCard: FC<Props> = ({
  url,
  title,
  subtitle,
  pill,
  content,
  icons,
  list,
}) => (
  <Link href={url} className={styles.card}>
    <div className={styles.header}>
      <div>
        <div className={styles.title}>{title}</div>
        {subtitle && <div className={styles.subtitle}>{subtitle}</div>}
      </div>
      <div className={styles.pill}>{pill}</div>
    </div>

    {list && <div className={styles.listTitle}>{list.title}</div>}
    {list?.items?.map((t, i) => (
      <div className={styles.listItem} key={i}>
        {t}
      </div>
    ))}

    <p className={styles.content}>{stripHtml(content)}</p>

    <InfoIcons {...icons} />
  </Link>
)

export default InfoCard
