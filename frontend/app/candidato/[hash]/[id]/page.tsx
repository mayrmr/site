import type { Metadata } from 'next'
import { FC } from 'react'

import { query } from '@/graphql/client'
import { CANDIDATE_PAGE_QUERY } from '@/graphql/queries/pages'
import { CANDIDATE_PAGE_SEO_QUERY } from '@/graphql/queries/seo'
import { defaultMetadata } from '@/util/seo'
import { whatsAppUrl } from '@/util/url'

import Container from '@/components/Container/Container'
import HTMLContent from '@/components/HTMLContent/HTMLContent'
import Heading from '@/components/Heading/Heading'
import InfoIcons from '@/components/InfoIcons/InfoIcons'
import Link from '@/components/Link/Link'
import Share from '@/components/Share/Share'

import styles from '@/app/vaga/[...hash]/page.module.scss'

type Props = PageParams<{ hash: string; id: string }>

const getData = async (id: string) => {
  const res = await query(CANDIDATE_PAGE_QUERY, { id })

  return {
    data: res.candidate?.data?.attributes,
  }
}

export const generateMetadata = async ({
  params,
}: Props): Promise<Metadata> => {
  const res = await query(CANDIDATE_PAGE_SEO_QUERY, { id: params.id })
  const data = res.candidate?.data?.attributes

  return defaultMetadata({
    title: `Candidato buscando vagas para: ${data?.seeking.map((s) => s?.label).join(', ')}.`,
    description: data?.about.slice(0, 160),
  })
}

const JobPage: FC<Props> = async ({ params }) => {
  const { data } = await getData(params.id)

  return (
    <Container size={1300} className={styles.wrapper}>
      <div>
        <Heading subtitle={`Candidato #${data?.code}`} />
        <h2 className={styles.subtitle}>Buscando vaga de</h2>
        <ul>
          {data?.seeking?.map((s, i) => (
            <li className={styles.listItem} key={`${i}s`}>
              {s?.label}
            </li>
          ))}
        </ul>
        <h2 className={styles.subtitle}>Sobre esse candidato</h2>
        <HTMLContent className={styles.text} content={data?.about} />
        {data?.profile && (
          <>
            <h2 className={styles.subtitle}>Perfil do candidato</h2>
            <HTMLContent className={styles.text} content={data.profile} />
          </>
        )}
        {!!data?.experience?.length && (
          <h2 className={styles.subtitle}>Experiência</h2>
        )}
        <ul>
          {data?.experience?.map((e, i) => (
            <li className={styles.listItem} key={`${i}e`}>
              {e?.label}
            </li>
          ))}
        </ul>
      </div>
      <div className={styles.right}>
        <div className={styles.buttons}>
          <Link href={whatsAppUrl(data?.whatsApp)} className={styles.button}>
            QUERO CONTRATAR
          </Link>
          <Share />
        </div>
        <div className={styles.card}>
          <InfoIcons
            suitcase={data?.role?.join(', ')}
            building={data?.move ? 'Disponível para mudança' : ''}
            location={data?.location}
            user={data?.seniorityLevel}
            gender={data?.gender}
            calendar={data?.age ? `${data.age} anos` : ''}
          />
          {!!data?.education?.length && (
            <h3 className={styles.cardTitle}>Educação</h3>
          )}
          <ul>
            {data?.education?.map((ed, i) => (
              <li className={styles.listItem} key={`${i}ed`}>
                {ed?.label}
              </li>
            ))}
          </ul>
          <h3 className={styles.cardTitle}>Tipos de vaga</h3>
          <ul>
            {data?.remote?.map((r, i) => (
              <li className={styles.listItem} key={`${i}r`}>
                {r}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Container>
  )
}
export default JobPage
