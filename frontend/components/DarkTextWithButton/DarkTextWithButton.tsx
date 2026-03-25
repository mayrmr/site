import { FC } from 'react'

import type { ResultOf } from '@/graphql/client'
import type { DarkTextWithButtonFragment } from '@/graphql/queries/fragments'

import Container from '@/components/Container/Container'
import Heading from '@/components/Heading/Heading'
import Link from '@/components/Link/Link'

import AngleRightIcon from '@/icons/AngleRight'

import styles from './DarkTextWithButton.module.scss'

type Props = ResultOf<typeof DarkTextWithButtonFragment>

const DarkTextWithButton: FC<Props> = ({ header, text, button }) => (
  <section className={styles.wrapper}>
    <Container size={800} className={styles.container}>
      <Heading
        title={header.title}
        subtitle={header.subtitle}
        text={text}
        centered
        dark
      />
      <Link href={button?.url} className={styles.link}>
        {button?.label}
        <AngleRightIcon width={8} className={styles.rightIcon} />
      </Link>
    </Container>
  </section>
)

export default DarkTextWithButton
