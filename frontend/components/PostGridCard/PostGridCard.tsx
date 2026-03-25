import { FC } from 'react'

import type { graphql } from '@/graphql/client'
import { postUrl } from '@/util/url'

import Link from '@/components/Link/Link'
import ResponsiveImage from '@/components/ResponsiveImage/ResponsiveImage'

import SpotifyIcon from '@/icons/Spotify'
import YouTubeIcon from '@/icons/YouTube'

import styles from './PostGridCard.module.scss'

export type PostType = ReturnType<typeof graphql.scalar<'ENUM_POST_TYPE'>>

interface Props {
  id?: string | null
  title?: string
  columns?: number
  image?: string
  type?: PostType
}

const PostGridCard: FC<Props> = ({ title, id, columns, image, type }) => (
  <Link href={postUrl(title, id)} className={styles.item} data-span={columns}>
    <ResponsiveImage
      src={image}
      width={640}
      height={320}
      className={styles.image}
    />
    <div className={styles.title}>
      <strong>{type}</strong>: {title}
    </div>
    {type === 'Video' && <YouTubeIcon className={styles.icon} height={40} />}
    {type === 'Podcast' && <SpotifyIcon className={styles.icon} height={40} />}
  </Link>
)

export default PostGridCard
