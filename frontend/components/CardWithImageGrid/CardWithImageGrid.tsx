import Image from 'next/image'
import { FC } from 'react'

import type { ResultOf } from '@/graphql/client'
import type { CardWithImageGridFragment } from '@/graphql/queries/fragments'

import Container from '@/components/Container/Container'
import Heading from '@/components/Heading/Heading'
import Link from '@/components/Link/Link'
import ThemeContainer from '@/components/ThemeContainer/ThemeContainer'

import styles from './CardWithImageGrid.module.scss'

type Props = ResultOf<typeof CardWithImageGridFragment>

const CardWithImageGrid: FC<Props> = ({
  items,
  header,
  columnCount,
  theme,
}) => (
  <ThemeContainer theme={theme}>
    <Heading
      title={header.title}
      subtitle={header.subtitle}
      centered
      dark={theme?.background === 'Escuro'}
    />
    <Container size={1300}>
      <div className={styles.container} data-columns={columnCount}>
        {items?.map((c, i) => (
          <Link className={styles.card} key={i} href={c?.requiredLink.url}>
            <span className={styles.label}>{c?.requiredLink.label}</span>
            <Image
              src={c?.image.data?.attributes?.url || ''}
              alt=''
              width={400}
              height={300}
              className={styles.image}
            />
          </Link>
        ))}
      </div>
    </Container>
  </ThemeContainer>
)

export default CardWithImageGrid
