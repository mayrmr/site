import { FC } from 'react'

import type { ResultOf } from '@/graphql/client'
import type { CenteredBannerWithLinksFragment } from '@/graphql/queries/fragments'

import Link from '@/components/Link/Link'
import ResponsiveImage from '@/components/ResponsiveImage/ResponsiveImage'

import styles from './CenteredBannerWithLinks.module.scss'

type Props = ResultOf<typeof CenteredBannerWithLinksFragment>

const CenteredBannerWithLinks: FC<Props> = ({ content, images, links }) => (
  <div className={styles.wrapper}>
    <ResponsiveImage
      src={images.desktop.data?.attributes?.url}
      mobileSrc={images.mobile.data?.attributes?.url}
      width={1920}
      height={730}
      className={styles.image}
    />
    <div className={styles.content}>
      <h1 className={styles.title}>{content.title}</h1>
      <h2
        className={styles.subtitle}
        dangerouslySetInnerHTML={{ __html: content.subtitle || '' }}
      />
      {!!links?.length && (
        <div className={styles.links}>
          {links.map((l, i) => (
            <Link href={l?.url} key={i} className={styles.link}>
              {l?.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  </div>
)

export default CenteredBannerWithLinks
