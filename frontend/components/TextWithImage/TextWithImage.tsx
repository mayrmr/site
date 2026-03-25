import Image from 'next/image'
import { FC } from 'react'

import type { ResultOf } from '@/graphql/client'
import type { TextWithImageFragment } from '@/graphql/queries/fragments'
import { whatsAppUrl } from '@/util/url'

import Container from '@/components/Container/Container'
import Heading from '@/components/Heading/Heading'
import Link from '@/components/Link/Link'
import ThemeContainer from '@/components/ThemeContainer/ThemeContainer'

import AngleRightIcon from '@/icons/AngleRight'
import WhatsAppIcon from '@/icons/WhatsApp'

import styles from './TextWithImage.module.scss'

type Props = ResultOf<typeof TextWithImageFragment>

const TextWithImage: FC<Props> = ({
  header,
  text,
  whatsAppNumber,
  whatsAppLabel,
  image,
  theme,
}) => (
  <ThemeContainer theme={theme}>
    <Container size={1300} className={styles.container}>
      <div className={styles.contentWrapper}>
        <Heading
          title={header.title}
          subtitle={header.subtitle}
          text={text}
          dark={theme?.background === 'Escuro'}
        />
        <Link href={whatsAppUrl(whatsAppNumber)} className={styles.link}>
          <div className={styles.iconWrapper}>
            <WhatsAppIcon className={styles.icon} width={17} />
          </div>
          {whatsAppLabel}
          <AngleRightIcon width={8} className={styles.rightIcon} />
        </Link>
      </div>
      <div className={styles.imageWrapper}>
        <Image
          src={image.data?.attributes?.url || ''}
          alt=''
          width={405}
          height={490}
          className={styles.image}
        />
      </div>
    </Container>
  </ThemeContainer>
)

export default TextWithImage
