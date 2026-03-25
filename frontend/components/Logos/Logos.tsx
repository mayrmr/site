import Image from 'next/image'
import { FC } from 'react'

import type { ResultOf } from '@/graphql/client'
import type { LogosFragment } from '@/graphql/queries/fragments'

import Carousel from '@/components/Carousel/Carousel'
import Container from '@/components/Container/Container'
import Link from '@/components/Link/Link'

import styles from './Logos.module.scss'

type Props = ResultOf<typeof LogosFragment>

const Logos: FC<Props> = ({ logos }) => {
  if (!logos?.data.length) {
    return
  }

  const slides = [...logos.data]

  while (slides.length < 8) {
    slides.push(...logos.data)
  }

  return (
    <section className={styles.wrapper}>
      <Container size={1700}>
        <Carousel
          autoPlay
          showArrows
          responsive={{
            mobile: { breakpoint: { min: 0, max: 1000 }, items: 1 },
            desktop: { breakpoint: { min: 1001, max: 9999 }, items: 7 },
          }}
        >
          {slides.map((l, i) => (
            <Link
              key={i}
              href={l.attributes?.url}
              title={l.attributes?.label}
              tabIndex={-1}
            >
              <Image
                alt={l.attributes?.label || ''}
                src={l.attributes?.image.data?.attributes?.url || ''}
                width={200}
                height={80}
                className={styles.image}
              />
            </Link>
          ))}
        </Carousel>
      </Container>
    </section>
  )
}

export default Logos
