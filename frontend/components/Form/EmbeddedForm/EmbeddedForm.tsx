'use client'

import { FC, useEffect, useRef } from 'react'

import type { ResultOf } from '@/graphql/client'
import type { EmbeddedFormFragment } from '@/graphql/queries/fragments'

import Container from '@/components/Container/Container'
import Heading from '@/components/Heading/Heading'

import styles from './EmbeddedForm.module.scss'

type Props = ResultOf<typeof EmbeddedFormFragment>

const EmbeddedForm: FC<Props> = ({ formHeader, form }) => {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current) {
      return
    }

    const slotHtml = document
      .createRange()
      .createContextualFragment(form?.data?.attributes?.code || '')
    ref.current.innerHTML = ''
    ref.current.appendChild(slotHtml)
  }, [form?.data?.attributes?.code])

  return (
    <div className={styles.wrapper}>
      <Container size={800}>
        <Heading
          subtitle={formHeader?.title}
          text={formHeader?.subtitle}
          centered
        />
      </Container>
      <Container size={500}>
        <div ref={ref} />
      </Container>
    </div>
  )
}

export default EmbeddedForm
