import type { Metadata } from 'next'
import { FC, Suspense } from 'react'

import { query } from '@/graphql/client'
import { JOBS_QUERY } from '@/graphql/queries/components'
import { DYNAMIC_PAGE_QUERY } from '@/graphql/queries/pages'
import { DYNAMIC_PAGE_SEO_QUERY } from '@/graphql/queries/seo'
import { uniqueStrings } from '@/util/formatters'
import { defaultMetadata } from '@/util/seo'

import DynamicZone from '@/components/DynamicZone/DynamicZone'
import FilteredJobs from '@/components/FilteredJobs/FilteredJobs'
import JobsCandidatesForm from '@/components/Form/JobsCandidatesForm/JobsCandidatesForm'

const getData = async () => {
  const res = await Promise.all([
    query(DYNAMIC_PAGE_QUERY, { slug: '/vagas' }),
    query(JOBS_QUERY),
  ])

  return {
    data: res[0].pages?.data[0]?.attributes,
    jobs: res[1].jobs?.data,
  }
}

export const generateMetadata = async (): Promise<Metadata> => {
  const res = await query(DYNAMIC_PAGE_SEO_QUERY, { slug: '/vagas' })
  const data = res.pages?.data[0]?.attributes?.structure

  return defaultMetadata({
    title: data?.seoTitle,
    description: data?.seoDescription,
    ogImage: data?.ogImage?.data?.attributes,
  })
}

const JobsPage: FC = async () => {
  const { data, jobs } = await getData()

  const filters = {
    role: jobs?.map((j) => j.attributes?.role),
    remote: jobs?.map((j) => j.attributes?.remote).flat(),
    location: jobs?.map((j) => j.attributes?.location),
  }

  return (
    <>
      <Suspense>
        <JobsCandidatesForm
          title='Encontre uma vaga para você'
          subtitle='Recrutamento e seleção especializada. Solução que a Radar oferece para escritórios de advocacia, departamentos jurídicos e demais empresas que nos contratam em busca de candidatos para vagas presenciais e remotas, em todo o território nacional. Encontra uma vaga no seu perfil.'
          role={uniqueStrings(filters.role)}
          remote={uniqueStrings(filters.remote)}
          location={uniqueStrings(filters.location)}
        />
        <FilteredJobs
          jobs={jobs?.map((j) => ({
            title: j.attributes?.title,
            code: j.attributes?.code,
            description: j.attributes?.description,
            role: j.attributes?.role,
            contract: j.attributes?.contract,
            remote: j.attributes?.remote,
            salary: j.attributes?.salary,
            location: j.attributes?.location,
            seniorityLevel: j.attributes?.seniorityLevel,
          }))}
        />
      </Suspense>
      <DynamicZone sections={data?.sections} structure={data?.structure} />
    </>
  )
}

export default JobsPage
