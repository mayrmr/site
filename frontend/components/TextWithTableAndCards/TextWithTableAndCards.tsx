import { FC } from 'react'

import type { ResultOf } from '@/graphql/client'
import type { TextWithTableAndCardsFragment } from '@/graphql/queries/fragments'

import Container from '@/components/Container/Container'
import FeaturedCard from '@/components/FeaturedCard/FeaturedCard'
import HTMLContent from '@/components/HTMLContent/HTMLContent'
import Heading from '@/components/Heading/Heading'
import Table from '@/components/Table/Table'

import styles from './TextWithTableAndCards.module.scss'

type Props = ResultOf<typeof TextWithTableAndCardsFragment>

const TextWithTableAndCards: FC<Props> = ({
  header,
  text,
  tableTitle,
  footer,
  table,
  cards,
}) => (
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
      <div className={styles.tableTitle}>{tableTitle}</div>
      <Table columns={table?.columns} />
      {footer && <HTMLContent content={footer} className={styles.footer} />}
    </Container>
  </section>
)

export default TextWithTableAndCards
