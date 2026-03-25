'use client'

import { FC, useCallback, useEffect, useState } from 'react'

import Link from '@/components/Link/Link'

import styles from './CookieAlert.module.scss'

const CookieAlert: FC = () => {
  const [visible, setVisible] = useState(false)

  const close = useCallback(() => {
    localStorage.setItem('cookie-accepted', String(Date.now()))
    setVisible(false)
  }, [])

  useEffect(() => {
    const cookieAccepted = localStorage.getItem('cookie-accepted')

    if (!cookieAccepted) {
      setVisible(true)
    }
  }, [])

  if (!visible) {
    return
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.text}>
        Este site usa cookies e outras tecnologias que ajudam a personalizar o
        conteúdo de acordo com nossa{' '}
        <Link href='/politica-de-privacidade'>
          <u>Politica de Privacidade</u>
        </Link>
        . Ao continuar navegando, você declara estar ciente dessas condições.
      </div>
      <button
        type='button'
        aria-label='Aceitar termos'
        className={styles.button}
        onClick={close}
      >
        Ok, entendi
      </button>
    </div>
  )
}

export default CookieAlert
