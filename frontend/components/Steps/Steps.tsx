import { FC } from 'react'

import styles from './Steps.module.scss'

interface Props {
  steps?: Array<{ title: string | null; subtitle: string | null } | null>
  dark?: boolean
}

const Steps: FC<Props> = ({ steps, dark }) =>
  steps?.map((s, i) => (
    <div
      key={i}
      data-dark={!!dark}
      className={styles.item}
      data-hide-line={i === steps.length - 1}
    >
      <strong data-dark={!!dark} className={styles.title}>
        {s?.title}
      </strong>
      <div
        data-dark={!!dark}
        className={styles.text}
        dangerouslySetInnerHTML={{ __html: s?.subtitle || '' }}
      />
    </div>
  ))

export default Steps
