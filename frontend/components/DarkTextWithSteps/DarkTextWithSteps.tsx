import { FC, Fragment } from 'react'

import type { ResultOf } from '@/graphql/client'
import type { DarkTextWithStepsFragment } from '@/graphql/queries/fragments'

import Container from '@/components/Container/Container'
import Heading from '@/components/Heading/Heading'
import Steps from '@/components/Steps/Steps'

import styles from './DarkTextWithSteps.module.scss'

type Props = ResultOf<typeof DarkTextWithStepsFragment>

const DarkTextWithSteps: FC<Props> = ({ header, columns }) => (
  <section className={styles.wrapper}>
    <Heading title={header.title} subtitle={header.subtitle} dark centered />
    <Container size={1700} className={styles.container}>
      {columns?.map((c, i) => (
        <Fragment key={i}>
          <div>
            <h3 className={styles.title}>{c?.title}</h3>
            <p className={styles.text}>{c?.text}</p>
          </div>

          <div className={styles.steps}>
            <Steps key={`${i}s`} dark steps={c?.steps} />
          </div>
        </Fragment>
      ))}
    </Container>
  </section>
)

export default DarkTextWithSteps
