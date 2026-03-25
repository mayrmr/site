'use client'

import { useSearchParams } from 'next/navigation'
import { FC, useMemo } from 'react'

import { jobUrl } from '@/util/url'

import Container from '@/components/Container/Container'
import InfoCard from '@/components/InfoCard/InfoCard'

import styles from './FilteredJobs.module.scss'

interface Props {
  jobs?: Array<{
    title?: string
    code?: string
    description?: string
    contract?: (string | undefined)[]
    role?: string
    remote?: (string | undefined)[]
    salary?: string | null
    location?: string
    seniorityLevel?: (string | undefined)[]
  }>
}

const FilteredJobs: FC<Props> = ({ jobs }) => {
  const searchParams = useSearchParams()

  const filteredJobs = useMemo(() => {
    const params = Object.fromEntries(searchParams)

    return jobs?.filter((j) => {
      let notMatch = false
      if (params.role) {
        notMatch = notMatch || !j.role?.includes(params.role)
      }
      if (params.remote) {
        notMatch = notMatch || !j.remote?.includes(params.remote)
      }
      if (params.location) {
        notMatch = notMatch || j.location !== params.location
      }
      if (params.seniorityLevel) {
        notMatch =
          notMatch || !j.seniorityLevel?.includes(params.seniorityLevel)
      }

      return !notMatch
    })
  }, [jobs, searchParams])

  return (
    <Container size={1000} className={styles.container}>
      {filteredJobs?.map((j, i) => (
        <InfoCard
          key={i}
          url={jobUrl(j.title, j.code)}
          title={j.title}
          pill={`#${j.code}`}
          content={j.description}
          icons={{
            suitcase: j.role,
            paper: j.contract?.join(', '),
            building: j.remote?.join(', '),
            money: j.salary,
            location: j.location,
            user: j.seniorityLevel?.join(', '),
          }}
        />
      ))}
    </Container>
  )
}

export default FilteredJobs
