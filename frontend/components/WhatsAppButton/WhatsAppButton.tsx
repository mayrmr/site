import { FC } from 'react'

import { whatsAppUrl } from '@/util/url'

import Link from '@/components/Link/Link'

import WhatsAppIcon from '@/icons/WhatsApp'

import styles from './WhatsAppButton.module.scss'

interface Props {
  whatsApp?: string | null
}

const WhatsAppButton: FC<Props> = ({ whatsApp }) => {
  if (!whatsApp) {
    return
  }

  return (
    <Link
      href={whatsAppUrl(whatsApp)}
      className={styles.button}
      aria-label='Entrar em contato via WhatsApp'
    >
      <WhatsAppIcon width={25} className={styles.icon} />
    </Link>
  )
}

export default WhatsAppButton
