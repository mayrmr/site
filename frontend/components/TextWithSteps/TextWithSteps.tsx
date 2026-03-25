import { FC } from 'react'

import type { ResultOf } from '@/graphql/client'
import type { TextWithStepsFragment } from '@/graphql/queries/fragments'

import Container from '@/components/Container/Container'
import Heading from '@/components/Heading/Heading'
import Link from '@/components/Link/Link'
import Steps from '@/components/Steps/Steps'

import styles from './TextWithSteps.module.scss'

type Props = ResultOf<typeof TextWithStepsFragment>

const TextWithSteps: FC<Props> = ({ header, text, steps, button }) => (
  <Container size={1300} className={styles.wrapper}>
    <div className={styles.left}>
      <Heading title={header.title} subtitle={header.subtitle} text={text} />
    </div>
    <div className={styles.right}>
      <Steps steps={steps} />
      <Link href={button?.url} className={styles.button}>
        {button?.label}
      </Link>
    </div>
  </Container>
)

export default TextWithSteps
