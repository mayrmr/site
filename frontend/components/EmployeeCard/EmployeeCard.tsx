import Image from 'next/image'
import { FC } from 'react'

import styles from './EmployeeCard.module.scss'

interface Props {
  image?: string
  shift?: 1 | 2 | boolean
  offsetTop?: 'small' | 'large'
  isFeatured?: boolean
  onClick(): void
}

const EmployeeCard: FC<Props> = ({
  image,
  shift,
  offsetTop,
  isFeatured,
  onClick,
}) => (
  <>
    {shift && <div className={styles.shifter} data-size={shift} />}
    <button
      type='button'
      aria-label='Mais informações sobre esse colaborador'
      onClick={onClick}
      className={styles.button}
      data-featured={!!isFeatured}
      data-offset-top={offsetTop}
    >
      <Image
        className={styles.image}
        src={image || ''}
        width={370}
        height={430}
        alt=''
        data-featured={!!isFeatured}
      />
    </button>
  </>
)

export default EmployeeCard
