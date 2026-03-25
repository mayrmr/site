import { FC } from 'react'

import type { ResultOf } from '@/graphql/client'
import type { TextWithChecklistFragment } from '@/graphql/queries/fragments'

import Container from '@/components/Container/Container'
import Heading from '@/components/Heading/Heading'
import ThemeContainer from '@/components/ThemeContainer/ThemeContainer'

import CheckIcon from '@/icons/Check'

import styles from './TextWithChecklist.module.scss'

type Props = ResultOf<typeof TextWithChecklistFragment>

const TextWithChecklist: FC<Props> = ({ header, text, checklist, theme }) => (
  <ThemeContainer theme={theme}>
    <Container size={800}>
      <Heading
        title={header.title}
        subtitle={header.subtitle}
        text={text}
        centered
        dark={theme?.background === 'Escuro'}
      />
      {checklist?.map((c, i) => (
        <div key={i} className={styles.item}>
          <CheckIcon width={20} className={styles.icon} />
          <div>
            <strong
              className={styles.title}
              data-dark={theme?.background === 'Escuro'}
            >
              {c?.title}
            </strong>
            <div
              data-dark={theme?.background === 'Escuro'}
              className={styles.subtitle}
            >
              {c?.subtitle}
            </div>
          </div>
        </div>
      ))}
    </Container>
  </ThemeContainer>
)

export default TextWithChecklist
