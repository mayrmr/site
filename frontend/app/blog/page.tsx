import type { Metadata } from 'next'
import { FC, Suspense } from 'react'

import { query } from '@/graphql/client'
import { POSTS_QUERY } from '@/graphql/queries/components'
import { DYNAMIC_PAGE_QUERY } from '@/graphql/queries/pages'
import { DYNAMIC_PAGE_SEO_QUERY } from '@/graphql/queries/seo'
import { uniqueStrings } from '@/util/formatters'
import { defaultMetadata } from '@/util/seo'

import DynamicZone from '@/components/DynamicZone/DynamicZone'
import FilteredPosts from '@/components/FilteredPosts/FilteredPosts'
import PostsForm from '@/components/Form/PostsForm/PostsForm'

const getData = async () => {
  const res = await Promise.all([
    query(DYNAMIC_PAGE_QUERY, { slug: '/blog' }),
    query(POSTS_QUERY),
  ])

  return {
    data: res[0].pages?.data[0]?.attributes,
    posts: res[1].posts?.data,
  }
}

export const generateMetadata = async (): Promise<Metadata> => {
  const res = await query(DYNAMIC_PAGE_SEO_QUERY, { slug: '/blog' })
  const data = res.pages?.data[0]?.attributes?.structure

  return defaultMetadata({
    title: data?.seoTitle,
    description: data?.seoDescription,
    ogImage: data?.ogImage?.data?.attributes,
  })
}

const BlogPage: FC = async () => {
  const { data, posts } = await getData()

  const filters = {
    sort: ['Mais recentes', 'Mais antigas'],
    category: posts?.map((p) => p.attributes?.category),
  }

  return (
    <>
      <DynamicZone sections={data?.sections} structure={data?.structure} />
      <Suspense>
        <PostsForm
          title='Nossas publicações'
          category={uniqueStrings(filters.category)}
          sort={filters.sort}
        />
        <FilteredPosts
          posts={posts?.map((p) => ({
            id: p.id,
            publishedAt: p.attributes?.publishedAt,
            title: p.attributes?.title,
            content: p.attributes?.content,
            image: p.attributes?.image.data?.attributes?.url,
          }))}
        />
      </Suspense>
    </>
  )
}
export default BlogPage
