import type { Metadata } from 'next'
import { FC } from 'react'

import { query } from '@/graphql/client'
import { POST_PAGE_QUERY } from '@/graphql/queries/pages'
import { POST_PAGE_SEO_QUERY } from '@/graphql/queries/seo'
import { formatDateTime } from '@/util/formatters'
import { defaultMetadata } from '@/util/seo'

import Container from '@/components/Container/Container'
import HTMLContent from '@/components/HTMLContent/HTMLContent'
import ResponsiveImage from '@/components/ResponsiveImage/ResponsiveImage'

import CalendarIcon from '@/icons/Calendar'
import TagICon from '@/icons/Tag'

import styles from './page.module.scss'

type Props = PageParams<{ hash: string; id: string }>

const getData = async (id: string) => {
  const res = await query(POST_PAGE_QUERY, { id })

  return {
    data: res.post?.data?.attributes,
  }
}

export const generateMetadata = async ({
  params,
}: Props): Promise<Metadata> => {
  const res = await query(POST_PAGE_SEO_QUERY, { id: params.id })
  const data = res.post?.data?.attributes

  return defaultMetadata({
    title: `Radar da Gestão: ${data?.title}`,
    description: data?.content.slice(0, 160),
  })
}

const PostPage: FC<Props> = async ({ params }) => {
  const { data } = await getData(params.id)

  return (
    <Container size={1000} className={styles.wrapper}>
      <ResponsiveImage
        width={1000}
        height={500}
        alt={data?.title}
        className={styles.image}
        src={data?.image.data?.attributes?.url}
      />
      <div className={styles.info}>
        <div className={styles.infoItem}>
          <CalendarIcon width={16} className={styles.infoIcon} />
          {formatDateTime(data?.publishedAt)}
        </div>
        <div className={styles.infoItem}>
          <TagICon width={16} className={styles.infoIcon} />
          {data?.category}
        </div>
      </div>
      <h1 className={styles.title}>{data?.title}</h1>
      <HTMLContent content={data?.content} className={styles.content} />
    </Container>
  )
}
export default PostPage
