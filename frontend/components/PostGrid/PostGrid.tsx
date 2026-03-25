import { FC } from 'react'

import type { ResultOf } from '@/graphql/client'
import type { PostGridFragment } from '@/graphql/queries/fragments'

import Container from '@/components/Container/Container'
import PostGridCard from '@/components/PostGridCard/PostGridCard'

import styles from './PostGrid.module.scss'

type Props = ResultOf<typeof PostGridFragment>

const PostGrid: FC<Props> = ({ items }) => (
  <section className={styles.wrapper}>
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

export default PostGrid
