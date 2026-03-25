import { FC } from 'react'

import type { ResultOf } from '@/graphql/client'
import type { FAQFragment } from '@/graphql/queries/fragments'

import Container from '@/components/Container/Container'
import FAQItem from '@/components/FAQItem/FAQItem'
import Heading from '@/components/Heading/Heading'

import styles from './FAQ.module.scss'

type Props = ResultOf<typeof FAQFragment>

const FAQ: FC<Props> = ({ header, text, faqs }) => (
  <section className={styles.wrapper}>
    <Container size={700} className={styles.container}>
      <Heading
        title={header.title}
        subtitle={header.subtitle}
        text={text}
        centered
      />
      {faqs?.data.map((f, i) => <FAQItem {...f.attributes} key={i} />)}
    </Container>
  </section>
)

export default FAQ
