'use client'

import Image from 'next/image'
import { FC, useCallback, useEffect, useState } from 'react'

import type { ResultOf } from '@/graphql/client'
import type { FormFragment } from '@/graphql/queries/fragments'

import Form from '@/components/Form/Form/Form'
import Heading from '@/components/Heading/Heading'
import Link from '@/components/Link/Link'

import CloseIcon from '@/icons/Close'

import styles from './PopupContent.module.scss'

type Props = {
  title?: string | null
  subtitle?: string | null
  image?: string
  imageLnk?: string | null
  form?: ResultOf<typeof FormFragment> | null
}

const PopupContent: FC<Props> = ({
  title,
  subtitle,
  image,
  imageLnk,
  form,
}) => {
  const [visible, setVisible] = useState(false)

  const close = useCallback(() => {
    localStorage.setItem('last-popup-shown', String(Date.now()))
    setVisible(false)
  }, [])

  useEffect(() => {
    const lastShown = localStorage.getItem('last-popup-shown')

    if (!lastShown || Number(lastShown) + 86400000 < Date.now()) {
      setVisible(true)
    }
  }, [])

  if (!visible) {
    return
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.content} data-full={!!form && !!image}>
        <button
          type='button'
          aria-label='Fechar alerta'
          className={styles.closeButton}
          onClick={close}
        >
          <CloseIcon width={14} className={styles.closeButtonIcon} />
        </button>
        {image && (
          <Link href={imageLnk || '#'} className={styles.left}>
            <Image
              className={styles.image}
              src={image}
              alt=''
              width={600}
              height={600}
            />
          </Link>
        )}
        {form && (
          <div className={styles.right}>
            <Heading subtitle={title} text={subtitle} />
            <Form {...form} />
          </div>
        )}
      </div>
    </div>
  )
}

export default PopupContent
