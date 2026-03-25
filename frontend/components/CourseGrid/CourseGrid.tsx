import Image from 'next/image'
import { FC } from 'react'

import type { ResultOf } from '@/graphql/client'
import type { CourseGridFragment } from '@/graphql/queries/fragments'

import Container from '@/components/Container/Container'
import Link from '@/components/Link/Link'

import CameraIcon from '@/icons/Camera'
import LinkIcon from '@/icons/Link'
import LiveIcon from '@/icons/Live'

import styles from './CourseGrid.module.scss'

type Props = ResultOf<typeof CourseGridFragment>

const CourseGrid: FC<Props> = ({ courses }) => (
  <Container size={1300} className={styles.container}>
    {courses?.data.map((c, i) => (
      <Link key={i} href={c.attributes?.url} className={styles.card}>
        <Image
          alt=''
          src={c.attributes?.image.data?.attributes?.url || ''}
          width={250}
          height={150}
          className={styles.image}
        />
        <div className={styles.content}>
          <strong className={styles.title}>{c.attributes?.title}</strong>
          <p className={styles.description}>{c.attributes?.description}</p>
          <div className={styles.footer}>
            <span className={styles.iconWrapper} data-color='blue'>
              saiba mais
              <LinkIcon width={17} className={styles.icon} data-color='blue' />
            </span>
            <span
              className={styles.iconWrapper}
              data-color={
                c.attributes?.type === 'Curso_ao_vivo' ? 'primary' : 'orange'
              }
            >
              {c.attributes?.type.replaceAll('_', ' ')}
              {c.attributes?.type === 'Curso_ao_vivo' ? (
                <LiveIcon
                  width={20}
                  className={styles.icon}
                  data-color='primary'
                />
              ) : (
                <CameraIcon
                  width={20}
                  className={styles.icon}
                  data-color='orange'
                />
              )}
            </span>
          </div>
        </div>
      </Link>
    ))}
  </Container>
)

export default CourseGrid
