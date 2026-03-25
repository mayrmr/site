import { FC } from 'react'

import CheckIcon from '@/icons/Check'

import styles from './Table.module.scss'

interface Props {
  columns?: Array<{
    cells: Array<{
      value: string
      checkIcon: boolean
    } | null>
  } | null>
}

const Table: FC<Props> = ({ columns }) => (
  <div className={styles.table}>
    {columns?.map((c, i) => (
      <div key={i} className={styles.column}>
        {c?.cells.map((c2, i2) => (
          <div className={styles.cell} key={`${i2}c`}>
            {c2?.checkIcon && <CheckIcon width={17} className={styles.icon} />}
            <span dangerouslySetInnerHTML={{ __html: c2?.value || '' }} />
          </div>
        ))}
      </div>
    ))}
  </div>
)

export default Table
