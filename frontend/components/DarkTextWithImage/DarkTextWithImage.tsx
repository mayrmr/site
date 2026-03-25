import { FC } from 'react'

import type { ResultOf } from '@/graphql/client'
import type { DarkTextWithImageFragment } from '@/graphql/queries/fragments'

import Container from '@/components/Container/Container'
import Heading from '@/components/Heading/Heading'
import ResponsiveImage from '@/components/ResponsiveImage/ResponsiveImage'

import styles from './DarkTextWithImage.module.scss'

type Props = ResultOf<typeof DarkTextWithImageFragment>

const DarkTextWithImage: FC<Props> = ({ image, text, title }) => (
  <section className={styles.wrapper}>
    <Container size={1300} className={styles.container}>
      <Heading dark subtitle={title} text={text} orangeSubtitle />
      <ResponsiveImage
        src={image.data?.attributes?.url}
        width={510}
        height={680}
        className={styles.image}
      />
    </Container>
  </section>
)

export default DarkTextWithImage
