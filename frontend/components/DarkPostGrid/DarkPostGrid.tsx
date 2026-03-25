import { FC } from 'react'

import type { ResultOf } from '@/graphql/client'
import type { DarkPostGridFragment } from '@/graphql/queries/fragments'

import Container from '@/components/Container/Container'
import Heading from '@/components/Heading/Heading'
import PostGridCard from '@/components/PostGridCard/PostGridCard'

import styles from './DarkPostGrid.module.scss'

type Props = ResultOf<typeof DarkPostGridFragment>

const DarkPostGrid: FC<Props> = ({ header, items }) => (
  <section className={styles.wrapper}>
    <Heading title={header.subtitle} subtitle={header.subtitle} centered dark />
    <Container size={1300} className={styles.container}>
      {items.map((p, i) => (
        <PostGridCard
          key={i}
          columns={p?.columns}
          id={p?.post?.data?.id}
          title={p?.post?.data?.attributes?.title}
          type={p?.post?.data?.attributes?.type}
          image={p?.post?.data?.attributes?.image.data?.attributes?.url}
        />
      ))}
    </Container>
  </section>
)

export default DarkPostGrid
