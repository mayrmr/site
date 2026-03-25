import Image from 'next/image'
import { FC } from 'react'

import type { ResultOf } from '@/graphql/client'
import type { TextWithComposedImageFragment } from '@/graphql/queries/fragments'

import Container from '@/components/Container/Container'
import Heading from '@/components/Heading/Heading'
import ThemeContainer from '@/components/ThemeContainer/ThemeContainer'

import styles from './TextWithComposedImage.module.scss'

type Props = ResultOf<typeof TextWithComposedImageFragment>

const TextWithComposedImage: FC<Props> = ({
  header,
  text,
  mainImage,
  secondaryImage,
  theme,
}) => (
  <ThemeContainer theme={theme}>
    <Container size={1300} className={styles.wrapper}>
      <section>
        <Image
          alt=''
          src={secondaryImage.data?.attributes?.url || ''}
          width={210}
          height={310}
          data-primary={false}
          className={styles.image}
        />
        <Image
          alt=''
          src={mainImage.data?.attributes?.url || ''}
          width={300}
          height={450}
          data-primary
          className={styles.image}
        />
      </section>
      <Heading
        title={header.title}
        subtitle={header.subtitle}
        text={text}
        dark={theme?.background === 'Escuro'}
      />
    </Container>
  </ThemeContainer>
)

export default TextWithComposedImage
