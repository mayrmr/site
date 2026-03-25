'use client'

import { useSearchParams } from 'next/navigation'
import { FC, useCallback, useMemo } from 'react'

import Container from '@/components/Container/Container'
import Select from '@/components/Form/Select/Select'
import Heading from '@/components/Heading/Heading'
import ResponsiveImage from '@/components/ResponsiveImage/ResponsiveImage'

import styles from './JobsCandidatesForm.module.scss'
import BackgroundMobile from './images/background-mobile.jpg'
import Background from './images/background.jpg'

interface Props {
  title?: string
  subtitle?: string
  role: string[]
  remote: string[]
  location: string[]
}

const JobsCandidatesForm: FC<Props> = ({
  title,
  subtitle,
  role,
  remote,
  location,
}) => {
  const searchParams = useSearchParams()

  const setParam = useCallback(
    (value: string, key: string) => {
      const newParams = new URLSearchParams(searchParams.toString())
      newParams.set(key, value)
      window.history.pushState(null, '', `?${newParams.toString()}`)
    },
    [searchParams],
  )

  const params = useMemo(() => {
    return Object.fromEntries(searchParams)
  }, [searchParams])

  return (
    <div className={styles.wrapper}>
      <ResponsiveImage
        src={Background}
        mobileSrc={BackgroundMobile}
        width={1920}
        height={555}
        className={styles.image}
      />
      <Container size={1000} className={styles.container}>
        <Heading subtitle={title} text={subtitle} />
        <div className={styles.form}>
          <Select
            placeholder='Função'
            value={params.role || ''}
            onChange={(v) => setParam(v, 'role')}
            options={role.map((r) => ({ label: r, value: r }))}
          />
          <Select
            placeholder='Formato de trabalho'
            value={params.remote || ''}
            onChange={(v) => setParam(v, 'remote')}
            options={remote.map((o) => ({ label: o, value: o }))}
          />
          <Select
            placeholder='Localização'
            value={params.location || ''}
            onChange={(v) => setParam(v, 'location')}
            options={location.map((o) => ({ label: o, value: o }))}
          />
        </div>
      </Container>
    </div>
  )
}

export default JobsCandidatesForm
