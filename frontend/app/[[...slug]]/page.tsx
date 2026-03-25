import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { FC } from 'react'

import { query } from '@/graphql/client'
import { DYNAMIC_PAGE_QUERY } from '@/graphql/queries/pages'
import { DYNAMIC_PAGE_SEO_QUERY } from '@/graphql/queries/seo'
import { defaultMetadata } from '@/util/seo'

import DynamicZone from '@/components/DynamicZone/DynamicZone'

type Props = PageParams<{ slug?: string[] }> &
  PageSearchParams<{ preview?: string }>

const getData = async (slug: string, state: string) => {
  const res = await query(DYNAMIC_PAGE_QUERY, { slug, state })

  if (!res.pages?.data[0]?.attributes) {
    notFound()
  }

  return {
    data: res.pages.data[0].attributes,
  }
}

export const generateMetadata = async (props: Props): Promise<Metadata> => {
  const slug = `/${props?.params.slug?.join('/') || ''}`
  const state = !!props?.searchParams.preview ? 'PREVIEW' : 'LIVE'
  const res = await query(DYNAMIC_PAGE_SEO_QUERY, { slug, state })
  const data = res.pages?.data[0]?.attributes?.structure

  return defaultMetadata({
    title: data?.seoTitle,
    description: data?.seoDescription,
    ogImage: data?.ogImage?.data?.attributes,
  })
}

const DynamicPage: FC<Props> = async ({ params, searchParams }) => {
  const slug = `/${params.slug?.join('/') || ''}`
  const state = searchParams.preview ? 'PREVIEW' : 'LIVE'
  const { data } = await getData(slug, state)

  return <DynamicZone sections={data.sections} structure={data.structure} />
}

export default DynamicPage
