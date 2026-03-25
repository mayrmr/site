import Image from 'next/image'
import { FC } from 'react'

import type { ResultOf } from '@/graphql/client'
import type { CardWithIconGridFragment } from '@/graphql/queries/fragments'

import Container from '@/components/Container/Container'
import Link from '@/components/Link/Link'
import ThemeContainer from '@/components/ThemeContainer/ThemeContainer'

import LinkIcon from '@/icons/Link'

import styles from './CardWithIconGrid.module.scss'

type Props = ResultOf<typeof CardWithIconGridFragment>

const CardWithIconGrid: FC<Props> = ({ items, columnCount, theme }) => (
  <ThemeContainer theme={theme}>
    <Container size={1300}>
      <div className={styles.container} data-columns={columnCount}>
        {items?.map((c, i) => (
          <div className={styles.card} data-has-link={!!c?.link} key={i}>
            <div className={styles.header}>
              <div className={styles.iconWrapper}>
                <Image
                  src={c?.icon.data?.attributes?.url || ''}
                  alt=''
                  width={28}
                  height={28}
                  className={styles.icon}
                />
              </div>
              <strong className={styles.title}>{c?.title}</strong>
            </div>
            <p className={styles.text}>{c?.text}</p>
            <Link href={c?.link?.url} className={styles.link}>
              {c?.link?.label}
              <LinkIcon width={15} className={styles.linkIcon} />
            </Link>
          </div>
        ))}
      </div>
    </Container>
  </ThemeContainer>
)

export default CardWithIconGrid
