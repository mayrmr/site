'use client'

import { FC } from 'react'

import ShareIcon from '@/icons/Share'

import styles from './Share.module.scss'

const Share: FC = () => (
  <button
    className={styles.button}
    type='button'
    aria-label='Compartilhar página'
    title='Compartilhar página'
    onClick={() =>
      navigator.share({
        url: window.location.href,
        text: document.querySelector('meta[name="description"]')?.innerHTML,
        title: document.title,
      })
    }
  >
    <ShareIcon width={19} className={styles.icon} />
  </button>
)

export default Share
