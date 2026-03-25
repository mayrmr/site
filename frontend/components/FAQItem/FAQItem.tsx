'use client'

import { FC, useState } from 'react'

import MinusIcon from '@/icons/Minus'
import PlusIcon from '@/icons/Plus'

import styles from './FAQItem.module.scss'

interface Props {
  question?: string
  answer?: string
}

const FAQItem: FC<Props> = ({ question, answer }) => {
  const [open, setOpen] = useState(false)

  return (
    <div className={styles.wrapper}>
      <button
        type='button'
        onClick={() => setOpen(!open)}
        className={styles.button}
      >
        {question}
        <div className={styles.buttonIconWrapper} data-open={open}>
          {open ? (
            <MinusIcon className={styles.minusIcon} width={10} />
          ) : (
            <PlusIcon className={styles.plusIcon} width={10} />
          )}
        </div>
      </button>
      {open && (
        <p
          className={styles.text}
          dangerouslySetInnerHTML={{ __html: answer || '' }}
        />
      )}
    </div>
  )
}

export default FAQItem
