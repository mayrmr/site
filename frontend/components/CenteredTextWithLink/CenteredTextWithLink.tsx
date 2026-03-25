import { FC } from 'react'

import type { ResultOf } from '@/graphql/client'
import type { CenteredTextWithLinkFragment } from '@/graphql/queries/fragments'

import Container from '@/components/Container/Container'
import Heading from '@/components/Heading/Heading'
import Link from '@/components/Link/Link'
import ThemeContainer from '@/components/ThemeContainer/ThemeContainer'

import styles from './CenteredTextWithLink.module.scss'

type Props = ResultOf<typeof CenteredTextWithLinkFragment>

const CenteredTextWithLink: FC<Props> = ({ header, text, link, theme }) => (
  <ThemeContainer theme={theme}>
    <Container size={1000}>
      <Heading
        title={header.title}
        subtitle={header.subtitle}
        text={text}
        centered
        dark={theme?.background === 'Escuro'}
      />
      <Link href={link?.url} className={styles.button}>
        {link?.label}
      </Link>
    </Container>
  </ThemeContainer>
)

export default CenteredTextWithLink
