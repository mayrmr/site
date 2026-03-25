import { MetadataRoute } from 'next'

import { query } from '@/graphql/client'
import { SITEMAP_SEO_QUERY } from '@/graphql/queries/seo'
import { candidateUrl, jobUrl, postUrl } from '@/util/url'

const domain = String(process.env.NEXT_PUBLIC_DOMAIN)

const getData = async () => {
  const res = await query(SITEMAP_SEO_QUERY)

  return {
    pages: res.pages?.data,
    candidates: res.candidates?.data,
    posts: res.posts?.data,
    jobs: res.jobs?.data,
  }
}

const Sitemap = async (): Promise<MetadataRoute.Sitemap> => {
  const { pages, candidates, posts, jobs } = await getData()

  const staticPages = ['/', '/blog', '/candidatos', '/vagas']

  const links: MetadataRoute.Sitemap = staticPages.map((p) => ({
    url: domain + p,
    lastModified: new Date(),
    changeFrequency: 'daily',
    priority: 1,
  }))

  links.push(
    ...(pages?.map((p) => ({
      url: domain + p.attributes?.slug,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 1,
    })) || []),
  )

  links.push(
    ...(candidates?.map((c) => ({
      url:
        domain +
        candidateUrl(
          c.attributes?.seeking.map((s) => s?.label),
          c.id,
        ),
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })) || []),
  )

  links.push(
    ...(posts?.map((p) => ({
      url: domain + postUrl(p.attributes?.title, p.id),
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })) || []),
  )

  links.push(
    ...(jobs?.map((j) => ({
      url: domain + jobUrl(j.attributes?.title, j.attributes?.code),
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })) || []),
  )

  return links.map((l) => ({ ...l, url: l.url.replaceAll('&', '&amp;') }))
}

export default Sitemap
