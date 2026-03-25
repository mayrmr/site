'use client'

import { FC, useCallback, useEffect, useState } from 'react'

import Link from '@/components/Link/Link'

import AngleRightIcon from '@/icons/AngleRight'
import CloseIcon from '@/icons/Close'

import styles from './WidgetContent.module.scss'

type Props = {
  endDate: string | null
  title: string | null
  subtitle: string | null
  link: ApiLink
}

type Counter = {
  days: string
  hours: string
  minutes: string
  seconds: string
}

const WidgetContent: FC<Props> = ({ endDate, title, subtitle, link }) => {
  const [visible, setVisible] = useState(false)
  const [counter, setCounter] = useState<Counter>()

  const close = useCallback(() => {
    localStorage.setItem('last-shown', String(Date.now()))
    setVisible(false)
  }, [])

  useEffect(() => {
    const lastShown = localStorage.getItem('last-shown')

    if (!lastShown || Number(lastShown) + 86400000 < Date.now()) {
      setVisible(true)
    }
  }, [])

  useEffect(() => {
    if (!visible || !endDate || Date.now() > new Date(endDate).getTime()) {
      return
    }

    const interval = setInterval(() => {
      const seconds = (new Date(endDate).getTime() - Date.now()) / 1000
      const days = Math.floor(seconds / 24 / 60 / 60)
      const hoursLeft = Math.floor(seconds - days * 86400)
      const hours = Math.floor(hoursLeft / 3600)
      const minutesLeft = Math.floor(hoursLeft - hours * 3600)
      const minutes = Math.floor(minutesLeft / 60)
      const remainingSeconds = Math.floor(seconds % 60)

      setCounter({
        days: `0${days}`.slice(-2),
        hours: `0${hours}`.slice(-2),
        minutes: `0${minutes}`.slice(-2),
        seconds: `0${remainingSeconds}`.slice(-2),
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [endDate, visible])

  if (!visible) {
    return
  }

  return (
    <div className={styles.wrapper}>
      <strong className={styles.title}>{title}</strong>
      <div className={styles.subtitle}>{subtitle}</div>
      {counter && (
        <div className={styles.counter}>
          <div className={styles.counterItem}>
            <div className={styles.counterNumber}>{counter.days}</div>
            <div className={styles.counterLabel}>Dias</div>
          </div>
          <div className={styles.counterItem}>
            <div className={styles.counterNumber}>{counter.hours}</div>
            <div className={styles.counterLabel}>Horas</div>
          </div>
          <div className={styles.counterItem}>
            <div className={styles.counterNumber}>{counter.minutes}</div>
            <div className={styles.counterLabel}>Minutos</div>
          </div>
          <div className={styles.counterItem}>
            <div className={styles.counterNumber}>{counter.seconds}</div>
            <div className={styles.counterLabel}>Segundos</div>
          </div>
        </div>
      )}
      <Link href={link?.url} className={styles.link}>
        {link?.label}
        <AngleRightIcon width={8} className={styles.linkIcon} />
      </Link>

      <button
        type='button'
        aria-label='Fechar alerta'
        className={styles.closeButton}
        onClick={close}
      >
        <CloseIcon width={14} className={styles.closeButtonIcon} />
      </button>
    </div>
  )
}

export default WidgetContent
