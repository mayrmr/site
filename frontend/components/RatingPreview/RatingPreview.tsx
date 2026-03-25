'use client'

import { FC, useState } from 'react'

import AngleDownIcon from '@/icons/AngleDown'

import styles from './RatingPreview.module.scss'

interface Props {
  rating?: string
}

const RatingPreview: FC<Props> = ({ rating }) => {
  const [collapse, setCollapse] = useState(Number(rating?.length) > 280)

  return (
    <p className={styles.rating}>
      {collapse ? `${rating?.slice(0, 280)}...` : rating}
      {collapse && (
        <button
          type='button'
          aria-label='Exibir conteúdo completo'
          onClick={() => setCollapse(!collapse)}
          className={styles.button}
        >
          Exibir mais
          <AngleDownIcon width={12} className={styles.buttonIcon} />
        </button>
      )}
    </p>
  )
}

export default RatingPreview
