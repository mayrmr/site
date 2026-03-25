import { FC } from 'react'

import type { ResultOf } from '@/graphql/client'
import type { TextWithCardsFragment } from '@/graphql/queries/fragments'

import Container from '@/components/Container/Container'
import FeaturedCard from '@/components/FeaturedCard/FeaturedCard'
import Heading from '@/components/Heading/Heading'

import styles from './TextWithCards.module.scss'

type Props = ResultOf<typeof TextWithCardsFragment>

const TextWithCards: FC<Props> = ({ header, text, cards }) => (
  <section className={styles.wrapper}>
    <Container size={1000}>
      <Heading
        title={header.title}
        subtitle={header.subtitle}
        text={text}
        centered
      />
      <div className={styles.cards}>
        {cards.map((c, i) => (
          <FeaturedCard
            key={i}
            feature={c?.feature}
            title={c?.title}
            text={c?.text}
            button={c?.button}
          />
        ))}
      </div>
    </Container>
  </section>
)

export default TextWithCards
