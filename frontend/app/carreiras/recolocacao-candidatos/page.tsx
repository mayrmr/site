import type { Metadata } from 'next'
import { FC, Suspense } from 'react'

import { query } from '@/graphql/client'
import { CANDIDATES_QUERY } from '@/graphql/queries/components'
import { DYNAMIC_PAGE_QUERY } from '@/graphql/queries/pages'
import { DYNAMIC_PAGE_SEO_QUERY } from '@/graphql/queries/seo'
import { uniqueStrings } from '@/util/formatters'
import { defaultMetadata } from '@/util/seo'

import DynamicZone from '@/components/DynamicZone/DynamicZone'
import FilteredCandidates from '@/components/FilteredCandidates/FilteredCandidates'
import JobsCandidatesForm from '@/components/Form/JobsCandidatesForm/JobsCandidatesForm'

const getData = async () => {
  const res = await Promise.all([
    query(DYNAMIC_PAGE_QUERY, { slug: '/candidatos' }),
    query(CANDIDATES_QUERY),
  ])

  return {
    data: res[0].pages?.data[0]?.attributes,
    candidates: res[1].candidates?.data,
  }
}

export const generateMetadata = async (): Promise<Metadata> => {
  const res = await query(DYNAMIC_PAGE_SEO_QUERY, { slug: '/candidatos' })
  const data = res.pages?.data[0]?.attributes?.structure

  return defaultMetadata({
    title: data?.seoTitle,
    description: data?.seoDescription,
    ogImage: data?.ogImage?.data?.attributes,
  })
}

const CandidatesPage: FC = async () => {
  const { data, candidates } = await getData()

  const filters = {
    role: candidates?.map((c) => c.attributes?.role).flat(),
    remote: candidates?.map((c) => c.attributes?.remote).flat(),
    location: candidates?.map((c) => c.attributes?.location),
  }

  return (
    <>
      <Suspense>
        <JobsCandidatesForm
          title='Nossos candidatos'
          subtitle='Vitrine de Profissionais que Buscam Oportunidade. Solução que a Radar oferece para candidatos que nos contratam em busca de posição no mercado jurídico, no âmbito nacional. Confira os candidatos disponíveis para contratação.'
          role={uniqueStrings(filters.role)}
          remote={uniqueStrings(filters.remote)}
          location={uniqueStrings(filters.location)}
        />
        <FilteredCandidates
          candidates={candidates?.map((c) => ({
            id: c.id,
            code: c.attributes?.code,
            about: c.attributes?.about,
            seeking: c.attributes?.seeking.map((s) => s?.label),
            role: c.attributes?.role,
            remote: c.attributes?.remote,
            location: c.attributes?.location,
            seniorityLevel: c.attributes?.seniorityLevel,
            move: c.attributes?.move,
            gender: c.attributes?.gender,
            age: c.attributes?.age,
          }))}
        />
      </Suspense>
      <DynamicZone sections={data?.sections} structure={data?.structure} />
    </>
  )
}
export default CandidatesPage
