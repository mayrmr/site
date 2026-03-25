import { FC } from 'react'

import { stripHtml } from '@/util/formatters'
import { postUrl } from '@/util/url'

import Link from '@/components/Link/Link'
import ResponsiveImage from '@/components/ResponsiveImage/ResponsiveImage'

import TagICon from '@/icons/Tag'

import styles from './PostSimpleCard.module.scss'

interface Props {
  id?: string | null
  title?: string
  content?: string
  category?: string
  image?: string
  type: 'card' | 'preview'
}

const PostSimpleCard: FC<Props> = ({
  id,
  title,
  content,
  category,
  image,
  type,
}) => (
  <Link href={postUrl(title, id)} data-type={type} className={styles.card}>
    <div className={styles.left}>
      <h1 data-type={type} className={styles.title}>
        {title}
      </h1>
      <p data-type={type} className={styles.content}>
        {stripHtml(content)}
      </p>
      <div className={styles.category}>
        <TagICon width={15} className={styles.categoryIcon} />
        {category}
      </div>
    </div>
    <ResponsiveImage
      className={styles.image}
      width={750}
      height={375}
      src={image}
    />
  </Link>
)

export default PostSimpleCard
