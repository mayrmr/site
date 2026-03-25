'use client'

import { useDevice } from '@/hooks/device'
import Image from 'next/image'
import { FC, useMemo, useState } from 'react'

import { ResultOf } from '@/graphql/client'
import { EmployeesFragment } from '@/graphql/queries/fragments'

import Container from '@/components/Container/Container'
import EmployeeCard from '@/components/EmployeeCard/EmployeeCard'
import Heading from '@/components/Heading/Heading'
import Link from '@/components/Link/Link'

import CloseIcon from '@/icons/Close'
import LinkedinIcon from '@/icons/Linkedin'

import styles from './Employees.module.scss'

type Props = ResultOf<typeof EmployeesFragment>

const Employees: FC<Props> = ({ header, featuredEmployees, employees }) => {
  const device = useDevice()
  const [modal, setModal] =
    useState<NonNullable<typeof employees>['data'][number]>()

  const rows = useMemo(() => {
    const clone = [...(employees?.data || [])]
    const firstRow = device === 'desktop' ? 7 : 0
    const largeRow = device === 'desktop' ? 6 : 3
    const tinyRow = device === 'desktop' ? 5 : 2

    const rows = [clone.splice(0, firstRow)]
    let perRow = largeRow

    while (clone.length) {
      rows.push(clone.splice(0, perRow))
      perRow = perRow === largeRow ? tinyRow : largeRow
    }

    return rows
  }, [device, employees])

  return (
    <section className={styles.wrapper}>
      <Heading title={header.title} subtitle={header.subtitle} dark centered />

      <Container size={1300} className={styles.container}>
        {featuredEmployees?.data.map((e, i) => (
          <EmployeeCard
            key={`featured_${i}`}
            isFeatured
            shift={i === 0 && 1}
            image={e.attributes?.image.data?.attributes?.url || ''}
            onClick={() => setModal(e)}
          />
        ))}
      </Container>

      {rows.map((row, ri) => (
        <Container key={`row_${ri}`} size={1300} className={styles.container}>
          {row.map((e, i) => (
            <EmployeeCard
              key={`row_${ri}_item_${i}`}
              offsetTop={ri === 0 ? 'large' : 'small'}
              shift={ri > 0 && i === 0 && (ri % 2 === 0 ? 2 : 1)}
              image={e.attributes?.image.data?.attributes?.url || ''}
              onClick={() => setModal(e)}
            />
          ))}
        </Container>
      ))}

      {modal && (
        <div className={styles.modalWrapper}>
          <div className={styles.modal}>
            <button
              type='button'
              aria-label='Fechar janela'
              className={styles.modalClose}
              onClick={() => setModal(undefined)}
            >
              <CloseIcon width={17} className={styles.modalCloseIcon} />
            </button>
            <div className={styles.modalHeader}>
              <Image
                className={styles.modalImage}
                src={modal.attributes?.image.data?.attributes?.url || ''}
                width={150}
                height={150}
                alt={modal.attributes?.name || ''}
              />
              <div>
                <div className={styles.modalTitle}>
                  {modal.attributes?.name}
                  <Link href={modal.attributes?.linkedin}>
                    <LinkedinIcon width={16} className={styles.modalIcon} />
                  </Link>
                </div>
                <div className={styles.modalSubtitle}>
                  {modal.attributes?.role}
                </div>
                {modal.attributes?.phone && (
                  <div className={styles.modalSmall}>
                    {modal.attributes.phone}
                  </div>
                )}
                {modal.attributes?.email && (
                  <div className={styles.modalSmall}>
                    {modal.attributes.email}
                  </div>
                )}
              </div>
            </div>
            <div className={styles.modalText}>
              {modal.attributes?.description}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default Employees
