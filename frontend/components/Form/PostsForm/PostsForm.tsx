'use client'

import { useSearchParams } from 'next/navigation'
import { FC, useCallback, useMemo } from 'react'

import Container from '@/components/Container/Container'
import Input from '@/components/Form/Input/Input'
import Select from '@/components/Form/Select/Select'
import Heading from '@/components/Heading/Heading'

import styles from './PostsForm.module.scss'

interface Props {
  title?: string
  sort: string[]
  category: string[]
}

const PostsForm: FC<Props> = ({ title, category, sort }) => {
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
    <Container size={1300} className={styles.container}>
      <Heading subtitle={title} />
      <div className={styles.form}>
        <Select
          placeholder='Ordenar por'
          value={params.sort || ''}
          onChange={(v) => setParam(v, 'sort')}
          options={sort.map((o) => ({ label: o, value: o }))}
        />
        <Select
          placeholder='Categoria'
          value={params.category || ''}
          onChange={(v) => setParam(v, 'category')}
          options={category.map((o) => ({ label: o, value: o }))}
        />
        <Input
          placeholder='Palavras chave'
          value={params.search || ''}
          onChange={(v) => setParam(v, 'search')}
        />
      </div>
    </Container>
  )
}

export default PostsForm
