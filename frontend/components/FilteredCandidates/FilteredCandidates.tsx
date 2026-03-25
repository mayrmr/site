'use client'

import { useSearchParams } from 'next/navigation'
import { FC, useMemo } from 'react'

import { candidateUrl } from '@/util/url'

import Container from '@/components/Container/Container'
import InfoCard from '@/components/InfoCard/InfoCard'

import styles from './FilteredCandidates.module.scss'

interface Props {
  candidates?: Array<{
    id?: string | null
    code?: string
    about?: string
    seeking?: (string | undefined)[]
    role?: (string | undefined)[]
    remote?: (string | undefined)[]
    location?: string
    seniorityLevel?: string
    move?: boolean | null
    gender?: string | null
    age?: string | null
  }>
}

const FilteredCandidates: FC<Props> = ({ candidates }) => {
  const searchParams = useSearchParams()

  const filteredCandidates = useMemo(() => {
    const params = Object.fromEntries(searchParams)

    return candidates?.filter((c) => {
      let notMatch = false

      if (params.role) {
        notMatch = notMatch || !c.role?.includes(params.role)
      }
      if (params.remote) {
        notMatch = notMatch || !c.remote?.includes(params.remote)
      }
      if (params.location) {
        notMatch = notMatch || c.location !== params.location
      }
      if (params.seniorityLevel) {
        notMatch = notMatch || c.seniorityLevel !== params.seniorityLevel
      }

      return !notMatch
    })
  }, [candidates, searchParams])

  return (
    <Container size={1000} className={styles.container}>
      {filteredCandidates?.map((c, i) => (
        <InfoCard
          key={i}
          url={candidateUrl(c.seeking, c.id)}
          title={`Candidato #${c.code}`}
          subtitle={`Disponibilidade para: ${c.remote?.join(', ')}`}
          pill={`#${c.code}`}
          content={c.about}
          icons={{
            suitcase: c.role?.join(', '),
            building: c.move ? 'Disponível para mudança' : '',
            location: c.location,
            user: c.seniorityLevel,
            gender: c.gender,
            calendar: c.age ? `${c.age} anos` : '',
          }}
          list={{
            title: 'Esse candidato busca vagas para',
            items: c.seeking,
          }}
        />
      ))}
    </Container>
  )
}

export default FilteredCandidates
