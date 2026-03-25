import { FC } from 'react'

import type { ResultOf } from '@/graphql/client'
import type { TextWithTableAndLinkFragment } from '@/graphql/queries/fragments'

import Container from '@/components/Container/Container'
import HTMLContent from '@/components/HTMLContent/HTMLContent'
import Heading from '@/components/Heading/Heading'
import Link from '@/components/Link/Link'
import Table from '@/components/Table/Table'

import styles from './TextWithTableAndLink.module.scss'

type Props = ResultOf<typeof TextWithTableAndLinkFragment>

const TextWithTableAndLink: FC<Props> = ({
  title,
  table,
  footerText,
  requiredLink,
}) => (
  <section className={styles.wrapper}>
    <Container size={800}>
      <Heading subtitle={title} centered />
      <Table columns={table?.columns} />
      <HTMLContent content={footerText} className={styles.footer} />
      <Link className={styles.link} href={requiredLink?.url}>
        {requiredLink?.label}
      </Link>
    </Container>
  </section>
)

export default TextWithTableAndLink
