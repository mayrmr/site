import Image from 'next/image'
import { FC } from 'react'

import type { ResultOf } from '@/graphql/client'
import type { RatingsFragment } from '@/graphql/queries/fragments'
import { formatDate } from '@/util/formatters'

import Carousel from '@/components/Carousel/Carousel'
import Container from '@/components/Container/Container'
import Heading from '@/components/Heading/Heading'
import RatingPreview from '@/components/RatingPreview/RatingPreview'

import styles from './Ratings.module.scss'

type Props = ResultOf<typeof RatingsFragment>

const Ratings: FC<Props> = ({ header, text, ratings }) => (
  <Container size={800} className={styles.wrapper}>
    <Heading
      title={header.title}
      subtitle={header.subtitle}
      text={text}
      centered
    />
    <Carousel
      showArrows
      responsive={{
        general: { breakpoint: { min: 0, max: 9999 }, items: 1 },
      }}
    >
      {ratings?.data.map((r, i) => (
        <div key={i} className={styles.item}>
          <div className={styles.itemHeader}>
            {r.attributes?.logo && (
              <Image
                src={r.attributes.logo.data?.attributes?.url || ''}
                alt={r.attributes.company || ''}
                width={180}
                height={70}
                className={styles.itemLogo}
              />
            )}
            <div>
              <div className={styles.itemCompany}>{r.attributes?.company}</div>
              {r.attributes?.instagram && (
                <div className={styles.itemInstagram}>
                  @{r.attributes.instagram}
                </div>
              )}
            </div>
          </div>
          <RatingPreview rating={r.attributes?.rating} />
          <div className={styles.itemFooter}>
            <div className={styles.itemInitials}>
              {r.attributes?.user?.split(' ')[0]?.[0].toUpperCase()}
              {r.attributes?.user?.split(' ')[1]?.[0].toUpperCase()}
            </div>
            <div>
              <div className={styles.itemUser}>{r.attributes?.user}</div>
              {r.attributes?.date && (
                <div className={styles.itemDate}>
                  {formatDate(r.attributes.date)}
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </Carousel>
  </Container>
)

export default Ratings
