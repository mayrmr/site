import Image from 'next/image'
import { FC } from 'react'

import type { ResultOf } from '@/graphql/client'
import type { BooksFragment } from '@/graphql/queries/fragments'

import Carousel from '@/components/Carousel/Carousel'
import Container from '@/components/Container/Container'
import Heading from '@/components/Heading/Heading'
import Link from '@/components/Link/Link'

import styles from './Books.module.scss'

type Props = ResultOf<typeof BooksFragment>

const Books: FC<Props> = ({ header, books }) => {
  if (!books?.data.length) {
    return
  }

  return (
    <section className={styles.wrapper}>
      <Container size={1300}>
        <Heading
          subtitle={header.title}
          text={header.subtitle}
          dark
          orangeSubtitle
          centered
        />
        <Carousel
          showArrows
          className={styles.carousel}
          containerClassName={
            books.data.length < 7 ? styles.carouselContainer : ''
          }
          responsive={{
            mobile: { breakpoint: { min: 0, max: 1000 }, items: 1 },
            desktop: { breakpoint: { min: 1001, max: 9999 }, items: 7 },
          }}
        >
          {books.data.map((b, i) => (
            <Link
              tabIndex={-1}
              key={i}
              href={b.attributes?.url || ''}
              aria-label={`Comprar livro ${b.attributes?.name}`}
              className={styles.slide}
            >
              <Image
                alt=''
                src={b.attributes?.image.data?.attributes?.url || ''}
                width={170}
                height={220}
                className={styles.image}
              />
            </Link>
          ))}
        </Carousel>
      </Container>
    </section>
  )
}

export default Books
