'use client'

import { FC, useState } from 'react'

import AngleDownIcon from '@/icons/AngleDown'

import styles from './Collapsible.module.scss'

interface Props extends Children {
  title: string
}

const Collapsible: FC<Props> = ({ title, children }) => {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        type='button'
        aria-label={`Exibir ou ocultar componente ${title}`}
        className={styles.button}
      >
        <AngleDownIcon
          width={20}
          data-active={open}
          className={styles.buttonIcon}
        />
        {title}
      </button>
      {open && <div className={styles.container}>{children}</div>}
    </>
  )
}
export default Collapsible
