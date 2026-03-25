import Image from 'next/image'
import { FC } from 'react'

import type { ResultOf } from '@/graphql/client'
import type { BannerWithCustomLinksFragment } from '@/graphql/queries/fragments'

import Link from '@/components/Link/Link'
import ResponsiveImage from '@/components/ResponsiveImage/ResponsiveImage'

import styles from './BannerWithCustomLinks.module.scss'
import Pattern from './images/pattern.jpg'

type Props = ResultOf<typeof BannerWithCustomLinksFragment>

const BannerWithCustomLinks: FC<Props> = ({ content, links }) => (
  <div className={styles.wrapper}>
    <ResponsiveImage
      width={1920}
      height={740}
      src={Pattern}
      className={styles.image}
    />
    <div className={styles.content}>
      <h1 className={styles.title}>{content.title}</h1>
      <h2 className={styles.subtitle}>{content.subtitle}</h2>
      {!!links?.length && (
        <div className={styles.links}>
          {links.map((l, i) => (
            <Link href={l?.url} key={i} className={styles.link}>
              <Image
                src={l?.icon.data?.attributes?.url || ''}
                alt=''
                width={40}
                height={40}
                className={styles.linkIcon}
              />
              <div>
                <div className={styles.linkLabel}>{l?.label}</div>
                <strong className={styles.linkTitle}>{l?.title}</strong>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  </div>
)

export default BannerWithCustomLinks
