'use client'

import Image from 'next/image'
import { useSearchParams } from 'next/navigation'
import { FC, useMemo } from 'react'

import { formatDateTime, stripHtml } from '@/util/formatters'
import { postUrl } from '@/util/url'

import Container from '@/components/Container/Container'
import Link from '@/components/Link/Link'

import CalendarIcon from '@/icons/Calendar'
import LinkIcon from '@/icons/Link'

import styles from './FilteredPosts.module.scss'

interface Props {
  posts?: Array<{
    id?: string | null
    publishedAt?: string | null
    title?: string
    content?: string
    category?: string
    image?: string
  }>
}

const FilteredPosts: FC<Props> = ({ posts }) => {
  const searchParams = useSearchParams()

  const filteredPosts = useMemo(() => {
    const params = Object.fromEntries(searchParams)

    return posts
      ?.filter((p) => {
        let notMatch = false

        if (params.category) {
          notMatch = notMatch || p.category !== params.category
        }
        if (params.search) {
          notMatch =
            notMatch ||
            !`${p.content}${p.title}`.toLowerCase().includes(params.search)
        }

        return !notMatch
      })
      .sort((a, b) => {
        const aTime = new Date(a.publishedAt || '').getTime()
        const bTime = new Date(b.publishedAt || '').getTime()

        if (params.sort === 'Mais antigas') {
          return aTime < bTime ? -1 : 1
        } else {
          return aTime < bTime ? 1 : -1
        }
      })
  }, [posts, searchParams])

  return (
    <Container size={1300} className={styles.container}>
      {filteredPosts?.map((p, i) => (
        <Link href={postUrl(p.title, p.id)} key={i} className={styles.card}>
          <Image
            width={300}
            height={200}
            alt=''
            src={p.image || ''}
            className={styles.image}
          />
          <div className={styles.contentWrapper}>
            <div className={styles.date}>
              <CalendarIcon width={12} className={styles.dateIcon} />
              {formatDateTime(p.publishedAt)}
            </div>
            <div className={styles.title}>{p.title}</div>
            <p className={styles.content}>{stripHtml(p.content)}</p>
            <span className={styles.link}>
              continue lendo <LinkIcon width={15} className={styles.linkIcon} />
            </span>
          </div>
        </Link>
      ))}
    </Container>
  )
}

export default FilteredPosts
