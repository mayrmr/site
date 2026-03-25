import { FC } from 'react'

import type { ResultOf } from '@/graphql/client'
import type { SimpleTextFragment } from '@/graphql/queries/fragments'

import Container from '@/components/Container/Container'
import HTMLContent from '@/components/HTMLContent/HTMLContent'

import styles from './SimpleText.module.scss'

type Props = ResultOf<typeof SimpleTextFragment>

const SimpleText: FC<Props> = ({ requiredContent }) => (
  <section className={styles.wrapper}>
    <Container size={700}>
      <HTMLContent content={requiredContent} className={styles.text} />
    </Container>
  </section>
)

export default SimpleText
