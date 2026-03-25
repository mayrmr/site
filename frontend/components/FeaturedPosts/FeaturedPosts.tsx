import { FC } from 'react'

import type { ResultOf } from '@/graphql/client'
import type { FeaturedPostsFragment } from '@/graphql/queries/fragments'

import Container from '@/components/Container/Container'
import PostSimpleCard from '@/components/PostSimpleCard/PostSimpleCard'

import styles from './FeaturedPosts.module.scss'

type Props = ResultOf<typeof FeaturedPostsFragment>

const FeaturedPosts: FC<Props> = ({ mainPost, featuredPosts }) => (
  <Container size={1300} className={styles.wrapper}>
    <PostSimpleCard
      id={mainPost?.data?.id}
      title={mainPost?.data?.attributes?.title}
      content={mainPost?.data?.attributes?.content}
      category={mainPost?.data?.attributes?.category}
      image={mainPost?.data?.attributes?.image.data?.attributes?.url}
      type='preview'
    />
    <div className={styles.right}>
      {featuredPosts?.data.map((p, i) => (
        <PostSimpleCard
          key={i}
          id={p.id}
          title={p.attributes?.title}
          content={p.attributes?.content}
          category={p.attributes?.category}
          image={p.attributes?.image.data?.attributes?.url}
          type='card'
        />
      ))}
    </div>
  </Container>
)

export default FeaturedPosts
