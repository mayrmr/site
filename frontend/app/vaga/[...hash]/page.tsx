import { readFragment } from 'gql.tada'
import type { Metadata } from 'next'
import { FC } from 'react'

import { query } from '@/graphql/client'
import { EmbeddedFormFragment } from '@/graphql/queries/fragments'
import { JOB_PAGE_QUERY } from '@/graphql/queries/pages'
import { JOB_PAGE_SEO_QUERY } from '@/graphql/queries/seo'
import { isNumeric } from '@/util/helpers'
import { defaultMetadata } from '@/util/seo'

import Container from '@/components/Container/Container'
import EmbeddedForm from '@/components/Form/EmbeddedForm/EmbeddedForm'
import HTMLContent from '@/components/HTMLContent/HTMLContent'
import Heading from '@/components/Heading/Heading'
import InfoIcons from '@/components/InfoIcons/InfoIcons'
import Link from '@/components/Link/Link'
import Share from '@/components/Share/Share'

import styles from './page.module.scss'

type Props = PageParams<{ hash: string[] }>

const getData = async (code: string, id?: string) => {
  const res = await query(JOB_PAGE_QUERY, { code, id })

  return {
    data: res.jobs?.data[0]?.attributes,
    embeddedForm: res.embeddedForm?.data?.attributes,
  }
}

export const generateMetadata = async ({
  params,
}: Props): Promise<Metadata> => {
  const codePrefix = params.hash.at(-2)
  const codeSuffix = params.hash.at(-1)
  const id = isNumeric(codePrefix) ? '-1' : codeSuffix
  const code = isNumeric(codePrefix)
    ? `${codePrefix}/${codeSuffix}`
    : String(codeSuffix)

  const res = await query(JOB_PAGE_SEO_QUERY, { code, id })
  const data = res.jobs?.data[0]?.attributes

  return defaultMetadata({
    title: `Vaga disponível para: ${data?.title} (${data?.remote}, ${data?.role}, ${data?.location})`,
    description: data?.description.slice(0, 160),
  })
}

const JobPage: FC<Props> = async ({ params }) => {
  const codePrefix = params.hash.at(-2)
  const codeSuffix = params.hash.at(-1)
  const id = isNumeric(codePrefix) ? '-1' : codeSuffix
  const code = isNumeric(codePrefix)
    ? `${codePrefix}/${codeSuffix}`
    : String(codeSuffix)

  const { data, embeddedForm } = await getData(code, id)
  const defaultEmbeddedFormProps = readFragment(
    EmbeddedFormFragment,
    embeddedForm,
  )
  const embeddedFormProps = readFragment(
    EmbeddedFormFragment,
    data?.embeddedForm,
  )

  return (
    <>
      <Container size={1300} className={styles.wrapper}>
        <div>
          <Heading title={`#${data?.code}`} subtitle={data?.title} />
          <h2 className={styles.subtitle}>Sobre essa oportunidade</h2>
          <HTMLContent content={data?.description} className={styles.text} />
          {!!data?.benefits?.length && (
            <h2 className={styles.subtitle}>Benefícios</h2>
          )}
          <ul>
            {data?.benefits?.map((b, i) => (
              <li className={styles.listItem} key={`${i}b`}>
                {b?.label}
              </li>
            ))}
          </ul>
          {!!data?.requirements?.length && (
            <h2 className={styles.subtitle}>Requisitos</h2>
          )}
          <ul>
            {data?.requirements?.map((r, i) => (
              <li className={styles.listItem} key={`${i}r`}>
                {r?.label}
              </li>
            ))}
          </ul>
          {data?.details && (
            <>
              <h2 className={styles.subtitle}>Mais detalhes</h2>
              <HTMLContent content={data.details} className={styles.text} />
            </>
          )}
        </div>
        <div className={styles.right}>
          <div className={styles.buttons}>
            <Link href='#form' className={styles.button}>
              ENVIAR CURRÍCULO
            </Link>
            <Share />
          </div>
          <div className={styles.card}>
            <InfoIcons
              suitcase={data?.role}
              paper={data?.contract?.join(', ')}
              building={data?.remote?.join(', ')}
              money={data?.salary}
              location={data?.location}
              user={data?.seniorityLevel?.join(', ')}
            />
            {data?.companyDescription && (
              <h3 className={styles.cardTitle}>Sobre a empresa</h3>
            )}
            <p className={styles.text}>{data?.companyDescription}</p>
            {data?.companyLocation && (
              <h3 className={styles.cardTitle}>Endereço</h3>
            )}
            <p className={styles.text}>{data?.companyLocation}</p>
          </div>
        </div>
      </Container>
      <section id='form' className={styles.formWrapper}>
        {!embeddedFormProps && defaultEmbeddedFormProps && (
          <EmbeddedForm
            __typename='ComponentFormEmbeddedForm'
            formHeader={{
              title: 'Envie seu currículo para essa vaga',
              subtitle: `Cadastre seu currículo utilizando o formulário abaixo.`,
            }}
            form={{ data: { attributes: defaultEmbeddedFormProps } }}
          />
        )}
        {embeddedFormProps && <EmbeddedForm {...embeddedFormProps} />}
      </section>
    </>
  )
}
export default JobPage
